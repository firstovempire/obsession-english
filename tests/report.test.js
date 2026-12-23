import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseReport, misses, rowLine, insertDaily, section, enWords } from '../tools/report-core.js';

const REPORT = `=== Модуль дня 2026-12-11 · Тема ===
Минут всего: 91 (из плана)

--- Разминка ---
С первой попытки: 1 из 3 · проверок всего: 5
1. Кошка спит.
   первый ответ: Cat is sleeping
   финальный: The cat is sleeping  [исправил, проверок 2]
2. Утром я не пью кофе.
   первый ответ: I don't drink coffee in the morning  [совпало сразу]

--- Перевод ---
С первой попытки: 2 из 8 · проверок всего: 16
1. Мой телефон на полке.
   первый ответ: My phone in the shelfs

--- Тест дня ---
С первой попытки: 13 из 15

--- Тесты ---
Тема A: лучший 86%
Тема B: лучший 100%
Тема C: лучший 100%

--- Письмо (ответ Mr. X) ---
Hi X, I don't know (поверхности) it's my choice.

--- Говорение (диктовка) ---
On my shelf there are books.

--- Видео ---
Понимание: 80% → 99%
Ухо 7 / слово 14

Время за день: 112 мин из 100 (день закрыт)`;

test('parseReport: строка дня из полного отчёта', () => {
  assert.deepEqual(parseReport(REPORT), {
    date: '2026-12-11', tr: [2, 8], wu: [1, 3], typos: null, tests: 95,
    letter: 8, speak: 6, min: 112, ear: 7, word: 14,
  });
});

test('parseReport: минуты, вписанные руками, главнее плана; без числа берётся план', () => {
  const min = head => parseReport(REPORT.replace('Минут всего: 91 (из плана)', head)).min;
  assert.equal(min('Минут всего: 91'), 91);
  assert.equal(min('Минут всего: 0'), 0);
  assert.equal(min('Минут всего: 91 (из плана)'), 112);
  assert.equal(min('Минут всего: ?'), 112);
});

test('misses: «не делал» не промах', () => {
  const t = `--- Перевод ---
1. Кошка спит.
   первый ответ: —  [не делал]
2. Я дома.
   первый ответ: I home  [не совпало]`;
  assert.deepEqual(misses(t), [{ part: 'Перевод', ru: 'Я дома.', first: 'I home  [не совпало]' }]);
});

test('parseReport: тест дня не путается с переводом, минуты из «Минут всего» без строки дня', () => {
  const r = parseReport(REPORT.replace('Время за день: 112 мин из 100 (день закрыт)', '').replace(/--- Перевод ---[\s\S]*?--- Тест дня/, '--- Тест дня'));
  assert.equal(r.tr, null, 'без секции перевода нет tr, хотя в тесте дня есть «С первой попытки»');
  assert.equal(r.min, 91);
});

test('parseReport: пустые секции дают null, видео без цифр не добавляет ear', () => {
  const r = parseReport('=== Модуль дня 2026-12-02 · X ===\n--- Видео ---\nЧто: —');
  assert.deepEqual(r, { date: '2026-12-02', tr: null, wu: null, typos: null, tests: null, letter: null, speak: null, min: null });
});

test('parseReport: без заголовка — ошибка', () => {
  assert.throws(() => parseReport('просто текст'), /Модуль дня/);
});

test('enWords и section: русские вставки не считаются, секция до следующей', () => {
  assert.equal(enWords("I don't (поверхности) know"), 3);
  assert.equal(section(REPORT, 'Говорение').trim(), 'On my shelf there are books.');
  assert.equal(section(REPORT, 'Нет такой'), null);
});

test('misses: только промахи, с частью отчёта и русским предложением', () => {
  assert.deepEqual(misses(REPORT), [
    { part: 'Разминка', ru: 'Кошка спит.', first: 'Cat is sleeping' },
    { part: 'Перевод', ru: 'Мой телефон на полке.', first: 'My phone in the shelfs' },
  ]);
});

const SRC = `export const DAILY = [
{date:'2026-12-10', tr:[3,8], wu:[1,3], typos:5, tests:null, letter:123, speak:63, min:64}
];

export const SNAPSHOTS = [
];`;

test('insertDaily: строка встаёт в конец DAILY в формате файла', () => {
  const row = { date: '2026-12-11', tr: [2, 8], wu: null, typos: null, tests: 95, letter: 8, speak: 6, min: 112 };
  const out = insertDaily(SRC, row);
  assert.ok(out.includes("min:64},\n{date:'2026-12-11', tr:[2,8], wu:null, typos:null, tests:95, letter:8, speak:6, min:112}\n];\n\nexport const SNAPSHOTS"));
  assert.equal(rowLine(row), "{date:'2026-12-11', tr:[2,8], wu:null, typos:null, tests:95, letter:8, speak:6, min:112}");
});

test('insertDaily: повтор даты и файл без DAILY — ошибки', () => {
  assert.throws(() => insertDaily(SRC, { date: '2026-12-10', tr: null }), /уже есть/);
  assert.throws(() => insertDaily('const X = 1;', { date: '2026-12-11', tr: null }), /нет массива DAILY/);
});

test('parseReport: среднее тестов округляется до ближайшего', () => {
  const r = parseReport('=== Модуль дня 2026-12-11 · X ===\n--- Тесты ---\nA: лучший 87%\nB: лучший 100%\nC: лучший 100%');
  assert.equal(r.tests, 96);
});
