/* Цель недели «дней с полным планом»: чистый расчёт, проверяет tests/goals.test.js.
   days — даты недели; from — с какого дня считать (it.from в GOALS); isFull / isClosed — состояние дня.
   Успеть ещё можно в сегодняшний и будущие дни, пока они не закрыты неполными. */
export function fullGoal(days, { from = '', target }, todayK, isFull, isClosed) {
  const ds = days.filter(k => k >= from), n = ds.filter(isFull).length;
  const left = ds.filter(k => k >= todayK && !isFull(k) && !isClosed(k)).length, can = n + left;
  return { n, left, can, total: ds.length, ok: n >= target, bad: can < target };
}
