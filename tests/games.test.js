// Тесты логики игр со словами (engine/games-core.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pairsRound, pairsScore, MISS_PENALTY, cloze, clozeCheck, lettersOk, scramble, lettersCheck, phraseTasks, phrasePieces, phraseCheck, PHRASE_MAX,
  sprintCard, sprintStart, sprintAnswer, SPRINT_STEP, SPRINT_MAX, SPRINT_PTS, timeLeft, SPRINT_MS, isRecord } from '../engine/games-core.js';

const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
const W = (en, ru, ex, ph) => ({ en, ru, ...(ex ? { ex } : {}), ...(ph ? { ph: 1 } : {}) });

/* ---------- пары ---------- */
test('пары: слева и справа одни и те же слова, без фраз, пока хватает слов', () => {
  const ws = ['a', 'b', 'c', 'd', 'e', 'f'].map(x => W(x, 'ру-' + x)).concat(W('Sit tight.', 'Сиди тихо.', '', 1));
  const r = pairsRound(ws, seq(0.3, 0.7, 0.1));
  assert.equal(r.left.length, 5);
  assert.deepEqual([...r.right].sort(), [...r.left].sort());
  assert.ok(!r.left.includes('Sit tight.'));
});

test('пары: фразы добирают раунд, одинаковый перевод дважды не берётся', () => {
  const ws = [W('a', 'кот'), W('b', 'Кот'), W('Sit tight.', 'Сиди тихо.', '', 1)];
  const r = pairsRound(ws, seq(0));
  assert.equal(r.left.length, 2);
  assert.ok(r.left.includes('Sit tight.'));
});

test('пары: ошибка стоит штрафных секунд', () => {
  assert.equal(pairsScore(20000, 2), 20000 + 2 * MISS_PENALTY);
  assert.equal(isRecord('pairs', 19000, 20000), true);
  assert.equal(isRecord('pairs', 21000, 20000), false);
  assert.equal(isRecord('sprint', 120, 100), true);
  assert.equal(isRecord('sprint', 80, null), true);
});

/* ---------- пропуск в примере ---------- */
test('пропуск: слово в той же форме, знак после пропуска отдельно', () => {
  const c = cloze(W('ending', 'концовка', 'The ending of the book is a surprise.'));
  assert.deepEqual(c, { before: 'The', answer: 'ending', tail: '', after: 'of the book is a surprise.', size: 6 });
  const d = cloze(W('coat', 'пальто', 'Plato is sleeping on her coat.'));
  assert.equal(d.answer, 'coat'); assert.equal(d.tail, '.'); assert.equal(d.after, '');
});

test('пропуск: другая форма слова находится, ответ — как в примере', () => {
  assert.equal(cloze(W('decide', 'решать', 'Who decides which ideas stay in your mind?')).answer, 'decides');
  assert.equal(cloze(W('trick', 'уловка', 'Aristotle describes thirteen tricks.')).answer, 'tricks');
  assert.equal(cloze(W('so that', 'чтобы', 'I write new words down so that I don\'t forget them.')).answer, 'so that');
});

test('пропуск: нет примера, фраза или слово не найдено → null; похожее начало не путается', () => {
  assert.equal(cloze(W('fall for a trick', 'попасться', 'Smart people fall for this trick too.')), null);
  assert.equal(cloze(W('lawyer', 'юрист')), null);
  assert.equal(cloze(W('Sit tight.', 'Сиди тихо.', 'заметка', 1)), null);
  assert.equal(cloze(W('still', 'всё ещё', 'The stillness is strange.')), null, 'stillness — другое слово');
  assert.equal(cloze(W('ago', 'назад', 'Two years ago.')).answer, 'ago', 'короткое слово целиком');
});

test('пропуск: проверка ответа — верно, другая форма, неверно', () => {
  const w = W('trick', 'уловка', 'Aristotle describes thirteen tricks.'), c = cloze(w);
  assert.equal(clozeCheck(' Tricks ', c, w), 'ok');
  assert.equal(clozeCheck('trick', c, w), 'form');
  assert.equal(clozeCheck('tricky', c, w), 'no');
  assert.equal(clozeCheck('', c, w), 'no');
});

/* ---------- буквы ---------- */
test('буквы: только одиночные слова от 3 букв', () => {
  assert.equal(lettersOk(W('ending', 'x')), true);
  assert.equal(lettersOk(W('so that', 'x')), false);
  assert.equal(lettersOk(W('go', 'x')), false);
  assert.equal(lettersOk(W('Sit tight.', 'x', '', 1)), false);
});

test('буквы: перемешаны, тот же набор, само слово не выпадает', () => {
  const s = scramble('Ending', seq(0.99));
  assert.notEqual(s.join(''), 'ending');
  assert.deepEqual([...s].sort(), 'ending'.split('').sort());
  // генератор, который всегда оставляет порядок (j = i), всё равно не отдаёт слово как есть
  assert.notEqual(scramble('coat', seq(0)).join(''), 'coat');
  assert.equal(lettersCheck('ending'.split(''), 'Ending'), true);
  assert.equal(lettersCheck('edning'.split(''), 'ending'), false);
});

/* ---------- фраза ---------- */
test('фраза: задания из фраз дня и примеров, без слишком коротких и длинных', () => {
  const t = phraseTasks([
    W("I'll give it a try.", 'Я попробую.', 'заметка', 1),
    W('ending', 'концовка', 'The ending is a surprise.'),
    W('lawyer', 'юрист'),
    W('ok', 'ок', 'Okay then.'),
    W('long', 'длинно', Array(PHRASE_MAX + 1).fill('word').join(' ')),
  ]);
  assert.deepEqual(t.map(x => x.text), ["I'll give it a try.", 'The ending is a surprise.']);
  assert.equal(t[0].hint, 'Я попробую.');
  assert.match(t[1].hint, /ending/);
});

test('фраза: куски перемешаны, одинаковые слова можно ставить в любом порядке', () => {
  const p = phrasePieces('The more, the better.', seq(0));
  assert.notEqual(p.join(' '), 'The more, the better.');
  assert.deepEqual([...p].sort(), ['The', 'better.', 'more,', 'the'].sort());
  assert.equal(phraseCheck(['I', 'like', 'it', 'and', 'I', 'love', 'it'], 'I like it and I love it'), true);
  assert.equal(phraseCheck(['like', 'I', 'it'], 'I like it'), false);
});

/* ---------- спринт ---------- */
test('спринт: верная карточка или чужой перевод с другим ru', () => {
  const ws = [W('a', 'кот'), W('b', 'пёс'), W('c', 'кот')];
  assert.deepEqual(sprintCard(ws, seq(0, 0.1)), { en: 'a', ru: 'кот', truth: true });
  const f = sprintCard(ws, seq(0, 0.9, 0));
  assert.deepEqual(f, { en: 'a', ru: 'пёс', truth: false });
  assert.equal(sprintCard([W('a', 'кот')], seq(0, 0.9)).truth, true, 'чужого перевода нет → верная');
});

test('спринт: множитель растёт за серию, ошибка сбрасывает, потолок', () => {
  let s = sprintStart();
  for (let i = 0; i < SPRINT_STEP; i++) s = sprintAnswer(s, true);
  assert.equal(s.mult, 2); assert.equal(s.score, SPRINT_STEP * SPRINT_PTS);
  s = sprintAnswer(s, true); assert.equal(s.score, SPRINT_STEP * SPRINT_PTS + 2 * SPRINT_PTS);
  s = sprintAnswer(s, false); assert.equal(s.mult, 1); assert.equal(s.streak, 0); assert.equal(s.no, 1);
  for (let i = 0; i < SPRINT_STEP * 10; i++) s = sprintAnswer(s, true);
  assert.equal(s.mult, SPRINT_MAX);
});

test('спринт: таймер считает от старта и не уходит в минус', () => {
  assert.equal(timeLeft(1000, 1000), SPRINT_MS);
  assert.equal(timeLeft(1000, 31000), SPRINT_MS - 30000);
  assert.equal(timeLeft(1000, 1000 + SPRINT_MS + 5), 0);
});
