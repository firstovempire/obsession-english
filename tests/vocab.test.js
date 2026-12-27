// Тесты логики тренажёра слов (engine/vocab-core.js). Запуск: npm test (node --test, без зависимостей).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { trackWord, suggest, DAY, STREAK, REST, NEW_DAY, fresh, grade, unlockRe, check, todayQueue, missedList, hardList, status, isKnown, session, dupes, swipe, SWIPE, tilt, glow, weekOf, monthOf, collections, monthReviewDue, TAGS, pickRandom, track, MISS_OUT, withDir, shuffle, GAP, sessionMisses, POS, posOk, posLabel } from '../engine/vocab-core.js';

const D0 = Date.UTC(2026, 11, 9); // полночь учебного дня
const day = i => D0 + i * DAY;
// ответить «легко» в дни i, i+gap… пока запись не уйдёт на отдых
const easyOn = (r, i) => grade(r, true, day(i) + 1000, day(i));

test('три «легко» подряд в разные дни → отдых 14 дней, потом 45, потом выучено', () => {
  const r = fresh(D0);
  assert.equal(easyOn(r, 0).up, 0); assert.equal(r.k, 1); assert.equal(r.due, day(1));
  assert.equal(easyOn(r, 1).up, 0); assert.equal(r.k, 2); assert.equal(r.due, day(3));
  assert.equal(easyOn(r, 3).up, 1); assert.equal(r.lv, 1); assert.equal(r.due, day(3 + REST[0]));
  assert.equal(easyOn(r, 17).up, 1); assert.equal(r.lv, 2); assert.equal(r.due, day(17 + REST[1]));
  assert.equal(easyOn(r, 62).up, 1); assert.equal(r.lv, 3);
  assert.equal(easyOn(r, 242).up, 0); assert.equal(r.lv, 3, 'выученное остаётся выученным');
  assert.equal(STREAK, 3);
});

test('промах обнуляет серию и ступень, слово вернётся завтра', () => {
  const r = fresh(D0); easyOn(r, 0); easyOn(r, 1); easyOn(r, 3);
  assert.equal(r.lv, 1);
  const g = grade(r, false, day(17) + 5, day(17));
  assert.deepEqual(g, { counted: true, up: 0 });
  assert.equal(r.lv, 0); assert.equal(r.k, 0); assert.equal(r.l, 1); assert.equal(r.due, day(18));
  // промах посреди серии: две «легко» сгорают
  const q = fresh(D0); easyOn(q, 0); easyOn(q, 1); assert.equal(q.k, 2);
  grade(q, false, day(3) + 5, day(3));
  assert.equal(q.k, 0);
  easyOn(q, 4); easyOn(q, 5); assert.equal(q.lv, 0, 'после промаха снова нужны три «легко» подряд');
});

test('засчитывается только первый ответ за день: повторы в сессии сроки не двигают', () => {
  const r = fresh(D0);
  grade(r, false, day(0) + 10, day(0));
  const again = grade(r, true, day(0) + 20, day(0));
  assert.equal(again.counted, false);
  assert.equal(r.k, 0); assert.equal(r.l, 1); assert.equal(r.n, 1);
  assert.equal(easyOn(r, 1).counted, true); assert.equal(r.k, 1);
});

test('«пишу по-английски» закрыт до первого «легко» в «узнаю»', () => {
  const e = { er: fresh(D0) };
  assert.equal(unlockRe(e, D0), false);
  grade(e.er, false, D0 + 1, D0);
  assert.equal(unlockRe(e, D0), false); assert.equal(e.re, undefined);
  easyOn(e.er, 1);
  assert.equal(unlockRe(e, day(1)), true); assert.equal(e.re.due, day(2));
  assert.equal(unlockRe(e, day(1)), false, 'второй раз не пересоздаёт');
});

test('сверка: регистр, пробелы, a / the / to не важны, опечатка важна', () => {
  const w = { en: 'decide', alt: ['make a decision'] };
  assert.equal(check('  Decide ', w), true);
  assert.equal(check('to decide', w), true);
  assert.equal(check('Make a  decision.', w), true);
  assert.equal(check('decied', w), false);
  assert.equal(check('', w), false);
  assert.equal(check('a crowd', { en: 'crowd' }), true);
  assert.equal(check('crowds', { en: 'crowd' }), false);
});

test('очередь дня: сначала просроченные, новых не больше нормы, отвеченные сегодня не повторяются', () => {
  const V = {};
  for (let i = 0; i < NEW_DAY + 5; i++) V['w' + i] = { er: fresh(D0), t: i };
  V.old = { er: { lv: 0, k: 1, due: day(-1), n: 1, l: 0 }, t: 100 };
  V.done = { er: { lv: 0, k: 1, due: D0, n: 1, l: 0, last: D0 + 5 }, t: 101 };
  const q = todayQueue(V, D0);
  assert.deepEqual(q[0], { en: 'old', d: 'er' });
  assert.equal(q.filter(x => x.en.startsWith('w')).length, NEW_DAY);
  assert.ok(!q.some(x => x.en === 'done'));
  // 5 новых уже начаты сегодня → новых осталось норма − 5
  for (let i = 0; i < 5; i++) grade(V['w' + i].er, true, D0 + 9, D0);
  assert.equal(todayQueue(V, D0).filter(x => x.en.startsWith('w')).length, NEW_DAY - 5);
});

test('не угаданные и трудные', () => {
  const V = {
    a: { er: { lv: 0, k: 0, due: D0, n: 2, l: 1, miss: 5 } },
    b: { er: { lv: 1, k: 0, due: D0, n: 5, l: 1, miss: 1 } },
    c: { er: { lv: 0, k: 1, due: D0, n: 4, l: 3, miss: 9 }, re: { lv: 0, k: 0, due: D0, n: 1, l: 0 } },
  };
  assert.deepEqual(missedList(V), [{ en: 'c', d: 'er' }, { en: 'a', d: 'er' }]);
  assert.deepEqual(hardList(V), [{ en: 'c', d: 'er' }]);
});

test('статус слова и «знаю»', () => {
  assert.equal(status({ er: fresh(D0) }), 'new');
  assert.equal(status({ er: { lv: 1, n: 3 } }), 'learning', 'без «пишу» слово не на отдыхе');
  assert.equal(status({ er: { lv: 2, n: 5 }, re: { lv: 1, n: 3 } }), 'rest');
  assert.equal(status({ er: { lv: 3, n: 7 }, re: { lv: 3, n: 7 } }), 'learned');
  assert.equal(isKnown({ er: { lv: 2 }, re: { lv: 0 } }), false);
  assert.equal(isKnown({ er: { lv: 2 }, re: { lv: 1 } }), true);
});

test('сессия: промах возвращает карточку, «гонять» требует 2 раза подряд', () => {
  const s1 = session([{ en: 'a' }, { en: 'b' }], 1);
  s1.answer(false); assert.equal(s1.left(), 2); assert.equal(s1.next().en, 'b');
  s1.answer(true); s1.answer(true); assert.equal(s1.left(), 0); assert.equal(s1.answers(), 3);
  const s2 = session([{ en: 'a' }], 2);
  s2.answer(true); assert.equal(s2.left(), 1);
  s2.answer(false); s2.answer(true); assert.equal(s2.left(), 1, 'промах обнуляет серию в сессии');
  s2.answer(true); assert.equal(s2.left(), 0);
});

test('повтор слова в разных модулях находится', () => {
  assert.deepEqual(dupes([{ en: 'crowd', day: '2026-12-09' }, { en: 'Lawyer' }, { en: 'a crowd', day: '2026-12-10' }]), ['a crowd (уже есть: 2026-12-09)']);
  assert.deepEqual(dupes([{ en: 'still' }, { en: 'steel' }]), []);
});

test('свайп: касание переворачивает, оценка только у перевёрнутой карточки и дальше порога', () => {
  assert.equal(swipe(0, false), 'tap');
  assert.equal(swipe(-5, true), 'tap');
  assert.equal(swipe(SWIPE.tap, true), null);           // уже не касание, но и не оценка
  assert.equal(swipe(SWIPE.go, true), null);            // ровно порог — карточка возвращается
  assert.equal(swipe(SWIPE.go + 1, true), 'ok');
  assert.equal(swipe(-(SWIPE.go + 1), true), 'no');
  assert.equal(swipe(300, false), null);                // не перевёрнута — оценки нет
  assert.equal(tilt(44), 2);
  assert.equal(glow(SWIPE.go / 2), 0.5);
  assert.equal(glow(-3 * SWIPE.go), 1);
});

test('фраза не получает «пишу», слово получает', () => {
  const ph = { p: 1, er: fresh(D0), t: 1 }, wd = { er: fresh(D0), t: 1 };
  easyOn(ph.er, 0); easyOn(wd.er, 0);
  assert.equal(unlockRe(ph, D0), false); assert.equal(ph.re, undefined);
  assert.equal(unlockRe(wd, D0), true); assert.ok(wd.re);
});

test('неделя с понедельника по воскресенье, месяц по дате', () => {
  assert.equal(weekOf('2026-12-07'), '2026-12-07');      // понедельник
  assert.equal(weekOf('2026-12-13'), '2026-12-07');      // воскресенье той же недели
  assert.equal(weekOf('2026-12-14'), '2026-12-14');
  assert.equal(weekOf('2027-01-01'), '2026-12-28');      // неделя через Новый год
  assert.equal(monthOf('2026-12-31'), '2026-12');
  assert.equal(monthOf('2027-01-01'), '2027-01');
});

test('коллекции: день, неделя, месяц, тема; свежие первыми, темы по списку', () => {
  const C = collections([
    { en: 'crowd', day: '2026-12-09', tag: 'люди' }, { en: 'guilt', day: '2026-12-09', tag: 'чувства' },
    { en: 'lawyer', day: '2026-12-14', tag: 'люди' }, { en: 'snow', day: '2027-01-02' }, { en: 'own' },
  ]);
  assert.deepEqual(C.day.get('2026-12-09'), ['crowd', 'guilt']);
  assert.deepEqual([...C.week.keys()], ['2026-12-28', '2026-12-14', '2026-12-07']);
  assert.deepEqual(C.month.get('2026-12'), ['crowd', 'guilt', 'lawyer']);
  assert.deepEqual([...C.month.keys()], ['2027-01', '2026-12']);
  assert.deepEqual(C.tag.get('люди'), ['crowd', 'lawyer']);
  assert.deepEqual([...C.tag.keys()], ['люди', 'чувства']);
  assert.ok(!C.day.has(undefined) && !C.tag.has(undefined));
});

test('повтор месяца: первые 7 дней, только прошлый месяц со словами, пока не сделан', () => {
  const m = new Set(['2026-12']);
  assert.equal(monthReviewDue('2027-01-01', {}, m), '2026-12');   // через Новый год
  assert.equal(monthReviewDue('2027-01-07', {}, m), '2026-12');
  assert.equal(monthReviewDue('2027-01-08', {}, m), null);
  assert.equal(monthReviewDue('2027-01-03', { '2026-12': { ok: 5, n: 9 } }, m), null);
  assert.equal(monthReviewDue('2027-02-02', {}, m), null);          // в январе слов не было
  assert.equal(monthReviewDue('2026-12-05', {}, new Set(['2026-11'])), '2026-11');
  assert.ok(TAGS.length >= 8 && new Set(TAGS).size === TAGS.length);
});

test('случайная подборка: ровно n разных, не больше списка, ноль и мусор — пусто', () => {
  const L = Array.from({ length: 30 }, (_, i) => 'w' + i);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const a = pickRandom(L, 20, rnd);
  assert.equal(a.length, 20); assert.equal(new Set(a).size, 20); assert.ok(a.every(x => L.includes(x)));
  assert.notDeepEqual(a, L.slice(0, 20));                         // перемешано, а не первые 20
  assert.equal(pickRandom(L, 99, rnd).length, 30);
  assert.deepEqual(pickRandom(L, 0, rnd), []); assert.deepEqual(pickRandom(L, 'abc', rnd), []); assert.deepEqual(pickRandom(L, -5, rnd), []);
  assert.deepEqual(pickRandom(['x', 'y'], 2, () => 0.999).sort(), ['x', 'y']);   // край генератора
  assert.deepEqual(L, Array.from({ length: 30 }, (_, i) => 'w' + i));            // исходный список не тронут
});

/* генератор с заданной последовательностью значений [0, 1) */
const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };

test('не угаданные: слово уходит после MISS_OUT «угадал» подряд, в тот же день тоже', () => {
  const V = { a: { er: fresh(D0) } }, r = V.a.er;
  grade(r, false, D0 + 1, D0); track(r, false, D0 + 1);
  assert.deepEqual(missedList(V), [{ en: 'a', d: 'er' }]);
  for (let i = 1; i < MISS_OUT; i++) { grade(r, true, D0 + 9, D0); track(r, true, D0 + 9); }
  assert.equal(missedList(V).length, 1, 'одного «угадал» мало');
  track(r, true, D0 + 10);
  assert.deepEqual(missedList(V), []);
  assert.equal(r.lv, 0, 'расписание повторов не меняется');
  assert.equal(MISS_OUT, 2);
});

test('не угаданные: промах между «угадал» обнуляет серию, новый промах возвращает слово', () => {
  const V = { a: { er: fresh(D0) } }, r = V.a.er;
  track(r, false, 1); track(r, true, 2); track(r, false, 3); track(r, true, 4);
  assert.equal(missedList(V).length, 1);
  track(r, true, 5); assert.equal(missedList(V).length, 0);
  track(r, false, 6); assert.equal(missedList(V).length, 1, 'промах в «гонять» тоже возвращает');
});

test('не угаданные: старые записи без hit — по старому правилу, промах на отдыхе — в списке', () => {
  const V = {
    old: { er: { lv: 0, k: 0, due: D0, n: 2, l: 1, miss: 5 } },
    rested: { er: { lv: 1, k: 0, due: D0, n: 5, l: 1, miss: 1 } },
  };
  assert.deepEqual(missedList(V), [{ en: 'old', d: 'er' }]);
  track(V.rested.er, false, 9);
  assert.deepEqual(missedList(V).map(x => x.en), ['rested', 'old'], 'свежий промах первым');
});

test('направление: er/re — каждое слово один раз, mix — как пришло', () => {
  const items = [{ en: 'a', d: 'er' }, { en: 'a', d: 're' }, { en: 'b', d: 'er' }];
  assert.deepEqual(withDir(items, 're'), [{ en: 'a', d: 're' }, { en: 'b', d: 're' }]);
  assert.deepEqual(withDir(items, 'er'), [{ en: 'a', d: 'er' }, { en: 'b', d: 'er' }]);
  assert.equal(withDir(items, 'mix'), items);
  assert.equal(withDir(items, undefined), items);
});

test('сессия: карточка возвращается в случайное место, но не ближе GAP', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f'].map(en => ({ en }));
  const order = s => { const o = []; let k = 0; while (s.next() && k++ < 99) { o.push(s.next().en); s.answer(true); } return o; };
  // rnd = 0 → ближайшее допустимое место (через GAP карточек)
  const near = session(items, 1, seq(0)); near.answer(false);
  assert.equal(near.next().en, 'b'); near.answer(true);
  assert.equal(near.next().en, 'c'); near.answer(true);
  assert.equal(near.next().en, 'a', `промах вернулся через ${GAP}`);
  // rnd близко к 1 → в конец очереди, а не в блок с первыми
  const far = session(items, 1, seq(0.99)); far.answer(false);
  assert.deepEqual(order(far), ['b', 'c', 'd', 'e', 'f', 'a']);
  assert.equal(GAP, 2);
});

test('сессия «гонять»: угаданная один раз карточка не держится блоком с соседями', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(en => ({ en }));
  const s = session(items, 2, seq(0.99));
  const seen = []; for (let i = 0; i < 8; i++) { seen.push(s.next().en); s.answer(true); }
  assert.deepEqual(seen, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 'сначала все слова по разу, потом повтор');
});

test('перемешивание: все элементы на месте, порядок от генератора', () => {
  const list = [1, 2, 3, 4];
  assert.deepEqual(shuffle(list, seq(0.99)).slice().sort(), [1, 2, 3, 4]);
  assert.deepEqual(shuffle(list, seq(0.99)), [4, 1, 2, 3]);
  assert.deepEqual(list, [1, 2, 3, 4], 'исходный список не меняется');
});

test('не угаданные: в день промаха «угадал» вне «гонять» не убирает слово из списка', () => {
  const V = { a: { er: fresh(D0) } }, r = V.a.er, opt = { day: D0, drill: false };
  track(r, false, D0 + 1, opt);
  track(r, true, D0 + 2, opt); track(r, true, D0 + 3, opt); track(r, true, D0 + 4, opt);
  assert.deepEqual(missedList(V), [{ en: 'a', d: 'er' }], 'возврат в норме и игры в тот же день не очищают');
});

test('не угаданные: в день промаха «гонять» убирает слово после MISS_OUT «угадал»', () => {
  const V = { a: { er: fresh(D0) } }, r = V.a.er;
  track(r, false, D0 + 1, { day: D0, drill: false });
  track(r, true, D0 + 2, { day: D0, drill: true });
  assert.equal(missedList(V).length, 1, 'одного мало');
  track(r, true, D0 + 3, { day: D0, drill: true });
  assert.deepEqual(missedList(V), []);
});

test('не угаданные: на следующий день считаются ответы в любом режиме', () => {
  const V = { a: { er: fresh(D0) } }, r = V.a.er, next = { day: day(1), drill: false };
  track(r, false, D0 + 1, { day: D0, drill: false });
  track(r, true, day(1) + 1, next);
  assert.equal(missedList(V).length, 1);
  track(r, true, day(1) + 2, next);
  assert.deepEqual(missedList(V), []);
});

test('промахи сессии: без повторов, в порядке первого промаха; нет промахов → пусто', () => {
  assert.deepEqual(sessionMisses([]), []);
  assert.deepEqual(sessionMisses([{ en: 'a', easy: true }, { en: 'b', easy: true }]), []);
  assert.deepEqual(sessionMisses([
    { en: 'b', easy: false }, { en: 'a', easy: true }, { en: 'c', easy: false }, { en: 'b', easy: false }, { en: 'a', easy: false },
  ]), ['b', 'c', 'a']);
});

/* ---------- дневная норма слов (normQueue) ---------- */
import { normQueue, normSize, NORM, MORE, NORM_PATTERN, doneToday } from '../engine/vocab-core.js';
const BIG = 40, STEP = 20; // размер нормы в тестах состава, от боевого NORM не зависит
// o старых (учу, оба направления просрочены), n новых, m не угаданных; t — порядок добавления
function bank(o, n, m) {
  const V = {}; let t = 0;
  for (let i = 0; i < o; i++) V['o' + i] = { er: { lv: 0, k: 1, due: day(-5 - i), n: 2, l: 0, first: day(-30) }, re: { lv: 0, k: 1, due: day(-5 - i), n: 2, l: 0, first: day(-30) }, t: t++ };
  for (let i = 0; i < n; i++) V['n' + i] = { er: fresh(D0), t: t++ };
  for (let i = 0; i < m; i++) V['m' + i] = { er: { lv: 0, k: 0, due: day(-1), n: 3, l: 1, miss: day(-1), out: 1, first: day(-30) }, t: t++ };
  return V;
}
const kinds = q => q.reduce((a, x) => (a[x.en[0]]++, a), { o: 0, n: 0, m: 0 });

test('норма слов: большой завал → BIG карточек, смесь 20 старых + 10 новых + 10 не угаданных', () => {
  const q = normQueue(bank(100, 30, 30), D0, BIG);
  assert.equal(q.length, BIG);
  assert.deepEqual(kinds(q), { o: 20, n: 10, m: 10 });
  assert.equal(NORM_PATTERN.length, 4);
});

test('норма слов: у слова одно направление в день; при равном сроке — «пишу», иначе то, что ждёт дольше', () => {
  const V = bank(3, 0, 0);
  V.o1.er.due = day(-20);
  const q = normQueue(V, D0);
  assert.equal(q.length, 3);
  assert.equal(new Set(q.map(x => x.en)).size, 3);
  assert.equal(q.find(x => x.en === 'o0').d, 're');
  assert.equal(q.find(x => x.en === 'o1').d, 'er');
});

test('норма слов: слово, отвеченное сегодня в одном направлении, второе направление сегодня не приходит', () => {
  const V = bank(2, 0, 0);
  grade(V.o0.re, true, D0 + 9, D0);
  const q = normQueue(V, D0);
  assert.deepEqual(q.map(x => x.en), ['o1']);
  // назавтра отложенное «узнаю» снова в норме
  assert.ok(normQueue(V, day(1)).some(x => x.en === 'o0' && x.d === 'er'));
});

test('норма слов: отвеченные сегодня уменьшают остаток; «ещё STEP» даёт новые карточки без повторов', () => {
  const V = bank(100, 30, 30);
  const first = normQueue(V, D0, BIG);
  first.forEach(x => grade(V[x.en][x.d], true, D0 + 9, D0));
  assert.equal(doneToday(V, D0), BIG);
  assert.deepEqual(normQueue(V, D0, BIG), []);
  const more = normQueue(V, D0, BIG + STEP);
  assert.equal(more.length, STEP);
  const seen = new Set(first.map(x => x.en));
  assert.ok(more.every(x => !seen.has(x.en)));
  assert.deepEqual(kinds(more), { o: 15, n: 0, m: 5 }, 'новые на сегодня кончились, их места занимают старые');
});

test('норма слов: групп не хватает → добирают другие; мало слов → отдаёт все; keep отсекает удалённые', () => {
  assert.equal(normQueue(bank(50, 0, 0), D0, BIG).length, BIG);
  assert.equal(normQueue(bank(2, 1, 1), D0).length, 4);
  assert.deepEqual(normQueue(bank(3, 0, 0), D0, BIG, en => en !== 'o1').map(x => x.en).sort(), ['o0', 'o2']);
});

test('норма слов: старые по давности, новые по порядку добавления, лимит новых в день сохраняется', () => {
  const q = normQueue(bank(5, 0, 0), D0, 2);
  assert.deepEqual(q.map(x => x.en), ['o4', 'o3']);
  const V = bank(0, NEW_DAY + 10, 0);
  const all = normQueue(V, D0, 100);
  assert.equal(all.length, NEW_DAY);
  assert.deepEqual(all.slice(0, 3).map(x => x.en), ['n0', 'n1', 'n2']);
});

/* ---------- слова последнего модуля в норме ---------- */
import { latestWords } from '../engine/vocab-core.js';
// 8 карточек последнего модуля, добавлены позже всех остальных
function withLatest(V) { const L = new Set(); for (let i = 0; i < 8; i++) { V['z' + i] = { er: fresh(D0), t: 1000 + i }; L.add('z' + i); } return L; }
const count = (q, c) => q.filter(x => x.en[0] === c).length;

test('последний модуль: при завале все 8 в норме, плюс 2 ранних новых, 20 старых и 10 не угаданных', () => {
  const V = bank(100, 30, 30), L = withLatest(V), q = normQueue(V, D0, BIG, () => true, L);
  assert.equal(q.length, BIG);
  assert.deepEqual(['z', 'n', 'o', 'm'].map(c => count(q, c)), [8, 2, 20, 10]);
});

test('последний модуль: остаток нормы мал или исчерпан — непоказанные слова всё равно приходят', () => {
  const V = bank(100, 0, 0), L = withLatest(V);
  normQueue(V, D0, BIG).filter(x => x.en[0] === 'o').slice(0, 30).forEach(x => grade(V[x.en][x.d], true, D0 + 9, D0));
  for (const size of [30, 35]) {
    const q = normQueue(V, D0, size, () => true, L);
    assert.equal(q.length, 8); assert.equal(count(q, 'z'), 8);
  }
  L.forEach(en => grade(V[en].er, true, D0 + 9, D0));
  assert.deepEqual(normQueue(V, D0, 30, () => true, L), [], 'показанные сегодня второй раз не приходят');
});

test('последний модуль: вместе с ранними новыми не больше NEW_DAY за день', () => {
  const V = bank(0, 30, 0), L = withLatest(V), q = normQueue(V, D0, 100, () => true, L);
  assert.equal(q.length, NEW_DAY); assert.equal(count(q, 'z'), 8);
});

test('последний модуль: удалённое из каталога слово не приходит; нет новых — норма из старых', () => {
  const V = bank(100, 0, 0), L = withLatest(V);
  assert.equal(count(normQueue(V, D0, BIG, en => en !== 'z0', L), 'z'), 7);
  assert.equal(count(normQueue(bank(100, 0, 0), D0, BIG, () => true, L), 'o'), BIG);
});

test('непройденное «пишу» идёт со старыми по сроку и не занимает места новых', () => {
  const V = bank(30, 20, 0);
  for (let i = 0; i < 40; i++) V['r' + i] = { er: { lv: 0, k: 1, due: day(2), n: 1, l: 0, first: day(-9) }, re: fresh(day(-9)), t: i };
  const q = normQueue(V, D0, BIG);
  assert.equal(count(q, 'n'), 10);
  assert.ok(count(q, 'r') > 0 && count(q, 'o') > 0);
  assert.equal(count(q, 'r') + count(q, 'o'), 30);
});

test('latestWords: самый поздний открытый модуль, без закрытых дней и своих слов', () => {
  const ws = [{ en: 'a', day: '2026-12-22' }, { en: 'b', day: '2026-12-23' }, { en: 'c', day: '2026-12-23' }, { en: 'd', day: '2026-12-24' }, { en: 'own', day: '2026-12-23', own: 1 }, { en: 'nod', day: '' }];
  assert.deepEqual([...latestWords(ws, d => d <= '2026-12-23')], ['b', 'c']);
  assert.equal(latestWords([], () => true).size, 0);
});

test('часть речи: одна, две, фраза дня, свои слова без pos', () => {
  assert.equal(posLabel({ en: 'trust', pos: 'v' }), 'глагол');
  assert.equal(posLabel({ en: 'lie', pos: 'n/v' }), 'существительное · глагол');
  assert.equal(posLabel({ en: "I'm back.", ph: 1 }), 'фраза');
  assert.equal(posLabel({ en: 'own', own: 1 }), '');
  assert.equal(posLabel({ en: 'x', pos: 'verb' }), '', 'неизвестный код не показываем');
});

test('pos: только коды из POS, без повторов и пустых частей', () => {
  for (const p of ['n', 'adv', 'v/n', 'pv', 'phr']) assert.ok(posOk(p), p);
  for (const p of ['', 'n/', 'n/n', 'noun', 'toString', 'n v', undefined, 3]) assert.ok(!posOk(p), String(p));
  assert.ok(Object.keys(POS).length >= 8);
});

test('у каждого слова в модулях дня есть верная часть речи', async () => {
  const root = fileURLToPath(new URL('../content/days/', import.meta.url)), bad = [];
  const files = readdirSync(root, { recursive: true }).filter(x => /\.js$/.test(x));
  for (const x of files) {
    const d = (await import(pathToFileURL(join(root, x)).href)).default;
    for (const w of d.vocab || []) if (!posOk(w.pos)) bad.push(`${x}: ${w.en}`);
  }
  assert.ok(files.length > 0);
  assert.deepEqual(bad, []);
});

test('статус фразы: «пишу» у неё нет, хватает «узнаю»', () => {
  assert.equal(status({ p: 1, er: { lv: 0, n: 1 } }), 'learning');
  assert.equal(status({ p: 1, er: { lv: 1, n: 3 } }), 'rest');
  assert.equal(status({ p: 1, er: { lv: 3, n: 7 } }), 'learned');
  assert.equal(status({ p: 1, er: { lv: 2, n: 5 }, re: { lv: 0, n: 1 } }), 'rest', '«пишу», открытое раньше по ошибке, не мешает');
});

test('не угаданные: выбранное направление убирает слово, промах которого в другом направлении', () => {
  for (const [bad, d] of [['er', 're'], ['re', 'er']]) {
    const e = { er: fresh(D0), re: fresh(D0) }, opt = { day: D0, drill: true, both: true };
    track(e[bad], false, D0 + 1);
    trackWord(e, d, true, D0 + 2, opt); assert.equal(missedList({ a: e }).length, 1, 'одного «угадал» мало');
    trackWord(e, d, true, D0 + 3, opt); assert.equal(missedList({ a: e }).length, 0);
  }
});

test('не угаданные: вперемешку направления считаются отдельно', () => {
  const e = { er: fresh(D0), re: fresh(D0) };
  track(e.er, false, D0 + 1);
  for (let i = 2; i < 5; i++) trackWord(e, 're', true, D0 + i, { day: D0, drill: true, both: false });
  assert.deepEqual(missedList({ a: e }), [{ en: 'a', d: 'er' }]);
});

test('не угаданные: промах в выбранном направлении не засчитывается второму как «угадал»', () => {
  const e = { er: fresh(D0), re: fresh(D0) }, opt = { day: D0, drill: true, both: true };
  track(e.er, false, D0 + 1); trackWord(e, 're', false, D0 + 2, opt);
  assert.equal(e.er.hit, 0); assert.equal(missedList({ a: e }).length, 2);
});

test('фраза в прогоне «рус → англ»: ответ идёт в «узнаю», «пишу» не заводится', () => {
  const e = { p: 1, er: fresh(D0) }, opt = { day: D0, drill: true, both: true };
  trackWord(e, 're', false, D0 + 1, opt); assert.equal(missedList({ a: e }).length, 1); assert.equal(e.re, undefined);
  trackWord(e, 're', true, D0 + 2, opt); assert.equal(e.er.hit, 1, 'один ответ = один шаг');
  trackWord(e, 're', true, D0 + 3, opt); assert.equal(missedList({ a: e }).length, 0);
});

test('оценка сайта: написал верно → угадал, неверно → не угадал, не писал → решает ученик', () => {
  assert.equal(suggest(true, true), 1); assert.equal(suggest(true, false), 0); assert.equal(suggest(false, false), null);
});

test('размер нормы — по минутам плана: 5 мин → 15, 10 → 30, слов в плане нет → NORM', () => {
  assert.deepEqual([5, 10, 0, undefined].map(normSize), [15, 30, NORM, NORM]);
  const V = bank(100, 30, 30), q = normQueue(V, D0, normSize(5));
  assert.equal(q.length, 15);
  q.slice(0, 6).forEach(x => grade(V[x.en][x.d], true, D0 + 9, D0));
  assert.equal(normQueue(V, D0, normSize(5)).length, 9, 'отвеченные сегодня вычитаются');
  assert.equal(normQueue(V, D0, normSize(5) + MORE).length, 9 + MORE);
});
