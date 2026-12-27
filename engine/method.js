/* Методика: система (план до B2), план недели, виджет «сегодня», подсказки (окно), самоанализ недели. */
import { S, save, route, show, crumbs, esc, iso, dayName, copyText, rerender, setGuideOpener, wireCommon, redirect } from './core.js';
import { WEEK, MIN_DAY } from '../content/method/week.js';
import { GUIDES, RETRO_Q } from '../content/method/guides.js';
import PLAN from '../content/method/plan.js';
import BOOKS, { RULES, WHERE } from '../content/method/books.js';
import { latest, isDone, dayState } from './days.js';
import { CAT } from './core.js';
import { FIXES } from '../me/progress.js';

/* правки состояния по просьбе ученика (me/progress.js → FIXES): закрыть день задним числом, отметить книгу.
   Каждая правка применяется один раз: метка fx в дне плана / в книге, синхронизируется вместе с ними. */
function applyFixes() {
  let ch = false;
  (FIXES || []).forEach(f => {
    if (f.plan) { const st = S.plan[f.plan] || (S.plan[f.plan] = { done: {}, min: false });
      if (st.fx !== f.id) { st.fx = f.id; if (f.mins) { const m = st.mins || (st.mins = {}); for (const i in f.mins) if (!m[i]) m[i] = f.mins[i]; }
        if (f.done) f.done.forEach(i => st.done[i] = true); if (f.close && !st.closed) st.closed = Date.now(); ch = true; } }
    if (f.books) { const B = S.books || (S.books = {});
      for (const id in f.books) { const b = B[id]; if (!b || (b.fx !== f.id && b.s !== f.books[id])) { B[id] = { s: f.books[id], at: f.date || iso(new Date()), fx: f.id }; ch = true; } } }
  });
  if (ch) save();
}

const WD = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const monday = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
/* ссылка блока плана для дня k: ведёт ровно туда, где это делается.
   Тренажёр → сразу тренажёр темы модуля; блок с заданием в модуле (то же название) → это задание;
   '#/day/let' → раздел модуля (next = первый несделанный); '#/exam' → экзамен темы. */
const fixHref = (h, k, t) => {
  const d = CAT.days.find(x => x.id === k), mod = d || latest(), topics = (mod ? mod.related : []).map(r => r.split('/')[0]);
  if (h === '#/drill') { const id = topics.find(x => CAT.grammar.some(g => g.id === x && g.ready)); return id ? '#/g/' + id + '/drill' : '#/grammar'; }
  const ti = d && d.tasks ? d.tasks.indexOf(t) : -1;
  if (ti >= 0) return '#/day/' + d.id + '/tk' + ti;
  if (h && h.startsWith('#/day')) return mod ? '#/day/' + mod.id + h.slice(5) : '#/days';
  if (h === '#/exam') { const r = d && d.related.find(x => x.endsWith('/exam')); return r ? '#/g/' + r.replace('/exam', '') + '/exam' : '#/grammar'; }
  if (!h) return d && d.hasTasks ? '#/day/' + d.id + '/tk' : '';
  return h;
};
const pstate = k => S.plan[k] || (S.plan[k] = { done: {}, min: false });
/* день недели по расписанию; модуль дня может заменить план своим (plan: {theme, note, blocks}), например короткий день */
const weekOf = d => { const w = WEEK[d.getDay()] || { name: "", theme: "", note: "", blocks: [] }, m = CAT.days.find(x => x.id === iso(d)); return m && m.plan ? Object.assign({}, w, m.plan) : w; };
const blocksFor = (d, st) => st.min ? MIN_DAY : weekOf(d).blocks;
/* полный план: обычный (не минимальный) день, отмечены все блоки */
export const fullDay = k => { const st = S.plan[k]; if (!st || st.min) return false; const d = new Date(k + 'T12:00'), b = blocksFor(d, st); return b.length > 0 && b.every((_, i) => st.done[i]); };
const ratio = d => { const st = S.plan[iso(d)]; if (!st) return 0; const b = blocksFor(d, st); return b.length ? b.filter((_, i) => st.done[i]).length / b.length : 0; };
const startDate = () => CAT.days.length ? CAT.days[0].date : '9999';
const H = (...p) => crumbs(['#/', 'Главная'], ['#/method', 'Методика'], ...p);

/* ---------- виджет «сегодня» ----------
   S.plan[дата] = { done:{i:true}, min:false, mins:{i:минут, x:сверх плана}, closed:ms }
   Минуты пишешь сам по факту; «Закончить день» фиксирует день, итог идёт в график на странице прогресса. */
const num = v => Math.max(0, Math.min(900, parseInt(v) || 0));
export const factMin = k => { const st = S.plan[k]; return st && st.mins ? Object.values(st.mins).reduce((a, v) => a + num(v), 0) : 0; };
export const planMin = d => { const st = S.plan[iso(d)] || { min: false }; return blocksFor(d, st).reduce((a, b) => a + b.min, 0); };
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} ч${m % 60 ? ' ' + m % 60 + ' мин' : ''}` : m + ' мин';
/* выбранный день в полоске недели: null = сегодня */
let sel = null;
/* учебный день может обогнать календарь (сдвинутый режим сна): день впереди, на который уже есть модуль, открыт для отметок.
   Если календарное «сегодня» закрыто, а модуль на следующий день есть, по умолчанию показываем его. */
const hasModule = k => CAT.days.some(d => d.id === k);
/* И наоборот: календарь уже перевалил за полночь, а вчерашний день с модулем не закрыт и модуля на сегодня ещё нет: учебный день всё ещё вчерашний. */
const studyDay = () => { const t = new Date(), k = iso(t), y = new Date(t); y.setDate(t.getDate() - 1);
  if (!hasModule(k) && hasModule(iso(y)) && !(S.plan[iso(y)] || {}).closed) return y;
  if (!(S.plan[k] || {}).closed) return t; const n = new Date(t); n.setDate(t.getDate() + 1); return hasModule(iso(n)) ? n : t; };
/* минуты блока «Слова» в плане учебного дня; блока нет → 0. По ним тренажёр считает норму карточек */
export const vocabMin = () => { const d = studyDay(), b = blocksFor(d, S.plan[iso(d)] || {}).find(x => x.href === '#/vocab'); return b ? b.min : 0; };
const selDate = () => sel ? new Date(sel + 'T12:00') : studyDay();
/* крупный вход в модуль того дня, чей план показан; модуля нет → последний модуль и что делать */
function moduleCard(k, isToday) {
  const d = CAT.days.find(x => x.id === k), last = latest();
  if (!d) return isToday && last ? `<p class="mute pw-nomod">Модуля на сегодня ещё нет: он появится после отчёта. <a href="#/day/${last.id}">Последний модуль: ${esc(last.title)}</a></p>` : '';
  const done = isDone(k), s = dayState(k), began = s && Object.keys(s.sec || {}).length;
  return `<a class="pw-mod ${done ? 'done' : ''}" href="#/day/${k}${done ? '' : '/next'}"><span><small>${done ? '✓ Модуль сделан' : 'Модуль дня'}</small><b>${esc(d.title)}</b></span><span class="pw-go">${done ? 'Открыть' : began ? 'Продолжить' : 'Начать'} →</span></a>`;
}
export function planWidget() {
  applyFixes();
  const today = studyDay(), tk = iso(today); if (sel === tk) sel = null;
  const now = selDate(), k = iso(now), isToday = k === tk, future = k > tk && !hasModule(k), ahead = k > tk && !future, st = S.plan[k] || { done: {}, min: false }, w = weekOf(now), mins = st.mins || {}, closed = !!st.closed;
  const lock = closed || future, bl = blocksFor(now, st), tot = bl.reduce((a, b) => a + b.min, 0), fact = factMin(k), mon = monday(now);
  const strip = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); const r = ratio(d), wk = weekOf(d), cur = iso(d) === tk, past = iso(d) < tk && iso(d) >= startDate(), f = factMin(iso(d)), on = iso(d) === k;
    return `<button type="button" class="wd ${cur ? 'cur' : ''} ${on ? 'sel' : ''} ${r === 1 ? 'full' : r > 0 ? 'part' : past ? 'miss' : ''}" data-wd="${iso(d)}" aria-pressed="${on}" title="${esc(dayName(iso(d)))}: показать план"><b>${WD[d.getDay()]}${f ? ` <em>${f}′</em>` : ''}</b><small>${esc(wk.theme)}</small><i style="width:${r * 100}%"></i></button>`; }).join('');
  const val = key => mins[key] != null && mins[key] !== '' ? num(mins[key]) : '';
  const run = st.run, tm = key => lock ? '' : `<button type="button" class="tmr ${run && String(run.i) === String(key) ? 'on' : ''}" data-tm="${key}" title="${run && String(run.i) === String(key) ? 'Остановить и записать минуты' : 'Запустить таймер блока'}" aria-label="Таймер блока">${run && String(run.i) === String(key) ? '■ <span class="tmv"></span>' : '▶'}</button>`;
  const inp = (key, ph) => tm(key) + `<span class="pmw"><input class="pmin" type="number" inputmode="numeric" min="0" max="900" data-pm="${key}" value="${val(key)}" placeholder="${ph}" aria-label="Сколько минут ушло" ${lock ? 'disabled' : ''}><small>мин</small></span>`;
  return `<div class="plan-w ${closed ? 'closed' : ''}">
    ${isToday ? '' : `<div class="pw-other"><span>${future ? 'Это план на будущий день: смотреть можно, отмечать нельзя.' : ahead ? 'По календарю этот день ещё впереди, но модуль на него уже есть: отмечай блоки и минуты здесь.' : 'Ты смотришь прошедший день. Можно дописать минуты задним числом и закрыть его.'}</span><button class="lnk" id="ptoday">← к сегодня</button></div>`}
    <div class="pw-head"><div><b>${isToday ? '' : esc(dayName(k)) + ', '}${esc(w.name)} · ${esc(st.min ? 'Минимум (тяжёлый день)' : w.theme)}</b><small class="mute">${st.min ? 'Пропуск хуже короткого дня. Сделай хотя бы это.' : esc(w.note)}</small></div><span class="badge ${fact >= tot ? 'ok' : ''}" id="pwsum">${fact} / ${tot} мин</span></div>
    ${moduleCard(k, isToday)}
    ${lock ? '' : '<p class="mute pw-hint">Отмечай блок галочкой и пиши справа, сколько минут <b>на самом деле</b> ушло. В конце нажми «Закончить день», даже если успел не всё.</p>'}
    <div class="pw-list">${bl.map((b, i) => `<div class="pb ${st.done[i] ? 'on' : ''}"><label><input type="checkbox" data-pb="${i}" ${st.done[i] ? 'checked' : ''} ${lock ? 'disabled' : ''}><span class="pm">${b.min}′</span><span><b>${esc(b.t)}</b>${b.d ? `<small>${esc(b.d)}</small>` : ''}</span></label>${inp(i, b.min)}<span class="pa">${fixHref(b.href, k, b.t) ? `<a class="ico" href="${fixHref(b.href, k, b.t)}" title="Открыть">→</a>` : ''}${b.g ? `<button class="ico" data-guide="${b.g}" title="Как делать правильно">?</button>` : ''}</span></div>`).join('')}
    ${readingNow().length ? `<div class="pb rd"><span class="pm">📖</span><span><small>Сейчас читаешь</small><b>${readingNow().map(b => esc(b.title)).join(', ')}</b></span><span class="pa"><a class="ico" href="#/method/books" title="Что читать">→</a></span></div>` : ''}
    <div class="pb extra"><label><span class="pm">+</span><span><b>Сверх плана</b><small>Книга, сериал, разговор: всё на английском помимо блоков.</small></span></label>${inp('x', 0)}<span class="pa"></span></div></div>
    ${closed ? `<div class="pw-done"><b>✓ День закрыт: ${fmtMin(fact)}</b> <span class="mute">из ${tot} мин по плану · блоков ${bl.filter((_, i) => st.done[i]).length} из ${bl.length}</span><br><button class="lnk" id="preopen">исправить</button> · <a class="lnk" href="#/progress">график времени</a></div>`
      : future ? '' : `<div class="btns"><button class="btn" id="pclose">Закончить день</button></div>`}
    <div class="pw-foot">${lock ? '<span></span>' : `<button class="lnk" id="pmin">${st.min ? '← вернуть полный план' : 'Тяжёлый день? Переключить на минимум (30 мин)'}</button>`}<a class="lnk" href="#/method/week">План недели и подсказки →</a></div>
    <div class="wnav"><button type="button" class="lnk" data-wk="-7">← пред. неделя</button><span class="mute">${mon.getDate()}.${String(mon.getMonth() + 1).padStart(2, '0')} – ${new Date(mon.getTime() + 6 * 864e5).getDate()}.${String(new Date(mon.getTime() + 6 * 864e5).getMonth() + 1).padStart(2, '0')}</span><button type="button" class="lnk" data-wk="7">след. неделя →</button></div>
    <div class="wstrip">${strip}</div></div>`;
}
/* ---------- таймер блока ----------
   Один таймер на день: S.plan[день].run = {i: блок, t: время старта}. Идёт по часам, поэтому переживает перезагрузку и уход на другие страницы.
   Стоп: минуты прибавляются к полю блока (от 30 секунд = 1 минута). Шёл дольше 3 часов: спросить, не забыт ли. */
const fmtT = ms => { const m = Math.floor(ms / 60000), sec = Math.floor(ms / 1000) % 60; return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`; };
export function stopTimer(k) {
  const st = S.plan[k]; if (!st || !st.run) return 0;
  const ms = Date.now() - st.run.t, i = st.run.i; delete st.run;
  let add = ms < 30000 ? 0 : Math.max(1, Math.round(ms / 60000));
  if (add > 180 && !confirm(`Таймер шёл ${fmtT(ms)}. Похоже, его забыли выключить. Записать все ${add} мин? «Отмена» = не записывать.`)) add = 0;
  if (add) { const m = st.mins || (st.mins = {}); m[i] = num(m[i]) + add; }
  save(); return add;
}
let tick = null;
function tickTimer(k) {
  clearInterval(tick); const st = S.plan[k]; if (!st || !st.run) return;
  const paint = () => { const el = document.querySelector('.tmr.on .tmv'); if (!el) { clearInterval(tick); return; } el.textContent = fmtT(Date.now() - st.run.t); };
  paint(); tick = setInterval(paint, 1000);
}
export const runningTimer = () => { for (const k in S.plan) { const st = S.plan[k], r = st && st.run; if (r) { const bl = blocksFor(new Date(k + 'T12:00'), st)[r.i]; return { k, ...r, name: r.i === 'x' ? 'Сверх плана' : bl ? bl.t : 'блок', label: fmtT(Date.now() - r.t) }; } } return null; };
export function wirePlan() {
  document.querySelectorAll('[data-wd]').forEach(b => b.onclick = () => { sel = b.dataset.wd; rerender(); });
  document.querySelectorAll('[data-wk]').forEach(b => b.onclick = () => { const d = selDate(); d.setDate(d.getDate() + +b.dataset.wk); sel = iso(d); rerender(); });
  const tb = document.getElementById('ptoday'); if (tb) tb.onclick = () => { sel = null; rerender(); };
  const k = iso(selDate()), sum = document.getElementById('pwsum');
  document.querySelectorAll('[data-pb]').forEach(c => c.onchange = () => { pstate(k).done[c.dataset.pb] = c.checked; save(); rerender(); });
  document.querySelectorAll('[data-pm]').forEach(c => {
    c.oninput = () => { const st = pstate(k); (st.mins || (st.mins = {}))[c.dataset.pm] = c.value === '' ? '' : num(c.value); save(); if (sum) sum.textContent = sum.textContent.replace(/^\d+/, factMin(k)); };
    c.onchange = () => { const st = pstate(k), i = c.dataset.pm; if (i !== 'x' && num(c.value) > 0 && !st.done[i]) { st.done[i] = true; save(); } rerender(); };
  });
  document.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { const st = pstate(k), i = b.dataset.tm;
    if (st.run && String(st.run.i) === i) stopTimer(k); else { if (st.run) stopTimer(k); st.run = { i, t: Date.now() }; save(); }
    rerender(); });
  tickTimer(k);
  const cl = document.getElementById('pclose');
  if (cl) cl.onclick = () => { const st = pstate(k); if (st.run) stopTimer(k); if (!factMin(k) && !confirm('Минуты не записаны. Всё равно закрыть день с нулём?')) return; st.closed = Date.now(); save(); rerender(); };
  const ro = document.getElementById('preopen'); if (ro) ro.onclick = () => { delete pstate(k).closed; save(); rerender(); };
  const m = document.getElementById('pmin'); if (m) m.onclick = () => { const st = pstate(k); if (factMin(k) - num((st.mins || {}).x) > 0 && !confirm('Минуты по блокам сбросятся (кроме «сверх плана»). Переключить?')) return; st.min = !st.min; st.done = {}; st.mins = st.mins && st.mins.x ? { x: st.mins.x } : {}; save(); rerender(); };
}
/* строки для отчёта модуля дня: сколько времени ушло сегодня по блокам */
export function planReport(k = iso(new Date())) {
  const st = S.plan[k]; if (!st || !st.mins) return '';
  const bl = blocksFor(new Date(k + 'T12:00'), st), m = st.mins;
  const rows = bl.map((b, i) => num(m[i]) ? `  ${b.t}: ${num(m[i])} мин (план ${b.min})` : '').filter(Boolean);
  if (num(m.x)) rows.push(`  Сверх плана: ${num(m.x)} мин`);
  return rows.length ? `Время за день: ${factMin(k)} мин из ${bl.reduce((a, b) => a + b.min, 0)}${st.closed ? ' (день закрыт)' : ''}\n${rows.join('\n')}` : '';
}

/* ---------- график времени (страница прогресса) ---------- */
export function timeChart(days = 28) {
  const now = new Date(); now.setHours(12, 0, 0, 0);
  const start = startDate(), todayK = iso(new Date()), list = [];
  for (let i = days - 1; i >= 0; i--) { const d = new Date(now); d.setDate(now.getDate() - i); const k = iso(d); if (k < start && !factMin(k)) continue; list.push({ d, k, f: factMin(k), p: planMin(d), c: !!(S.plan[k] || {}).closed }); }
  if (!list.length) return '<p class="mute">Данные появятся с первого дня занятий.</p>';
  const top = Math.ceil(Math.max(60, ...list.map(x => Math.max(x.f, x.p))) / 30) * 30;
  const mon = iso(monday()), pd = monday(); pd.setDate(pd.getDate() - 7); const pk = iso(pd);
  const wsum = (a, b) => Object.keys(S.plan).filter(k => k >= a && k < b).reduce((s, k) => s + factMin(k), 0);
  const thisW = wsum(mon, '9999'), lastW = wsum(pk, mon), wplan = WEEK.reduce((a, w) => a + w.blocks.reduce((x, b) => x + b.min, 0), 0);
  const withData = list.filter(x => x.f), avg = withData.length ? Math.round(withData.reduce((a, x) => a + x.f, 0) / withData.length) : 0;
  const tip = x => `${dayName(x.k)}: ${x.f ? fmtMin(x.f) : 'нет данных'} · план ${x.p} мин${x.c ? '' : x.f ? ' · день не закрыт' : ''}`;
  return `<div class="tstats"><div><small>Эта неделя</small><b>${thisW ? fmtMin(thisW) : '—'}</b><small>план ~${fmtMin(wplan)}</small></div><div><small>Прошлая неделя</small><b>${lastW ? fmtMin(lastW) : '—'}</b></div><div><small>В среднем за день</small><b>${avg ? fmtMin(avg) : '—'}</b><small>по дням с данными</small></div></div>
  <div class="tchart"><div class="tgrid"><span style="bottom:100%"><em>${top}</em></span><span style="bottom:50%"><em>${top / 2}</em></span><span style="bottom:0"><em>0</em></span></div>
    <div class="tbars">${list.map(x => `<div class="tcol ${x.k === todayK ? 'cur' : ''}" tabindex="0" aria-label="${esc(tip(x))}" data-tip="${esc(tip(x))}"><span class="tarea"><i class="tbar ${x.c ? '' : 'open'}" style="height:${x.f / top * 100}%"></i><i class="tplan" style="bottom:${x.p / top * 100}%"></i></span><small>${x.d.getDate()}</small></div>`).join('')}</div></div>
  <p class="mute tleg"><i class="lg-bar"></i> факт, день закрыт · <i class="lg-bar open"></i> не закрыт · <i class="lg-plan"></i> план. Наведи на столбик, чтобы увидеть цифры.</p>
  <details><summary>Таблицей</summary><table class="ex">${list.slice().reverse().filter(x => x.f || x.k < todayK).map(x => `<tr><td>${dayName(x.k)}</td><td><b>${x.f ? fmtMin(x.f) : '—'}</b> <span class="mute">· план ${x.p} мин${x.c || !x.f ? '' : ' · не закрыт'}</span></td></tr>`).join('')}</table></details>`;
}


/* ---------- книги ---------- */
const BST = { want: 'хочу', reading: 'читаю', done: 'прочитал' };
const bstate = id => (S.books || {})[id] || {};
const stageDone = st => st.books.filter(b => bstate(b.id).s === 'done').length;
const curStage = () => BOOKS.find(st => stageDone(st) < 2) || BOOKS[BOOKS.length - 1];
export const readingNow = () => BOOKS.flatMap(st => st.books).filter(b => bstate(b.id).s === 'reading');
const KIND = { graded: ['адаптация', 'mid'], native: ['для носителей', ''], philo: ['философия', 'ok'] };
const GET = { shop: 'epub в магазине / Onleihe', free: 'бесплатно: Standard Ebooks', graded: 'адаптация: см. «Где брать»' };
function booksPage() {
  const cur = curStage(), total = BOOKS.reduce((a, st) => a + st.books.length, 0), done = BOOKS.reduce((a, st) => a + stageDone(st), 0), now = readingNow();
  show(`<h1>Что читать</h1><p class="mute">Маршрут от адаптаций A2 до Аристотеля без адаптации. Сложность растёт плавно, на каждом этапе 3–6 книг на выбор. Прочитано ${done} из ${total}.</p>
  ${now.length ? `<div class="rule"><b>Сейчас читаешь:</b> ${now.map(b => `<i>${esc(b.title)}</i>`).join(', ')}</div>` : ''}
  <details class="wkd"><summary><b>Как выбирать и читать</b> <span class="mute">· 5 правил</span></summary><ol class="alg">${RULES.map(r => `<li>${r}</li>`).join('')}</ol></details>
  <details class="wkd"><summary><b>Где брать epub</b></summary><table class="ex">${WHERE.map(w => `<tr><td><b>${esc(w[0])}</b></td><td>${w[1]}</td></tr>`).join('')}</table></details>
  ${BOOKS.map(st => { const n = stageDone(st), isCur = st === cur;
    return `<h2 class="bst ${isCur ? 'cur' : ''}">${esc(st.title)} <span class="pill ${isCur ? 'ok' : ''}">${esc(st.level)}</span>${isCur ? ' <span class="pill mid">твой этап</span>' : ''}</h2>
    <p class="mute">${esc(st.when)} · ${esc(st.goal)} · прочитано ${n} из ${st.books.length}${n >= 2 ? ' ✓ можно дальше' : ', для перехода нужно 2'}</p>
    <div class="blist">${st.books.map(b => { const s = bstate(b.id).s || '', k = KIND[b.kind] || ['', ''];
      return `<div class="book ${s}"><div><b>${esc(b.title)}</b><small>${esc(b.author)}${b.series ? ' · ' + esc(b.series) : ''}</small><small class="mute">${esc(b.why)}</small>
      <small><span class="pill ${k[1]}">${k[0]}</span> <span class="mute">${GET[b.get] || ''}</span></small></div>
      <div class="bbtn">${Object.keys(BST).map(v => `<button class="${s === v ? 'on' : ''}" data-bk="${b.id}" data-bv="${v}">${BST[v]}</button>`).join('')}</div></div>`; }).join('')}</div>`; }).join('')}`, H('Что читать'));
  document.querySelectorAll('[data-bk]').forEach(btn => btn.onclick = () => {
    const B = S.books || (S.books = {}), id = btn.dataset.bk, v = btn.dataset.bv;
    if ((B[id] || {}).s === v) delete B[id]; else B[id] = { s: v, at: iso(new Date()) };
    save(); rerender();
  });
}

/* ---------- подсказки ---------- */
function guideHtml(id) {
  const g = GUIDES[id]; if (!g) return '<p>Подсказка не найдена.</p>';
  const ul = (t, a) => a && a.length ? `<h3>${t}</h3><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  return `<h2>${esc(g.title)}</h2><p>${g.intro}</p><h3>Механика</h3><div class="steps">${g.steps.map(x => `<p>${x}</p>`).join('')}</div>${ul('Что записывать', g.write)}${ul('Что и когда повторять', g.repeat)}${ul('Как проверить себя', g.check)}${g.bad ? `<div class="trap"><b>Частые ошибки</b><ul>${g.bad.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}<p><a href="#/method/guide/${id}" class="mute">открыть отдельной страницей</a></p>`;
}
setGuideOpener(id => {
  let dlg = document.getElementById('gdlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'gdlg'; dlg.className = 'gdlg'; document.body.appendChild(dlg); dlg.onclick = e => { if (e.target === dlg) dlg.close(); }; addEventListener('hashchange', () => dlg.open && dlg.close()); }
  dlg.innerHTML = `<button class="ico gx" title="Закрыть">✕</button>${guideHtml(id)}`;
  dlg.querySelector('.gx').onclick = () => dlg.close();
  dlg.showModal(); dlg.scrollTop = 0;
});

/* ---------- страницы ---------- */
function methodHome() {
  show(`<h1>Методика</h1><div class="list">
    <a class="row" href="#/method/week"><span class="num">▦</span><span><b>План недели</b><small>Блоки по минутам на каждый день, самоанализ недели</small></span><span></span></a>
    <a class="row" href="#/method/plan"><span class="num">◎</span><span><b>Система и маршрут до B2</b><small>Принцип, что заучивать, как устроены проверки, маршрут по месяцам, сроки</small></span><span></span></a>
    <a class="row" href="#/method/books"><span class="num">❑</span><span><b>Что читать</b><small>Книги по этапам от A2 до Аристотеля, где брать epub, отметки «читаю / прочитал»</small></span><span></span></a></div>
    <h2>Подсказки: как делать правильно</h2><div class="glist">${Object.keys(GUIDES).map(id => `<button class="gcard" data-guide="${id}"><b>${esc(GUIDES[id].title)}</b><small>${esc(GUIDES[id].short)}</small></button>`).join('')}</div>`, crumbs(['#/', 'Главная'], 'Методика'));
}
function weekPage(toRetro) {
  const now = studyDay(), mon = monday(now), sun = new Date(now); sun.setDate(now.getDate() - now.getDay()); const wk = iso(monday(sun)), R = S.retro[wk] || (S.retro[wk] = {});
  const order = [1, 2, 3, 4, 5, 6, 0];
  const total = order.reduce((a, i) => a + WEEK[i].blocks.reduce((x, b) => x + b.min, 0), 0);
  show(`<h1>План недели</h1><p class="mute">Около ${Math.round(total / 60)} часов в неделю. Основа каждый будний день одна и та же: повторение, модуль дня, Mr. X (50 мин). Меняется вторая половина: слушание, чтение, грамматика, говорение, погружение.</p>` +
    order.map(i => { const w = WEEK[i], d = new Date(mon); d.setDate(mon.getDate() + (i + 6) % 7); const tot = w.blocks.reduce((a, b) => a + b.min, 0), cur = i === now.getDay(), r = ratio(d);
      return `<details class="wkd ${cur ? 'cur' : ''}" ${cur ? 'open' : ''}><summary><b>${w.name}</b> · ${esc(w.theme)} <span class="mute">· ${tot} мин${r ? ` · сделано ${Math.round(r * 100)}%` : ''}</span></summary><p class="mute">${esc(w.note)}</p>
      <table class="ex">${w.blocks.map(b => `<tr><td><b>${b.min}′ ${esc(b.t)}</b><small class="mute">${esc(b.d || '')}</small></td><td style="width:1%;white-space:nowrap">${b.g ? `<button class="ico" data-guide="${b.g}">? как</button>` : ''}</td></tr>`).join('')}</table></details>`; }).join('') +
    `<h2>Подсказки</h2><div class="glist">${Object.keys(GUIDES).map(id => `<button class="gcard" data-guide="${id}"><b>${esc(GUIDES[id].title)}</b><small>${esc(GUIDES[id].short)}</small></button>`).join('')}</div>
    <h2 id="retro">Самоанализ недели <span class="mute" style="font-size:16px;font-weight:400">· неделя с ${dayName(wk)}</span></h2><p class="mute">Заполняй в воскресенье, цифры бери со страницы <a href="#/progress">прогресса</a>. Потом скопируй и пришли мне.</p>
    ${RETRO_Q.map((q, i) => `<p class="trq">${i + 1}. ${esc(q)}</p><textarea class="ta" rows="2" data-rq="${i}">${esc(R[i] || '')}</textarea>`).join('')}
    <div class="btns"><button class="btn" id="rcopy">Скопировать самоанализ</button></div><p class="mute" id="copied" aria-live="polite"></p>`, H('План недели'));
  document.querySelectorAll('[data-rq]').forEach(t => t.oninput = () => { R[t.dataset.rq] = t.value; save(); });
  document.getElementById('rcopy').onclick = () => copyText(`=== Самоанализ недели с ${dayName(wk)} ===\n` + RETRO_Q.map((q, i) => `${i + 1}. ${q}\n   ${R[i] || '—'}`).join('\n'), document.getElementById('copied'));
  if (toRetro) { const h = document.getElementById('retro'); h.scrollIntoView(); const t = document.querySelector('[data-rq="0"]'); if (t) t.focus({ preventScroll: true }); }
}

export function register() {
  route(/^method$/, methodHome);
  route(/^method\/week$/, () => weekPage());
  route(/^method\/retro$/, () => weekPage(true));
  route(/^method\/books$/, booksPage);
  route(/^method\/plan$/, () => show(PLAN, H('Система')));
  route(/^method\/guide\/([\w-]+)$/, id => show(`<div class="sec">${guideHtml(id)}</div>`, H('Подсказка')));
  route(/^(week|plan)$/, p => redirect('#/method/' + p)); // старые ссылки
}
