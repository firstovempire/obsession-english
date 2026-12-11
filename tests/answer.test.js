// Тесты сравнения перевода с образцами (engine/answer.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { norm, compare } from '../engine/answer.js';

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
