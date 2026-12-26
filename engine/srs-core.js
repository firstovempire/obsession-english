/* Чистая логика нормы повторения фраз (без DOM и localStorage), чтобы её можно было проверить тестами.
   Запись карточки: {b: ступень, due, n: показов, l: забываний, p: «частично», off,
     miss: время последнего промаха · out: 1, пока фраза в «не угаданных» · hit: верных подряд после промаха
     hm: промахов в счёт «самых трудных» (после ухода оттуда с нуля) · hd: верных дней подряд · hat: когда засчитан последний верный день}.
   Промах = «не вспомнил» или «частично». В l, p и hm идёт один промах за учебный день, иначе возвраты в сессии раздували бы счёт. */

export const DAY = 864e5;
export const STEPS = [1, 3, 7, 16, 35, 90];
/* промахов в счёт «самых трудных». У старых записей hm нет: берём все промахи за всё время */
export const missCount = r => r.hm ?? (r.l || 0) + (r.p || 0);
/* трудная для нормы = промахов не меньше HARD_MIN */
export const HARD_MIN = 2;
/* Норма 12 = 4 новые + 5 старых + 3 трудные (жалоба 19.12: норму каждый день занимали одни и те же старые фразы,
   новые выходили только по кнопке «ещё»). Слоты перемешаны, чтобы и неполная порция («ещё 6») держала смесь. */
export const PATTERN = ['old', 'new', 'hard', 'old', 'new', 'old', 'hard', 'new', 'old', 'hard', 'new', 'old'];
const FILL = ['old', 'hard', 'new']; // кем добирать пустые слоты, если в группе не хватило фраз

export const kindOf = r => (!r.n ? 'new' : missCount(r) >= HARD_MIN ? 'hard' : 'old');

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

/* ---------- не угаданные и самые трудные ---------- */
export const MISS_OUT = 2;             // столько верных подряд → уходит из «не угаданных»
export const HARD_IN = 3, HARD_OUT = 3; // столько промахов → «самые трудные»; столько верных дней подряд → уходит
/* Старый прогресс: поля hit и out появились 26.12.2026. Пока фразу не ответили заново, её место в «не угаданных» считаем
   по журналу ответов. Сами записи не меняем: иначе открытая страница на втором устройстве перебила бы облако. */
export function fromLog(log) {
  const m = new Map();
  for (const k of Object.keys(log || {}).sort((a, b) => a - b)) {
    const { e, g } = log[k], x = m.get(e) || { hit: 0, out: 0, miss: 0 };
    if (g <= 1) { x.out = 1; x.hit = 0; x.miss = +k; } else if (x.out && ++x.hit >= MISS_OUT) x.out = 0;
    m.set(e, x);
  }
  return m;
}
export const inMissed = (r, old) => r.hit === undefined ? !!(old && old.out) : r.out === 1;
export const hitsOf = (r, old) => r.hit === undefined ? (old ? old.hit : 0) : r.hit;
export const inHard = r => !!r.n && missCount(r) >= HARD_IN;
const total = r => (r.l || 0) + (r.p || 0);
const live = (srs, keys) => keys.filter(k => srs[k] && !srs[k].off);
/* свежие промахи первыми */
export function missedKeys(srs, keys, old = new Map()) {
  const at = k => srs[k].miss || (old.get(k) || {}).miss || 0;
  return live(srs, keys).filter(k => inMissed(srs[k], old.get(k))).sort((a, b) => at(b) - at(a));
}
/* чаще не угадываешь → выше */
export const hardKeys = (srs, keys) => live(srs, keys).filter(k => inHard(srs[k]))
  .sort((a, b) => missCount(srs[b]) - missCount(srs[a]) || total(srs[b]) - total(srs[a]) || (a < b ? -1 : 1));

/* Ответ: меняет запись r. g: 0 не вспомнил · 1 частично · 2 с трудом · 3 легко.
   o = {now, start: начало учебного дня, t: полночь сегодня, first: первый ответ на фразу за учебный день, old: запись из fromLog}.
   Срок повтора двигает только первый ответ дня: угадать сразу после подсказки ещё не значит помнить. */
export function answer(r, g, { now, start, t, first, old }) {
  if (r.hit === undefined) { r.hit = old ? old.hit : 0; if (old && old.out) r.out = 1; if (old && old.miss) r.miss = old.miss; }
  if (r.hm === undefined) r.hm = total(r);
  r.n = (r.n || 0) + 1;
  const missedToday = r.miss >= start;
  if (g <= 1) {
    if (!missedToday) { if (g === 0) r.l = (r.l || 0) + 1; else r.p = (r.p || 0) + 1; r.hm++; }
    if (g === 0) r.b = 0; else if (first) r.b = Math.max(0, r.b - 1);
    r.due = t + g * DAY; r.out = 1; r.hit = 0; r.hd = 0; r.miss = now; delete r.hat;
    return;
  }
  if (r.out) { r.hit++; if (r.hit >= MISS_OUT) delete r.out; }
  if (inHard(r) && !missedToday && !(r.hat >= start)) {
    r.hd = (r.hd || 0) + 1; r.hat = now;
    if (r.hd >= HARD_OUT) { r.hm = 0; r.hd = 0; delete r.hat; }
  }
  if (r.due > t) return; // срок ещё не подошёл («гонять» заранее): расписание не трогаем
  if (!first) { r.due = t + DAY; return; }
  if (g === 3) r.b = Math.min(r.b + 1, STEPS.length - 1);
  r.due = t + STEPS[r.b] * DAY;
}

/* Куда вернуть фразу после ответа. stay — фраза ещё нужна (промах или не добрал верных). true = вернули.
   «Не вспомнил» встаёт через 4 фразы, остальное в конец. Очередь пустеет, только когда вернуть больше нечего. */
export function requeue(queue, card, g, stay = false) {
  if (g > 1 && !stay) return false;
  if (g === 0) queue.splice(Math.min(4, queue.length), 0, card); else queue.push(card);
  return true;
}

/* Учебный день по журналу: all — все отвеченные, norm — отвеченные в норме (ответы «гонять», d: 1, норму не съедают),
   pending — из нормы, но последний ответ за день — промах: их надо вернуть, если повторение закрыли раньше */
export function dayState(log, start) {
  const all = new Set(), norm = new Set(), last = new Map();
  for (const k of Object.keys(log || {}).filter(k => +k >= start).sort((a, b) => a - b)) {
    const x = log[k]; all.add(x.e); if (!x.d) norm.add(x.e); last.set(x.e, x.g);
  }
  return { all, norm, pending: [...norm].filter(e => last.get(e) <= 1) };
}

/* сколько фраз базы уже показано хотя бы раз; убранные учеником считаем показанными */
export const shownCount = (srs, keys) => keys.filter(k => srs[k] && (srs[k].n || srs[k].off)).length;
