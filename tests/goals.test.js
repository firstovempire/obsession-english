// Тесты цели «полный план» (engine/goals-core.js). Запуск: npm test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fullGoal } from '../engine/goals-core.js';

const WEEK = ['21', '22', '23', '24', '25', '26', '27'].map(d => '2026-12-' + d);
const run = (today, full = [], closed = [], it = { from: '2026-12-22', target: 4 }) =>
  fullGoal(WEEK, it, '2026-12-' + today, k => full.includes(k.slice(8)), k => closed.includes(k.slice(8)));

test('fullGoal: дни до from не считаются, без from считается вся неделя', () => {
  assert.equal(run('23', ['21', '22']).n, 1);
  assert.equal(run('23').total, 6);
  assert.deepEqual([run('23', ['21', '22'], [], { target: 4 }).n, run('23', [], [], { target: 4 }).total], [2, 7]);
});

test('fullGoal: сегодняшний незакрытый день ещё можно успеть', () => {
  const g = run('24');
  assert.deepEqual([g.left, g.can, g.bad], [4, 4, false]);
  assert.equal(run('24', [], ['24']).bad, true, 'закрыт неполным: максимум 3');
});

test('fullGoal: день, сделанный раньше календаря, засчитан один раз', () => {
  const g = run('23', ['23', '24'], ['23', '24']);
  assert.deepEqual([g.n, g.left, g.can], [2, 3, 5]);
  assert.equal(run('23', ['23']).can, 5, 'полный, но не закрытый день не считается дважды');
});

test('fullGoal: цель взята и после недели не становится «не успеть»', () => {
  const g = run('27', ['22', '23', '24', '25'], WEEK.map(k => k.slice(8)));
  assert.deepEqual([g.ok, g.bad, g.left], [true, false, 0]);
});
