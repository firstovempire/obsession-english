/* Облако и хранилище: логика слияния и поведение sync.js с поддельным Firestore. Настоящей сети нет: адрес Firebase подменён. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { mark, marksOnly, dayPart, splitDays, merge, mergeDepth, applyDays } from '../engine/sync-core.js';

/* ---------- чистая логика ---------- */
test('отпечаток различает похожие тексты и не растёт с их размером', () => {
  assert.equal(mark('{"a":1}'), mark('{"a":1}'));
  assert.notEqual(mark('{"a":1}'), mark('{"a":2}'));
  assert.notEqual(mark('ab'), mark('ba'));
  assert.ok(mark('я'.repeat(100000)).length < 40);
});
test('старые полные копии становятся отпечатками, отпечатки не меняются', () => {
  const m = marksOnly({ srs: '{"x":1}', plan: mark('{}') });
  assert.deepEqual(m, { srs: mark('{"x":1}'), plan: mark('{}') });
});
test('2026 год лежит одной частью, с 2027 — по месяцам', () => {
  assert.equal(dayPart('2026-12-31'), 'days-2026');
  assert.equal(dayPart('2027-01-01'), 'days-2027-01');
  assert.deepEqual(Object.keys(splitDays({ '2026-12-30': {}, '2026-12-31': {}, '2027-01-01': {}, '2027-02-01': {} })), ['days-2026', 'days-2027-01', 'days-2027-02']);
});
test('часть одного месяца не трогает другие дни, даже если старая версия сайта прислала год целиком', () => {
  const days = { '2027-01-05': { a: 1 }, '2027-02-01': { b: 1 } };
  applyDays(days, 'days-2027-01', { '2027-01-06': { c: 1 } });
  assert.deepEqual(days, { '2027-02-01': { b: 1 }, '2027-01-06': { c: 1 } });
  applyDays(days, 'days-2027', { '2027-01-07': {} });
  assert.deepEqual(Object.keys(days).sort(), ['2027-01-06', '2027-01-07', '2027-02-01']);
});
test('ответы одного дня с двух устройств складываются', () => {
  const pc = { '2026-12-24': { letter: 'Hi', tr: { 0: { v: 'a' } } } }, phone = { '2026-12-24': { tr: { 0: { v: 'b' }, 1: { v: 'c' } } } };
  assert.deepEqual(merge(pc, phone, mergeDepth('days-2026')), { '2026-12-24': { letter: 'Hi', tr: { 0: { v: 'b' }, 1: { v: 'c' } } } });
});
test('открытая форма дня остаётся связанной с прогрессом', () => {
  const days = { d: { tr: { 0: { v: 'old' } } } }, held = days.d.tr;
  applyDays(days, 'days-', {}); days.d = { tr: held };
  applyDays(days, 'days-2026', { d: { tr: { 0: { v: 'new' }, 1: { v: 'x' } } } });
  assert.equal(days.d.tr, held); assert.deepEqual(held, { 0: { v: 'new' }, 1: { v: 'x' } });
});

/* ---------- sync.js целиком ---------- */
const store = new Map(), on = {};
let quota = false;
globalThis.localStorage = {
  getItem: k => store.has(k) ? store.get(k) : null, removeItem: k => store.delete(k),
  setItem: (k, v) => { if (quota) throw new Error('QuotaExceededError'); store.set(k, String(v)); },
};
globalThis.addEventListener = (k, f) => { (on[k] || (on[k] = [])).push(f); };
globalThis.window = globalThis; globalThis.history = {}; globalThis.location = { hash: '' };
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
const cloud = globalThis.__cloud = { docs: new Map(), writes: [], down: false, auth: null };
registerHooks({
  resolve: (s, c, next) => s.startsWith('https://') ? { url: 'data:text/javascript,' + encodeURIComponent(`const C = globalThis.__cloud;
    export const initializeApp = () => ({}), getAuth = () => ({}), onAuthStateChanged = (a, f) => { C.auth = f; }, signOut = async () => {};
    export const initializeFirestore = () => ({}), persistentLocalCache = () => ({}), collection = () => ({}), doc = (c, n) => n;
    export const getDocsFromServer = async () => { if (C.down) throw new Error('unavailable'); return { forEach: f => C.docs.forEach((d, id) => f({ id, data: () => d })) }; };
    export const getDocs = async () => ({ forEach() {} });
    export const setDoc = async (n, d) => { C.writes.push(n); C.docs.set(n, d); };
    export const onSnapshot = () => () => {};`), shortCircuit: true } : next(s, c),
});
const log = console.error; console.error = () => {};
test.after(() => { console.error = log; });

store.set('eng-cloud', '1');
const { S, save, onTrouble } = await import('../engine/core.js');
const sync = await import('../engine/sync.js');
let trouble; onTrouble(t => { trouble = t; });
const local = () => JSON.parse(store.get('eng-v2'));

test('новое устройство без сети не затирает облако, а потом забирает из него прогресс', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  cloud.docs.set('srs', { data: JSON.stringify({ card: { n: 5 } }), updated: 1000 });
  cloud.down = true;
  await sync.cloudStart(); await cloud.auth({ uid: 'u' });
  S.vtest = { a: 1 }; save(); await sync.cloudSyncNow();
  assert.deepEqual(cloud.writes, []);
  cloud.down = false; await sync.cloudSyncNow();
  assert.deepEqual(S.srs, { card: { n: 5 } });
  assert.deepEqual(JSON.parse(cloud.docs.get('srs').data), { card: { n: 5 } });
  assert.deepEqual(JSON.parse(cloud.docs.get('vtest').data), { a: 1 });
  assert.equal(sync.cloudStatus(), 'ok');
});
test('в браузере лежат отпечатки, а в облако уходит только изменённая часть', async () => {
  for (const v of Object.values(JSON.parse(store.get('eng-cloud-sent')))) assert.match(v, /^#/);
  cloud.writes.length = 0; S.days['2027-03-01'] = { letter: 'Hi' }; save(); await sync.cloudSyncNow();
  assert.deepEqual(cloud.writes, ['days-2027-03']);
});
test('нет места: ученик узнаёт, облако продолжает получать ответы; место появилось — плашка уходит', async () => {
  quota = true; S.days['2027-03-01'].letter = 'Hello'; save();
  assert.equal(trouble, 'full');
  await sync.cloudSyncNow(); assert.match(cloud.docs.get('days-2027-03').data, /Hello/);
  quota = false; save(); assert.equal(trouble, '');
});
test('прогресс изменён в другой вкладке: эта больше ничего не пишет', async () => {
  const other = { ...local(), days: { '2027-03-01': { letter: 'из другой вкладки' } } }; store.set('eng-v2', JSON.stringify(other));
  on.storage.forEach(f => f({ key: 'чужой ключ', newValue: '1' })); assert.equal(trouble, '');
  on.storage.forEach(f => f({ key: 'eng-v2', newValue: '1' })); assert.equal(trouble, 'stale');
  cloud.writes.length = 0; S.days['2027-03-01'].letter = 'старое'; save(); await sync.cloudSyncNow();
  assert.equal(local().days['2027-03-01'].letter, 'из другой вкладки'); assert.deepEqual(cloud.writes, []);
});
