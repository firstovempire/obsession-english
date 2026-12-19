/* Чистая логика нормы повторения фраз (без DOM и localStorage), чтобы её можно было проверить тестами.
   Запись карточки: {b: ступень, due, n: показов, l: забываний, p: «частично», off}. */

export const DAY = 864e5;
/* трудная = за всё время «не вспомнил» + «частично» не меньше HARD_MIN */
export const HARD_MIN = 2;
/* Норма 12 = 4 новые + 5 старых + 3 трудные (жалоба 19.12: норму каждый день занимали одни и те же старые фразы,
   новые выходили только по кнопке «ещё»). Слоты перемешаны, чтобы и неполная порция («ещё 6») держала смесь. */
export const PATTERN = ['old', 'new', 'hard', 'old', 'new', 'old', 'hard', 'new', 'old', 'hard', 'new', 'old'];
const FILL = ['old', 'hard', 'new']; // кем добирать пустые слоты, если в группе не хватило фраз

export const kindOf = r => (!r.n ? 'new' : (r.l || 0) + (r.p || 0) >= HARD_MIN ? 'hard' : 'old');

/* выбрать size фраз из ключей keys на день t; skip = уже отвеченные сегодня */
export function pickNorm(srs, keys, t, size, skip = new Set()) {
  if (size <= 0) return [];
  const due = keys.filter(k => srs[k] && !srs[k].off && srs[k].due <= t && !skip.has(k))
    .sort((a, b) => srs[a].due - srs[b].due || (a < b ? -1 : a > b ? 1 : 0));
  const groups = { new: [], old: [], hard: [] };
  due.forEach(k => groups[kindOf(srs[k])].push(k));
  const quota = { new: 0, old: 0, hard: 0 };
  for (let i = 0; i < size; i++) quota[PATTERN[i % PATTERN.length]]++;
  const out = [];
  for (const g of FILL) out.push(...groups[g].splice(0, quota[g]));
  for (const g of FILL) out.push(...groups[g].splice(0, size - out.length));
  return out;
}

/* Разовая разгрузка завала: просроченные уже виденные фразы раскидать по days дням, начиная с t.
   Порядок сохраняется: самые давние и трудные идут раньше. Новые не трогаем: их и так берёт смесь. */
export function spreadBacklog(srs, keys, t, days = 7) {
  const seen = keys.filter(k => srs[k] && !srs[k].off && srs[k].n && srs[k].due <= t);
  const rank = k => (kindOf(srs[k]) === 'hard' ? 0 : 1);
  seen.sort((a, b) => rank(a) - rank(b) || srs[a].due - srs[b].due || (a < b ? -1 : a > b ? 1 : 0));
  const per = Math.ceil(seen.length / days);
  seen.forEach((k, i) => { srs[k].due = t + Math.floor(i / per) * DAY; });
  return seen.length;
}
