// Тесты нормы повторения фраз (engine/srs-core.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAY, HARD_MIN, PATTERN, kindOf, pickNorm, spreadBacklog } from '../engine/srs-core.js';

const T = Date.UTC(2026, 11, 19);
// набор карточек: n новых, o старых, h трудных; все просрочены, у старых и трудных due раньше
function deck(n, o, h) {
  const srs = {};
  for (let i = 0; i < n; i++) srs[`new${i}`] = { b: 0, due: T, n: 0, l: 0 };
  for (let i = 0; i < o; i++) srs[`old${i}`] = { b: 1, due: T - (10 + i) * DAY, n: 2, l: 0 };
  for (let i = 0; i < h; i++) srs[`hard${i}`] = { b: 0, due: T - (10 + i) * DAY, n: 5, l: HARD_MIN, p: 0 };
  return srs;
}
const count = keys => keys.reduce((a, k) => (a[k.replace(/\d+$/, '')]++, a), { new: 0, old: 0, hard: 0 });

test('большой завал: норма 12 = 4 новые + 5 старых + 3 трудные', () => {
  const srs = deck(20, 40, 15);
  const out = pickNorm(srs, Object.keys(srs), T, 12);
  assert.equal(out.length, 12);
  assert.deepEqual(count(out), { new: 4, old: 5, hard: 3 });
});

test('«ещё 6» без уже сделанных держит смесь и не повторяет фразы', () => {
  const srs = deck(20, 40, 15), keys = Object.keys(srs);
  const first = pickNorm(srs, keys, T, 12);
  const more = pickNorm(srs, keys, T, 6, new Set(first));
  assert.equal(more.length, 6);
  assert.equal(more.filter(k => first.includes(k)).length, 0);
  assert.deepEqual(count(more), { new: 2, old: 3, hard: 1 });
});

test('новых нет: пустые слоты добирают старые и трудные, норма полная', () => {
  const srs = deck(0, 8, 8);
  const out = pickNorm(srs, Object.keys(srs), T, 12);
  assert.equal(out.length, 12);
  assert.equal(count(out).new, 0);
});

test('мало фраз к повтору: отдаёт все, без дублей; size 0 → пусто', () => {
  const srs = deck(1, 2, 1), keys = Object.keys(srs);
  const out = pickNorm(srs, keys, T, 12);
  assert.equal(out.length, 4); assert.equal(new Set(out).size, 4);
  assert.deepEqual(pickNorm(srs, keys, T, 0), []);
});

test('в норму не идут убранные, будущие и отсутствующие', () => {
  const srs = deck(0, 3, 0);
  srs.old0.off = true; srs.old1.due = T + DAY;
  assert.deepEqual(pickNorm(srs, [...Object.keys(srs), 'ghost'], T, 12), ['old2']);
});

test('внутри группы первыми идут самые просроченные', () => {
  const srs = deck(0, 10, 0);
  const out = pickNorm(srs, Object.keys(srs), T, 3);
  assert.deepEqual(out, ['old9', 'old8', 'old7']);
});

test('трудная = «не вспомнил» + «частично» от HARD_MIN; новая = не показывалась', () => {
  assert.equal(kindOf({ n: 0, l: 5 }), 'new');
  assert.equal(kindOf({ n: 3, l: 1, p: HARD_MIN - 1 }), 'hard');
  assert.equal(kindOf({ n: 3, l: 0, p: HARD_MIN - 1 }), 'old');
  assert.equal(PATTERN.length, 12);
});

test('разгрузка: виденные просроченные раскиданы на 7 дней, трудные раньше, новые не тронуты', () => {
  const srs = deck(5, 30, 5), keys = Object.keys(srs);
  const moved = spreadBacklog(srs, keys, T, 7);
  assert.equal(moved, 35);
  const perDay = new Map();
  keys.filter(k => srs[k].n).forEach(k => perDay.set(srs[k].due, (perDay.get(srs[k].due) || 0) + 1));
  assert.equal(perDay.size, 7);
  assert.ok(Math.max(...perDay.values()) <= 5);
  assert.ok([...perDay.keys()].every(d => d >= T && d <= T + 6 * DAY));
  for (let i = 0; i < 5; i++) assert.equal(srs[`hard${i}`].due, T, 'трудные остаются на сегодня');
  for (let i = 0; i < 5; i++) assert.equal(srs[`new${i}`].due, T);
});

test('разгрузка не трогает будущие и убранные', () => {
  const srs = deck(0, 2, 0); srs.old0.due = T + 3 * DAY; srs.old1.off = true; const was = srs.old1.due;
  assert.equal(spreadBacklog(srs, Object.keys(srs), T), 0);
  assert.equal(srs.old0.due, T + 3 * DAY); assert.equal(srs.old1.due, was);
});
