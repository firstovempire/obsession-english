/* Тренажёр слов: чистая логика без DOM и без хранилища, её проверяют тесты tests/vocab.test.js.
   У слова два направления: er (видишь английское, вспоминаешь перевод) и re (видишь русское, пишешь английское).
   Запись направления: {lv, k, due, n, l, last, miss, first}
     lv: 0 учу · 1 на отдыхе 14 дней · 2 на отдыхе 45 дней · 3 выучено (проверка раз в полгода)
     k: «легко» подряд, считается только первый ответ за день
     due: с какого дня (полночь, мс) направление снова к повтору · n: засчитанных ответов · l: промахов всего
     last: время последнего засчитанного ответа · miss: время последнего промаха · first: время первого ответа
     hit: «угадал» подряд после последнего промаха, считаются все ответы · out: 1, пока направление в «не угаданных» */
export const DAY = 864e5;
export const STREAK = 3;                 // столько «легко» подряд (в разные дни) → слово уходит на отдых
export const LEARN_GAP = [0, 1, 2];      // пока учишь: после k-го «легко» подряд слово вернётся через LEARN_GAP[k] дней
export const REST = [14, 45, 180];       // отдых после ступеней 1, 2, 3
export const NEW_DAY = 10;               // новых в день: 6 слов + 2 фразы последнего модуля и до 2 более ранних
export const DIRS = ['er', 're'];
export const MISS_OUT = 2;               // столько «угадал» подряд после промаха → слово уходит из «не угаданных»

export const fresh = due => ({ lv: 0, k: 0, due, n: 0, l: 0 });

/* Оценка ответа. Засчитывается только первый ответ направления за день (dayStart = полночь учебного дня):
   повторные ответы в тот же день (возврат в сессии, «гонять не угаданные») сроки не двигают.
   Возвращает {counted, up}: up = 1, если слово перешло на следующую ступень (ушло на отдых или выучено). */
export function grade(rec, easy, now, dayStart) {
  if (rec.last >= dayStart) return { counted: false, up: 0 };
  rec.n = (rec.n || 0) + 1; rec.last = now; if (!rec.first) rec.first = now;
  if (!easy) { rec.l = (rec.l || 0) + 1; rec.miss = now; rec.lv = 0; rec.k = 0; rec.due = dayStart + DAY; return { counted: true, up: 0 }; }
  if (rec.lv === 0) {
    rec.k = (rec.k || 0) + 1;
    if (rec.k < STREAK) { rec.due = dayStart + LEARN_GAP[rec.k] * DAY; return { counted: true, up: 0 }; }
    rec.lv = 1; rec.k = 0; rec.due = dayStart + REST[0] * DAY; return { counted: true, up: 1 };
  }
  const was = rec.lv; rec.lv = Math.min(rec.lv + 1, 3); rec.due = dayStart + REST[rec.lv - 1] * DAY;
  return { counted: true, up: rec.lv > was ? 1 : 0 };
}

/* «не угаданные»: учитывается каждый ответ, в том числе повторный за день (grade его не засчитывает).
   Промах ставит направление в список, MISS_OUT «угадал» подряд убирают. Расписание повторов не трогает.
   opt = {day, drill}: в день промаха (miss >= day) «угадал» засчитывается только в режиме «гонять» (drill),
   иначе возврат карточки в той же сессии или игра сразу после неё очищали список, и в меню слов он был пуст */
export function track(rec, easy, now, opt) {
  if (!easy) { rec.hit = 0; rec.out = 1; rec.miss = now; return; }
  if (opt && !opt.drill && rec.miss >= opt.day) return;
  rec.hit = (rec.hit || 0) + 1; if (rec.hit >= MISS_OUT) delete rec.out;
}
/* Ответ в слове целиком. both — направление выбрал ученик («Свой набор»): тогда «угадал» помогает выйти из «не угаданных»
   и второму направлению, иначе слово, промах которого в другом направлении, не ушло бы никогда.
   Фраза без «пишу» (entry.p) отвечает за «узнаю» и в прогоне «рус → англ» */
export function trackWord(entry, d, easy, now, opt = {}) {
  const rec = entry[d] || entry.er; track(rec, easy, now, opt);
  if (!easy || !opt.both) return;
  const other = DIRS.map(x => entry[x]).find(r => r && r !== rec);
  if (other && inMissed(other)) track(other, true, now, opt);
}
/* что сайт предлагает после переворота: 1 угадал, 0 не угадал, null — слово не писали, решает ученик */
export const suggest = (typed, ok) => (typed ? (ok ? 1 : 0) : null);
/* промахи сессии для экрана «готово»: ответы [{en, easy}] → слова без повторов в порядке первого промаха */
export const sessionMisses = answers => [...new Set(answers.filter(a => !a.easy).map(a => a.en))];
/* запись без hit заведена до track: в списке, как раньше, если был промах и слово ещё не на отдыхе */
const inMissed = r => r.out === 1 || (r.hit === undefined && r.lv === 0 && r.l > 0);

/* «Пишу по-английски» открывается после первого «легко» в «узнаю»: сначала узнать слово, потом вспомнить самому.
   У фразы (entry.p) «пишу» нет: целую фразу буква в букву проверять бессмысленно */
export function unlockRe(entry, dayStart) { if (!entry.p && !entry.re && entry.er && entry.er.k + entry.er.lv > 0) { entry.re = fresh(dayStart + DAY); return true; } return false; }

/* сверка написанного: регистр, пробелы, знаки и служебное начало (a, an, the, to) не важны, буквы важны */
const clean = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' -]+/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(a|an|the|to) /, '');
export function check(input, word) { const v = clean(input); return !!v && [word.en, ...(word.alt || [])].some(x => clean(x) === v); }

/* очереди. V = {en: {er, re, t}}, words = Map(en → слово). Элемент очереди: {en, d} */
const recs = (V, f) => { const out = []; for (const en in V) for (const d of DIRS) { const r = V[en][d]; if (r && f(r, en)) out.push({ en, d, r }); } return out; };
export const isNew = r => !r.n;
/* слова последнего открытого модуля: Set(en). words = [{en, day, own?}], open(day) — модуль дня уже открыт.
   Свои слова (own) последний модуль не определяют и в набор не входят */
export function latestWords(words, open) {
  const ws = words.filter(w => !w.own && w.day && open(w.day)), last = ws.reduce((a, w) => (w.day > a ? w.day : a), '');
  return new Set(ws.filter(w => w.day === last).map(w => w.en));
}
/* на сегодня: все, у кого подошёл срок, и новые (слово ещё ни разу не показано).
   latest = Set слов последнего модуля: они идут первыми и все, более ранние новые — пока новых за день меньше NEW_DAY.
   «Пишу» без ответов — вторая ступень знакомого слова, а не новое: стоит в очереди по сроку вместе со старыми */
export function todayQueue(V, dayStart, latest = new Set()) {
  const due = recs(V, (r, en) => r.due <= dayStart && !(isNew(r) && V[en].er === r) && !(r.last >= dayStart)).sort((a, b) => a.r.due - b.r.due);
  const introduced = recs(V, (r, en) => r.first >= dayStart && V[en].er === r).length;
  const fresh = recs(V, (r, en) => isNew(r) && V[en].er === r && r.due <= dayStart).sort((a, b) => (V[a.en].t || 0) - (V[b.en].t || 0));
  const must = fresh.filter(x => latest.has(x.en)), rest = fresh.filter(x => !latest.has(x.en));
  return [...due, ...must, ...rest.slice(0, Math.max(0, NEW_DAY - introduced - must.length))].map(({ en, d }) => ({ en, d }));
}
/* Дневная норма слов (жалоба 19.12: к повтору приходило ~100 карточек при плане 10 минут).
   Размер нормы — по минутам блока «Слова» в плане дня (жалоба 27.12: «5 минут» и 40 карточек): normSize.
   Норма — смесь старых, новых и не угаданных по шаблону, «ещё» добавляет MORE той же смеси.
   Одно направление слова в день: из двух берётся то, что ждёт дольше (при равенстве «пишу»),
   второе остаётся к повтору и обычно выигрывает завтра. Слово, отвеченное сегодня в одном направлении, сегодня не приходит. */
export const NORM = 15, MORE = 10, PER_MIN = 3; // NORM — когда слов в плане дня нет; PER_MIN — карточек на минуту плана
export const normSize = min => (min > 0 ? Math.round(min * PER_MIN) : NORM);
export const NORM_PATTERN = ['old', 'new', 'miss', 'old'];
const NORM_FILL = ['old', 'miss', 'new'];
/* сколько карточек нормы уже отвечено сегодня (засчитанный ответ = last в этот учебный день) */
export const doneToday = (V, dayStart) => recs(V, r => r.last >= dayStart).length;
/* keep(en) — слово ещё есть в каталоге (удалённые из контента не считаются).
   latest — слова последнего модуля: ещё не показанные приходят все, даже если модуль открыт после выполненной нормы */
export function normQueue(V, dayStart, size = NORM, keep = () => true, latest = new Set()) {
  const touched = new Set(recs(V, r => r.last >= dayStart).map(x => x.en));
  const best = new Map();
  for (const x of todayQueue(V, dayStart, latest)) {
    if (touched.has(x.en) || !keep(x.en)) continue;
    const was = best.get(x.en), r = V[x.en][x.d];
    if (!was || r.due < V[x.en][was.d].due || (r.due === V[x.en][was.d].due && x.d === 're')) best.set(x.en, x);
  }
  const groups = { old: [], new: [], miss: [] }; // порядок внутри групп — из todayQueue: давние раньше, новые по добавлению
  for (const x of best.values()) { const r = V[x.en][x.d]; groups[isNew(r) && x.d === 'er' ? 'new' : inMissed(r) ? 'miss' : 'old'].push(x); }
  const out = groups.new.filter(x => latest.has(x.en)); groups.new = groups.new.filter(x => !latest.has(x.en));
  const left = size - doneToday(V, dayStart); // может быть меньше out.length: слова последнего модуля приходят сверх остатка
  const quota = { old: 0, new: 0, miss: 0 };
  for (let i = 0; i < left; i++) quota[NORM_PATTERN[i % NORM_PATTERN.length]]++;
  for (const g of NORM_FILL) out.push(...groups[g].splice(0, Math.min(quota[g], left - out.length)));
  for (const g of NORM_FILL) out.push(...groups[g].splice(0, left - out.length));
  return out;
}
/* не угаданные: промахнулся и после этого ещё не угадал MISS_OUT раз подряд */
export const missedList = V => recs(V, inMissed).sort((a, b) => b.r.miss - a.r.miss).map(({ en, d }) => ({ en, d }));
/* трудные: 3 промаха и больше за всё время */
export const hardList = V => recs(V, r => r.l >= 3).sort((a, b) => b.r.l - a.r.l).map(({ en, d }) => ({ en, d }));
/* статус слова целиком: знаю = вспоминаю сам (re) и это уже держится (ступень ≥ 1). У фразы (entry.p) «пишу» нет, хватает «узнаю» */
export function status(e) {
  if (!e || !e.er || isNew(e.er)) return 'new';
  const lv = e.p ? e.er.lv : Math.min(e.er.lv, e.re ? e.re.lv : 0);
  return lv >= 3 ? 'learned' : lv >= 1 ? 'rest' : 'learning';
}
export const isKnown = e => !!(e && e.re && e.re.lv >= 1);

/* направление прогона: mix — как пришло; er или re — каждое слово один раз в этом направлении */
export const VDIRS = ['mix', 'er', 're'];
export function withDir(items, dir) {
  if (dir !== 'er' && dir !== 're') return items;
  const seen = new Set(); return items.filter(x => !seen.has(x.en) && seen.add(x.en)).map(x => ({ en: x.en, d: dir }));
}

/* сессия: ответил «легко» нужное число раз подряд → карточка уходит из сессии, иначе возвращается в случайное место
   очереди, но не раньше чем через GAP карточек (иначе одни и те же слова крутятся блоком).
   need = 1 для дневной нормы, 2 для «гонять». rnd — генератор [0, 1), в тестах подменяется */
export const GAP = 2;
export function session(items, need, rnd = Math.random) {
  const q = items.map(x => ({ ...x, s: 0 })); let answers = 0;
  return {
    next: () => q[0] || null,
    left: () => q.length,
    answers: () => answers,
    answer(easy) { const c = q.shift(); if (!c) return; answers++;
      if (easy) c.s++; else c.s = 0;
      if (c.s >= need) return;
      const lo = Math.min(GAP, q.length); q.splice(lo + Math.floor(rnd() * (q.length - lo + 1)), 0, c); },
  };
}

/* свайп карточки. dx = сдвиг пальца по горизонтали, px.
   Меньше tap = касание (перевернуть). Оценка свайпом только у перевёрнутой карточки и дальше порога go:
   вправо 'ok' (угадал), влево 'no' (не угадал). null = вернуть карточку на место. */
export const SWIPE = { tap: 6, go: 90 };
export function swipe(dx, flipped) {
  const a = Math.abs(dx);
  if (a < SWIPE.tap) return 'tap';
  if (!flipped || a <= SWIPE.go) return null;
  return dx > 0 ? 'ok' : 'no';
}
export const tilt = dx => dx / 22;                                    // наклон карточки, градусы
export const glow = dx => Math.min(1, Math.abs(dx) / SWIPE.go);       // насколько проступает ✓ или ✗

/* ---------- коллекции ---------- */
/* темы слов. Поле tag у слова модуля обязательно и берётся только из этого списка (build.js проверяет) */
export const TAGS = ['люди', 'чувства', 'мысль', 'действия', 'время', 'место', 'дом и город', 'книги и кино', 'работа и деньги', 'связки'];
/* части речи. Поле pos у слова модуля обязательно: код или два кода через «/» в порядке значений ru ('v/n' = влиять; влияние) */
export const POS = { n: 'существительное', v: 'глагол', adj: 'прилагательное', adv: 'наречие', prep: 'предлог', conj: 'союз',
  pron: 'местоимение', num: 'числительное', pv: 'фразовый глагол', phr: 'выражение' };
const isPos = x => Object.prototype.hasOwnProperty.call(POS, x);
export function posOk(p) { if (typeof p !== 'string' || !p) return false; const a = p.split('/'); return a.every(isPos) && new Set(a).size === a.length; }
/* метка на карточке: фраза дня → «фраза», слово → части речи через «·», без pos (свои слова) → '' */
export const posLabel = w => w.ph ? 'фраза' : posOk(w.pos) ? w.pos.split('/').map(x => POS[x]).join(' · ') : '';
/* дата 'ГГГГ-ММ-ДД' → понедельник её недели и месяц 'ГГГГ-ММ'. Считаем в UTC, чтобы пояс не сдвигал день */
export function weekOf(d) { const t = new Date(d + 'T00:00:00Z'), wd = (t.getUTCDay() + 6) % 7; return new Date(t - wd * DAY).toISOString().slice(0, 10); }
export const monthOf = d => d.slice(0, 7);
/* words: [{en, day, tag}] → {day, week, month, tag}: Map(ключ → [en]), свежие ключи первыми */
export function collections(words) {
  const C = { day: new Map(), week: new Map(), month: new Map(), tag: new Map() };
  const put = (m, k, en) => { if (!k) return; if (!m.has(k)) m.set(k, []); m.get(k).push(en); };
  for (const w of words) { if (w.day) { put(C.day, w.day, w.en); put(C.week, weekOf(w.day), w.en); put(C.month, monthOf(w.day), w.en); } put(C.tag, w.tag, w.en); }
  for (const k of ['day', 'week', 'month']) C[k] = new Map([...C[k]].sort((a, b) => (a[0] < b[0] ? 1 : -1)));
  C.tag = new Map([...C.tag].sort((a, b) => TAGS.indexOf(a[0]) - TAGS.indexOf(b[0])));
  return C;
}
/* повтор месяца: первые 7 дней месяца напоминаем повторить прошлый месяц, если в нём есть слова и повтор не сделан.
   done = {'ГГГГ-ММ': {t, ok, n}}. Возвращает месяц 'ГГГГ-ММ' или null */
export const MONTH_WINDOW = 7;
export function monthReviewDue(todayIso, done, months) {
  if (+todayIso.slice(8, 10) > MONTH_WINDOW) return null;
  const [y, m] = todayIso.split('-').map(Number), prev = m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`;
  return months.has(prev) && !(done || {})[prev] ? prev : null;
}

/* повтор слова в разных модулях: build.js отказывается собирать каталог */
export function dupes(list) { const seen = new Map(), out = []; list.forEach(w => { const k = clean(w.en); if (seen.has(k)) out.push(`${w.en} (уже есть: ${seen.get(k)})`); else seen.set(k, w.day || w.src || '?'); }); return out; }

/* случайная подборка: n разных элементов из list (Фишер — Йейтс). rnd — генератор [0, 1), в тестах подменяется */
export function pickRandom(list, n, rnd = Math.random) {
  const a = list.slice(), k = Math.max(0, Math.min(Math.floor(n) || 0, a.length));
  for (let i = 0; i < k; i++) { const j = i + Math.floor(rnd() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, k);
}
export const shuffle = (list, rnd = Math.random) => pickRandom(list, list.length, rnd);
