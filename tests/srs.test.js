// Тесты нормы повторения фраз (engine/srs-core.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAY, HARD_MIN, PATTERN, STEPS, kindOf, pickNorm, spreadBacklog, answer, requeue, dayState, fromLog, missedKeys, hardKeys, inHard, missCount, shownCount } from '../engine/srs-core.js';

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

/* ---------- 26.12: конец по ответам, не угаданные, самые трудные, счётчик ---------- */
const H = 3600e3;
// день i с полуночи T; ответы идут с 12:00, у каждого свой час
const at = (i, h = 12) => ({ now: T + i * DAY + h * H, start: T + i * DAY + 6 * H, t: T + i * DAY });
const ans = (r, g, i, first = true, h = 12) => answer(r, g, { ...at(i, h), first });
// прогон сессии: grades(фраза, номер показа) → оценка; возвращает порядок показов
function play(keys, grades, max = 200) {
  const q = [...keys], n = {}, seen = [];
  while (q.length && seen.length < max) { const k = q.shift(); n[k] = (n[k] || 0) + 1; seen.push(k); requeue(q, k, grades(k, n[k])); }
  return { seen, left: q.length };
}

test('п.1: «частично» много раз подряд на последней фразе не заканчивает повторение', () => {
  const { seen, left } = play(['a', 'b'], (k, n) => k === 'b' && n <= 7 ? 1 : 3);
  assert.equal(left, 0); assert.equal(seen.filter(k => k === 'b').length, 8); assert.equal(seen.at(-1), 'b');
});
test('п.1: «не вспомнил» на единственной фразе возвращает её, пока не вспомнит; «с трудом» отпускает', () => {
  assert.deepEqual(play(['a'], (k, n) => n <= 5 ? 0 : 2).seen.length, 6);
  assert.equal(play(['a'], () => 1, 50).left, 1, 'одни промахи: конца нет');
});
test('п.1: «не вспомнил» встаёт через 4 фразы, «частично» в конец', () => {
  const q = ['b', 'c', 'd', 'e', 'f']; requeue(q, 'a', 0); assert.equal(q.indexOf('a'), 4);
  const p = ['b', 'c', 'd', 'e', 'f']; requeue(p, 'a', 1); assert.equal(p.indexOf('a'), 5);
});
test('п.1: вышел посреди повторения — промахи вернутся, вспомненные и «гонять» нет', () => {
  const log = { [T]: { e: 'вчера', g: 0 }, [T + 10]: { e: 'a', g: 1 }, [T + 11]: { e: 'b', g: 0 }, [T + 12]: { e: 'b', g: 2 }, [T + 13]: { e: 'c', g: 3 }, [T + 14]: { e: 'd', g: 0, d: 1 } };
  const st = dayState(log, T + 5);
  assert.deepEqual(st.pending, ['a']); assert.deepEqual([...st.norm], ['a', 'b', 'c']); assert.deepEqual([...st.all], ['a', 'b', 'c', 'd']);
  assert.deepEqual(dayState({ ...log, [T + 15]: { e: 'a', g: 3, d: 1 } }, T + 5).pending, [], 'добил через «гонять»');
  assert.deepEqual(dayState(undefined, T).pending, []);
});
test('срок двигает только первый ответ дня; после промаха фраза приходит завтра', () => {
  const r = { b: 2, due: T, n: 4 }; ans(r, 0, 0); assert.equal(r.due, T); assert.equal(r.b, 0);
  ans(r, 3, 0, false, 13); assert.equal(r.due, T + DAY); assert.equal(r.b, 0);
  const e = { b: 1, due: T, n: 4 }; ans(e, 3, 0); assert.equal(e.b, 2); assert.equal(e.due, T + STEPS[2] * DAY);
  const f = { b: 3, due: T + 9 * DAY, n: 4 }; ans(f, 3, 0); assert.equal(f.b, 3); assert.equal(f.due, T + 9 * DAY, '«гонять» заранее не отодвигает');
  const p = { b: 2, due: T, n: 4 }; ans(p, 1, 0); ans(p, 1, 0, false, 13); assert.equal(p.b, 1, 'ступень падает раз в день');
  const top = { b: 5, due: T, n: 9 }; ans(top, 3, 0); assert.equal(top.b, 5);
});

test('п.2: промах и «частично» ставят в «не угаданные», два верных подряд убирают, промах сбрасывает счёт', () => {
  for (const g of [0, 1]) {
    const srs = { a: { b: 1, due: T, n: 1 }, b: { b: 1, due: T, n: 1 } }, list = () => missedKeys(srs, ['a', 'b']);
    ans(srs.b, 3, 0); assert.deepEqual(list(), []);
    ans(srs.a, g, 0); assert.deepEqual(list(), ['a']);
    ans(srs.a, 2, 0, false, 13); assert.deepEqual(list(), ['a']);
    ans(srs.a, 1, 0, false, 14); ans(srs.a, 3, 0, false, 15); assert.deepEqual(list(), ['a'], 'счёт начался заново');
    ans(srs.a, 3, 0, false, 16); assert.deepEqual(list(), []);
  }
});
test('п.2: старый прогресс берётся из журнала и не теряется при первом ответе', () => {
  const log = { 5: { e: 'a', g: 0 }, 6: { e: 'a', g: 3 }, 7: { e: 'b', g: 1 }, 8: { e: 'b', g: 2 }, 9: { e: 'b', g: 3 }, 10: { e: 'c', g: 0 } };
  const old = fromLog(log), srs = { a: { b: 0, due: T, n: 2, l: 1 }, b: { b: 0, due: T, n: 3, p: 1 }, c: { b: 0, due: T, n: 1, l: 1 }, x: { b: 0, due: T, n: 0 } };
  assert.deepEqual(missedKeys(srs, Object.keys(srs), old), ['c', 'a']);
  answer(srs.a, 3, { ...at(0), first: true, old: old.get('a') });
  assert.deepEqual(missedKeys(srs, Object.keys(srs), old), ['c'], 'второй верный подряд: первый был в журнале');
  answer(srs.c, 3, { ...at(0), first: true, old: old.get('c') });
  assert.deepEqual(missedKeys(srs, Object.keys(srs), old), ['c'], 'один верный после старого промаха: ещё в списке');
  srs.c.off = true; assert.deepEqual(missedKeys(srs, Object.keys(srs), old), []);
});

test('п.3: три промаха в разные дни → «самые трудные»; несколько промахов за день = один', () => {
  const r = { b: 0, due: T, n: 0 };
  ans(r, 0, 0); ans(r, 0, 0, false, 13); ans(r, 1, 0, false, 14); assert.equal(missCount(r), 1); assert.equal(r.l, 1);
  ans(r, 1, 1); assert.equal(inHard(r), false); ans(r, 0, 2); assert.equal(inHard(r), true);
});
test('п.3: уходит после трёх верных дней подряд; день промаха и второй ответ за день не в счёт', () => {
  const r = { b: 0, due: T, n: 6, l: 2, p: 1 };
  ans(r, 0, 0); ans(r, 3, 0, false, 13); assert.equal(r.hd, 0, 'день промаха');
  ans(r, 2, 1); ans(r, 3, 1, false, 13); assert.equal(r.hd, 1);
  ans(r, 3, 2); assert.equal(r.hd, 2); assert.equal(inHard(r), true);
  ans(r, 1, 3); assert.equal(r.hd, 0, 'промах сбросил');
  ans(r, 3, 4); ans(r, 3, 5); ans(r, 3, 6); assert.equal(inHard(r), false); assert.equal(kindOf(r), 'old');
  ans(r, 0, 7); assert.equal(inHard(r), false, 'один новый промах назад не возвращает'); assert.equal(r.l, 4, 'история промахов цела');
});
test('п.3: сверху те, что чаще не угадываешь; старые записи без hm считаются по l и p', () => {
  const srs = { a: { n: 9, l: 1, p: 2 }, b: { n: 9, l: 5, p: 1 }, c: { n: 9, l: 2 }, d: { n: 9, l: 9, off: true }, e: { n: 9, l: 9, hm: 0 } };
  assert.deepEqual(hardKeys(srs, [...Object.keys(srs), 'ghost']), ['b', 'a']);
});

test('п.4: показанные = был ответ или ученик убрал; новые и без записи не показаны', () => {
  const srs = { a: { n: 2 }, b: { n: 0 }, c: { n: 0, off: true } };
  assert.equal(shownCount(srs, ['a', 'b', 'c', 'd']), 2); assert.equal(shownCount({}, []), 0);
});
