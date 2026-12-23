// Читаемость: контраст пар «текст на фоне» из engine/style.css не ниже 4.5 (WCAG AA). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../engine/style.css', import.meta.url), 'utf8');
const vars = Object.fromEntries([...css.match(/:root\{([\s\S]*?)\}/)[1].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]]));
const lum = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

test('contrast: крайние значения', () => {
  assert.equal(Math.round(contrast('#000000', '#ffffff')), 21);
  assert.equal(contrast('#123456', '#123456'), 1);
});

const PAIRS = [
  ...['ink', 'mute', 'atext', 'ok', 'bad'].flatMap(t => ['bg', 'card', 'soft'].map(b => [t, b])),
  ...['art', 'the', 'zero', 'at', 'for'].flatMap(t => ['bg', 'card', 'soft'].map(b => [t, b])), // метки в теории и эпохи званий
  ['ok', 'okbg'], ['bad', 'badbg'], ['ink', 'okbg'], ['ink', 'badbg'], ['mute', 'okbg'], ['mute', 'badbg'], ['accink', 'acc'], ['ink', 'hot'], ['ink', 'line'],
];
test('палитра: текст читается на каждом фоне', () => {
  const low = PAIRS.map(([t, b]) => { assert.ok(vars[t] && vars[b], `нет переменной ${t} или ${b}`); return [`${t} на ${b}`, contrast(vars[t], vars[b])]; }).filter(x => x[1] < 4.5);
  assert.deepEqual(low, []);
});

test('каждая переменная цвета, которую используют стили, объявлена', () => {
  const local = new Set([...css.matchAll(/--([\w-]+):/g)].map(m => m[1])), fromJs = ['c', 's'];
  const missing = [...new Set([...css.matchAll(/var\(--([\w-]+)\)/g)].map(m => m[1]))].filter(v => !local.has(v) && !fromJs.includes(v));
  assert.deepEqual(missing, []);
});
