// Тесты сравнения перевода с образцами (engine/answer.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { norm, compare, pastError, quizOptions } from '../engine/answer.js';

const PHIL = ['I like talking to you about philosophy.', 'I like talking with you about philosophy.', 'I enjoy talking to you about philosophy.', 'I enjoy talking with you about philosophy.'];

test('верный ответ: показываем совпавший вариант, а не первый в списке', () => {
  const r = compare('i enjoy talking with you about philosophy', PHIL);
  assert.equal(r.ok, true);
  assert.equal(r.best, PHIL[3]);
  assert.deepEqual(r.rest, PHIL.slice(0, 3));
});

test('опечатка: сравниваем с самым похожим вариантом', () => {
  const r = compare('I enjoy talking with you about phylosophi', PHIL);
  assert.equal(r.ok, false);
  assert.equal(r.best, PHIL[3]);
});

test('одинаково похожие варианты: берём первый', () => {
  assert.equal(compare('I like cots', ['I like cats', 'I like cuts']).best, 'I like cats');
});

test('сокращения, апостроф, регистр и точка не мешают совпасть', () => {
  assert.equal(compare('It is cozy', ['It’s cozy.']).ok, true);
  assert.equal(norm("I can not go!"), norm("I can't go"));
});

test('в остальных нет дублей, которые отличаются только сокращением', () => {
  assert.deepEqual(compare("It's big", ["It's big.", 'It is big.', 'It is huge.', "It's huge."]).rest, ['It is huge.']);
});

test('один вариант и ответ совсем не похож', () => {
  assert.deepEqual(compare('xyz', ['We need heroes.']), { ok: false, best: 'We need heroes.', rest: [] });
});

const FILM = ["I don't understand that film.", "I don't understand this movie.", "I don't understand this film."];

test('старая ошибка: зачёркнута только опечатка, верные слова не тронуты', () => {
  assert.equal(pastError("I don't inderstand this film", FILM), "I don't <del>inderstand</del> this film.");
});

test('старая ошибка: верное слово не подсказываем, на месте пропуска «…»', () => {
  const r = pastError('Do your mom work in hospital', ['Does your mom work in a hospital?']);
  assert.equal(r, '<del>Do</del> your mom work in <ins>…</ins> hospital?');
  assert.ok(!r.includes('Does'));
});

test('старая ошибка: несколько пропусков подряд дают одну метку', () => {
  assert.equal(pastError('I go', ['I go to the gym']), 'I go <ins>…</ins>');
});

test('старая ошибка: целиком неверный ответ зачёркнут весь, текст экранирован', () => {
  assert.equal(pastError('<b>', ['Hello']), '<del>&lt;b&gt;</del>');
});

/* фразы повторения: другие верные ответы (26.12) */
const { matchPhrase } = await import('../engine/answer.js');
test('фраза базы: точный ответ, другой верный, неверный, пустой', () => {
  const main = 'Could you help me, please?', alt = ['Can you help me, please?', 'Could you please help me?'];
  assert.deepEqual(matchPhrase('could you help me please', main, alt), { ok: true, exact: true, best: main });
  assert.deepEqual(matchPhrase('Can you help me please', main, alt), { ok: true, exact: false, best: alt[0] });
  const bad = matchPhrase('Can you to help me please', main, alt); assert.equal(bad.ok, false); assert.equal(bad.best, alt[0]);
  assert.equal(matchPhrase('', main, alt).ok, false); assert.equal(matchPhrase('  ', main).ok, false);
  assert.equal(matchPhrase('May you help me, please?', main, alt).ok, false);
});
test('у фразы без вариантов сокращение и полная форма равны, другой ответ неверный', () => {
  assert.equal(matchPhrase('I am back', "I'm back.").exact, true); assert.equal(matchPhrase('I back', "I'm back.").ok, false);
});

/* ---------- варианты теста дня ---------- */
const quiz = (a, ...keys) => ({ a, w: Object.fromEntries(keys.map(k => [k, 'почему'])) });
test('тест дня: из шести вариантов показаны верный и три первые ловушки', () => {
  assert.deepEqual(quizOptions(quiz('c', 'a', 'b', 'c', 'd', 'e', 'f')), ['c', 'a', 'b', 'd']);
  assert.deepEqual(quizOptions(quiz('f', 'a', 'b', 'c', 'd', 'e', 'f')), ['f', 'a', 'b', 'c'], 'верный последний в списке — всё равно показан');
});
test('тест дня: старый выбранный ответ остаётся на экране, вариантов по-прежнему четыре', () => {
  assert.deepEqual(quizOptions(quiz('a', 'a', 'b', 'c', 'd', 'e', 'f'), 'f'), ['a', 'b', 'c', 'f']);
  for (const picked of ['a', 'b', undefined, 'нет такого']) assert.deepEqual(quizOptions(quiz('a', 'a', 'b', 'c', 'd', 'e', 'f'), picked), ['a', 'b', 'c', 'd']);
});
test('тест дня: вариантов четыре и меньше — показаны все, без повторов', () => {
  assert.deepEqual(quizOptions(quiz('a', 'a', 'b', 'c', 'd'), 'd'), ['a', 'b', 'c', 'd']);
  assert.deepEqual(quizOptions(quiz('b', 'a', 'b')), ['b', 'a']);
});
