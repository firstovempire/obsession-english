// Тесты подписей конструкций во фразах повторения (engine/constr.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { constrOf, CONSTR } from '../engine/constr.js';

const names = en => constrOf(en).map(k => k.name).join(' + ');
const by = en => CONSTR.find(c => c.re.test(' ' + en + ' ')).name;

test('constrOf: -ed после be / get — состояние, а не прошедшее', () => {
  const state = names('I get distracted easily.');
  assert.match(state, /состояние/);
  assert.equal(constrOf('I get distracted easily.').length, 1, 'прошедшее рядом не показывается');
  assert.equal(names('I’m burned out.'), state);
  assert.match(names('I worked at home.'), /Прошедшее/);
  assert.match(names('I got it and worked.'), /Прошедшее/);
  assert.equal(names("I'm interested in philosophy."), names("I'm at work right now."), 'interested остаётся to be');
});

test('constrOf: According to не считается формой -ing', () => {
  assert.equal(names('According to my plan, I study for an hour a day.'), '');
  assert.notEqual(names('Learning gives me pleasure.'), '');
});

test('constrOf: there is пройдена и узнаётся в вопросе', () => {
  for (const en of ["There's no rush.", 'Is there a film?', "There aren't any."]) {
    const [k] = constrOf(en);
    assert.equal(k.name, by('there is')); assert.equal(k.taught, true);
  }
});

test('constrOf: у темы с готовым файлом грамматики конструкция отмечена пройденной', () => {
  const cat = JSON.parse(readFileSync(new URL('../content/catalog.json', import.meta.url)));
  const phrase = { 'there-is': 'There is a cat.', can: 'I can swim.', 'past-simple': 'I worked.', 'to-be': "I'm sure.", demonstratives: 'This one.', 'present-simple': "I don't know." };
  for (const t of cat.grammar.filter(t => t.ready && phrase[t.id])) assert.equal(constrOf(phrase[t.id])[0].taught, true, t.id);
});
