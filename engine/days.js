/* Модули дня: архив год → месяц → число, страница модуля, отчёт для Claude. */
import { S, save, CAT, loadModule, route, show, crumbs, link, esc, fmt, plain, diff, sayBtns, wireCommon, copyText, dayName, monName, plural, loading, iso, redirect } from './core.js';
import { compare, pastError, quizOptions } from './answer.js';
import { enrollDay, todayList, srsReport } from './srs.js';
import { modScore, mastery, topicEntry, PASS, testRuns } from './grammar.js';
import { planReport, factMin, readingNow } from './method.js';
import { RETRO_Q } from '../content/method/guides.js';
import { dynamicsHtml } from './dynamics.js';
import { vocab, lastTest, wordsSince, snapshot, addWord } from './words.js';
import { TAGS } from './vocab-core.js';
import { enrollWords, dueCount, vocabReport } from './vocab.js';

const TYPE = { regular: '', review: 'обзор недели', snapshot: 'срез месяца' };
export const dayState = id => S.days[id];
export const isDone = id => !!(S.days[id] || {}).done;
export const badge = id => { const s = S.days[id]; return s && s.done ? '<span class="badge ok">✓ сделан</span>' : `<span class="badge">${s ? 'начат' : 'не начат'}</span>`; };
export const latest = () => CAT.days[CAT.days.length - 1];
const ym = d => d.date.slice(0, 7);
/* самоанализ относится к неделе, закончившейся в последнее воскресенье (в воскресенье это текущая неделя): в понедельник ещё можно доделать вчерашний */
const weekKey = date => { const x = new Date(date + 'T12:00'); x.setDate(x.getDate() - x.getDay() - 6); return iso(x); };
const H = (...p) => crumbs(['#/', 'Главная'], ['#/days', 'Модули дня'], ...p);
const dayRow = d => `<a class="row" href="#/day/${d.id}"><span class="num">${+d.date.slice(8)}</span><span><b>${esc(d.title)}${TYPE[d.type] ? ` <span class="pill mid">${TYPE[d.type]}</span>` : ''}</b><small>${esc(d.focus)}</small></span>${badge(d.id)}</a>`;

/* ---------- архив ---------- */
function archive(year) {
  const years = [...new Set(CAT.days.map(d => d.date.slice(0, 4)))].reverse();
  const ys = year ? [year] : years;
  show(`<h1>${year ? 'Модули дня ' + year : 'Модули дня'}</h1><p class="mute">Папки по месяцам, внутри числа и темы.</p>` + ys.map(y => {
    const months = [...new Set(CAT.days.filter(d => d.date.startsWith(y)).map(ym))].reverse();
    return `<h2>${y}</h2><div class="list">` + months.map(k => {
      const ds = CAT.days.filter(d => ym(d) === k), dn = ds.filter(d => isDone(d.id)).length;
      return `<a class="row" href="#/days/${k.replace('-', '/')}"><span class="num">🗀</span><span><b>${monName(k.slice(0, 4), k.slice(5))}</b><small>${plural(ds.length, 'модуль', 'модуля', 'модулей')} · последний: ${dayName(ds[ds.length - 1].date)}</small></span><span class="badge ${dn === ds.length ? 'ok' : ''}">сделано ${dn} из ${ds.length}</span></a>`;
    }).join('') + '</div>';
  }).join('') + (CAT.days.length ? '' : '<p>Пока пусто.</p>'), year ? H(year) : crumbs(['#/', 'Главная'], 'Модули дня'));
}
function month(y, m) {
  const ds = CAT.days.filter(d => ym(d) === `${y}-${m}`);
  if (!ds.length) return archive();
  show(`<h1>${monName(y, m)}</h1><p class="mute">Новые сверху. Сделано ${ds.filter(d => isDone(d.id)).length} из ${ds.length}.</p><div class="list">${ds.slice().reverse().map(dayRow).join('')}</div>`,
    H([`#/days/${y}`, y], monName(y, m)));
}

/* ---------- ссылки на грамматику ---------- */
function refRow(r, n) {
  const [tid, mid] = r.split('/'), t = topicEntry(tid); if (!t) return '';
  if (mid === 'exam') { const ex = S.tests.exam[tid]; return `<a class="row" href="#/g/${tid}/exam"><span class="num">★</span><span><b>Экзамен: ${esc(t.title)}</b><small>25 случайных вопросов по всей теме</small></span><span class="badge ${ex >= PASS ? 'ok' : ''}">${ex == null ? 'не сдавал' : 'лучший: ' + ex + '%'}</span></a>`; }
  if (mid) {
    const m = t.modules.find(x => x.id === mid); if (!m) return '';
    const b = modScore(tid, mid);
    return `<a class="row" href="#/g/${tid}/${mid}"><span class="num">${n}</span><span><b>${esc(t.title)}: ${esc(plain(m.title))}</b><small>${esc(m.desc)} · теория + тест</small></span><span class="badge ${b >= PASS ? 'ok' : ''}">${b == null ? 'не пройден' : b + '%'}</span></a>`;
  }
  return `<a class="row" href="#/g/${tid}"><span class="num">${n}</span><span><b>${esc(t.title)}</b><small>вся тема</small></span><span class="badge">${mastery(t)} из ${t.total}</span></a>`;
}

/* ---------- перевод (общий для разминки и перевода дня) ---------- */
/* чек-лист против спешки: подсказка в начале раздела, одна на все предложения, «Проверить» не блокирует (04.12 ученик: «пока все не выделю, не могу проверить — странно»).
   В модуле можно выключить: checklist: false */
const CL = [['глагол есть?', 'Есть слово-действие (works, like) или am / is / are.'], ['на одно действие один глагол?', 'Перед глаголом-действием нет is: «is lives» нельзя, «lives» можно. Два действия через and можно: lives and works.'], ['-s и is / are по подлежащему?', 'He / she / it / одна вещь → works, is. Много → work, are.'], ['«это» = it / this / that?', 'Отвечаешь на чужие слова → that. Показываешь рядом или происходит сейчас → this. Вещь уже названа → it.']];
const clHtml = on => on ? `<div class="chkl" role="note" aria-label="Проверь себя перед проверкой"><span>Перед проверкой:</span>${CL.map(c => `<span class="ck" title="${esc(c[1])}">${c[0]}</span>`).join('')}</div>` : '';
const trHtml = (items, key, s) => items.map((t, i) => `<div class="tr" data-k="${key}" data-i="${i}"><p class="trq"><span class="mute">${i + 1}.</span> ${esc(t.ru)}</p><div class="trrow"><input class="inp" autocomplete="off" spellcheck="false" value="${esc(((s[key] || {})[i] || {}).v || '')}"><button class="btn alt chk">Проверить</button></div><div class="trfb"></div></div>`).join('');
function wireTr(d, s, onChange = () => {}) {
  document.querySelectorAll('.tr').forEach(box => {
    const key = box.dataset.k, i = +box.dataset.i, t = (key === 'wu' ? d.warmup : key === 'eo' ? d._eod : key === 'rp' ? d._rep : d.translate)[i], bucket = s[key] || (s[key] = {});
    const inp = box.querySelector('.inp'), fb = box.querySelector('.trfb'), btn = box.querySelector('.chk'), cl = [...box.querySelectorAll('[data-cl]')];
    const clOk = () => cl.every(c => c.checked);
    const paintCl = () => { const r = bucket[i], hide = r && r.ok === true; box.classList.toggle('cl-done', !!hide); btn.disabled = !hide && cl.length > 0 && !clOk(); };
    cl.forEach(c => c.onchange = () => { box.classList.remove('cl-need'); paintCl(); });
    const render = () => { paintCl();
      const r = bucket[i]; if (!r || r.ok == null) { fb.innerHTML = ''; return; }
      const { best, rest } = compare(r.v, t.a), also = rest.map(esc).join(' / ');
      fb.innerHTML = r.ok === true
        ? `<div class="why ok"><b class="h">${r.self ? 'Отмечено как верное: проверю в отчёте' : 'Верно'}</b>${esc(r.self ? r.v : best)} ${sayBtns(best)}${r.self ? `<p class="mute">Образец: ${esc(best)}</p>` : ''}${also ? `<details><summary>Тоже верно</summary><p class="mute">${also}</p></details>` : ''}${t.note ? `<p class="mute">${t.note}</p>` : ''}</div>`
        : `<div class="why bad"><b class="h">Сравни с образцом</b><p class="df">${diff(r.v, best)}</p>${also ? `<p class="mute">Тоже верно: ${also}</p>` : ''}${t.note ? `<p>${t.note}</p>` : ''}${sayBtns(best)}
           <div class="btns sm"><button class="btn alt mine">Мой вариант тоже верный</button><button class="btn alt redo">Написать заново</button></div></div>`;
      wireCommon(fb);
      const m = fb.querySelector('.mine'); if (m) m.onclick = () => { r.ok = true; r.self = true; save(); render(); onChange(); };
      const rd = fb.querySelector('.redo'); if (rd) rd.onclick = () => { r.ok = null; save(); inp.value = ''; inp.focus(); render(); };
    };
    const check = () => {
      const v = inp.value.trim(); if (!v) return;
      if (cl.length && !clOk()) { box.classList.remove('cl-need'); void box.offsetWidth; box.classList.add('cl-need'); (cl.find(c => !c.checked) || cl[0]).focus(); return; }
      const { ok } = compare(v, t.a), p = bucket[i];
      bucket[i] = p && p.first ? Object.assign(p, { v, ok, self: false }) : { v, ok, first: v, fo: ok };
      const r = bucket[i]; r.att = (r.att || 0) + 1; if (!ok && !(r.bad || []).includes(v)) (r.bad || (r.bad = [])).push(v);
      cl.forEach(c => c.checked = false); /* следующая попытка: снова пройти чек-лист */
      save(); render(); onChange();
    };
    box.querySelector('.chk').onclick = check;
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    render();
  });
}
/* отчёт по переводу: итог сверху, по каждому предложению число проверок и все неверные варианты */
const trReport = (items, bucket) => {
  const rs = (items || []).map((_, i) => (bucket || {})[i] || {}), done = rs.filter(r => r.ok != null), att = rs.reduce((a, r) => a + (r.att || (r.first ? 1 : 0)), 0);
  const head = `С первой попытки: ${rs.filter(r => r.fo).length} из ${items.length} · проверок всего: ${att} · исправил сам: ${rs.filter(r => r.ok === true && !r.fo && !r.self).length} · «мой вариант верный»: ${rs.filter(r => r.self).length} · так и не совпало: ${rs.filter(r => r.ok === false).length}${done.length < items.length ? ` · не делал: ${items.length - done.length}` : ''}`;
  return head + '\n' + items.map((t, i) => { const r = rs[i], wrong = (r.bad || []).filter(x => x !== r.first);
    return `${i + 1}. ${t.ru}\n   первый ответ: ${r.first || '—'}${wrong.length ? `\n   потом неверно: ${wrong.join(' | ')}` : ''}${r.v && r.v !== r.first ? `\n   финальный: ${r.v}` : ''}  [${r.fo ? 'совпало сразу' : r.ok === true ? (r.self ? 'считаю верным' : 'исправил') : r.ok === false ? 'не совпало' : 'не делал'}${r.att > 1 ? `, проверок ${r.att}` : ''}]`; }).join('\n');
};

/* ---------- тест дня ----------
   Свои вопросы в модуле: quiz: [{q, ru?, hint?, a, w: {вариант: почему}, err?}]. Варианты = ключи w, на экране их 4 (quizOptions в answer.js),
   порядок перемешивается при каждом показе, цветных подсказок нет. Клик только выделяет, ответ засчитывается один раз по кнопке «Проверить» (s.qz[i] = {v, fo}). */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qzText = q => esc(q.q).replace(/___/g, '<span class="gap">&nbsp;</span>');
const qzLong = q => Object.keys(q.w).some(k => k.length > 12);
const qzOpt = x => x === '—' ? '— <small class="mute">ничего</small>' : esc(x);
function wireQuiz(d, s, onChange) {
  const B = s.qz || (s.qz = {}), boxes = [...document.querySelectorAll('.qz')];
  boxes.forEach((box, bi) => {
    const i = +box.dataset.i, q = d.quiz[i], ord = shuffle(quizOptions(q, (B[i] || {}).v)), ob = box.querySelector('.opts'), fb = box.querySelector('.trfb');
    let pick = null; // выделенный вариант: до «Проверить» его можно менять, в результат он не идёт
    const choose = o => { pick = o; ob.querySelectorAll('.opt').forEach(b => { const on = b.dataset.o === o; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }); fb.querySelector('.qgo').disabled = false; };
    const check = () => { if (pick === null || B[i]) return; B[i] = { v: pick, fo: pick === q.a }; save(); render(); onChange(); box.focus({ preventScroll: true }); };
    const render = () => {
      const r = B[i];
      ob.innerHTML = ord.map((o, n) => `<button class="opt${r ? (o === q.a ? ' ok' : o === r.v ? ' bad' : '') : ''}" data-o="${esc(o)}"${r ? ' disabled' : ' aria-pressed="false"'}><kbd>${n + 1}</kbd><span>${qzOpt(o)}</span></button>`).join('');
      if (!r) {
        fb.innerHTML = '<div class="btns sm"><button class="btn qgo" disabled>Проверить</button></div>';
        ob.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(b.dataset.o)); fb.querySelector('.qgo').onclick = check; return;
      }
      const why = (x, c, h) => `<div class="why ${c}"><b class="h">${h}</b>${q.w[x]}</div>`, rest = ord.filter(x => x !== q.a && x !== r.v);
      fb.innerHTML = (r.fo ? `<p class="res ok">Верно</p>` : `<p class="res bad">Неверно</p>${why(r.v, 'bad', `Твой ответ «${esc(r.v)}»: почему нет`)}`) +
        (q.ru ? `<p class="mute">${esc(q.ru)}</p>` : '') + why(q.a, 'ok', `Правильно «${esc(q.a)}»: почему`) +
        `<details><summary>Почему не остальные</summary>${rest.map(x => why(x, '', `«${esc(x)}»`)).join('')}</details>`;
    };
    /* клавиши работают в том вопросе, где фокус: цифра выделяет, Enter проверяет, ещё раз Enter — следующий вопрос */
    box.onkeydown = e => {
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      const o = !B[i] && /^[1-9]$/.test(e.key) && ord[e.key - 1];
      if (o) { e.preventDefault(); return choose(o); }
      if (e.key !== 'Enter' || (e.target !== box && !e.target.matches('.opt,.qgo'))) return;
      if (!B[i]) { if (pick !== null) { e.preventDefault(); check(); } return; }
      const nx = boxes.slice(bi + 1).find(x => !B[x.dataset.i]);
      if (nx) { e.preventDefault(); nx.focus({ preventScroll: true }); nx.scrollIntoView({ block: 'center' }); }
    };
    render();
  });
}
const qzReport = (items, B = {}) => {
  const done = items.filter((_, i) => B[i]).length, ok = items.filter((_, i) => (B[i] || {}).fo).length;
  return `С первой попытки: ${ok} из ${items.length}${done < items.length ? ` · не делал: ${items.length - done}` : ''}` +
    items.map((q, i) => { const r = B[i]; return r && !r.fo ? `\n✗ ${q.q}${q.err ? ` [${q.err}]` : ''}\n   выбрал: ${r.v} · верно: ${q.a}` : ''; }).join('');
};

/* ---------- время по разделам ----------
   Каждые 5 секунд, пока вкладка открыта и ты что-то делал за последние 90 секунд, время идёт тому разделу,
   где курсор в поле ввода, а если фокуса нет, тому, что в середине экрана. Задания блоков считаются по отдельности. */
let tick = null, lastAct = Date.now();
['keydown', 'pointerdown', 'pointermove', 'scroll', 'input', 'wheel'].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
function trackTime(id, s) {
  clearInterval(tick); let n = 0;
  tick = setInterval(() => {
    const page = document.getElementById('s-rep');
    if (!page || !location.hash.startsWith('#/day/' + id)) { clearInterval(tick); tick = null; return; }
    if (document.hidden || Date.now() - lastAct > 90000) return;
    const a = document.activeElement, tk = a && a.dataset && a.dataset.tk;
    let key = tk != null ? 'tk' + tk : (a && a.closest && a.closest('.sec') || {}).id;
    if (!key || key === 'tk') { const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); key = (el && el.closest('.sec') || {}).id; }
    if (!key) return; key = key.replace(/^s-/, '');
    const T = s.ts || (s.ts = {}); T[key] = (T[key] || 0) + 5;
    if (++n % 6 === 0) save();
  }, 5000);
}
const SEC_T = { eo: 'Ошибка дня', dyn: 'Итоги и динамика', tk: 'Задания блоков (без поля)', rev: 'Повторение (раздел)', wu: 'Разминка', err: 'Разбор ошибок', th: 'Грамматика дня', qz: 'Тест дня', ph: 'Фразы', vw: 'Слова и фразы дня', tr: 'Перевод', let: 'Письмо Mr. X (чтение)', wr: 'Письмо (ответ)', sp: 'Говорение', th2: 'Думать на английском', rep: 'Отчёт' };
function timeReport(d, s) {
  const T = s.ts || {}, keys = Object.keys(T).filter(k => T[k] >= 30).sort((a, b) => T[b] - T[a]);
  if (!keys.length) return 'Время по разделам: нет данных';
  const name = k => /^tk\d+$/.test(k) ? '[' + ((d.tasks || [])[+k.slice(2)] || {}).block + ']' : SEC_T[k] || k;
  const tot = Object.values(T).reduce((a, x) => a + x, 0);
  return `--- Время на странице модуля (активное, авто) ---\nВсего: ${Math.round(tot / 60)} мин\n` + keys.map(k => `  ${name(k)}: ${Math.round(T[k] / 60)} мин`).join('\n');
}
/* слова: сколько знаю по повторению, тест словаря, что добавил сам с прошлого отчёта */
function wordsReport(from) {
  snapshot(); const v = vocab(), H = S.whist || {}, wk = Object.keys(H).filter(k => k <= iso(new Date(Date.now() - 7 * 864e5))).sort().pop(), lt = lastTest(), add = wordsSince(from), g = wk ? v.known.size - H[wk] : null;
  return `--- Слова ---\nЗнаю из повторения: ${v.known.size}${g != null ? ` (за 7 дней ${g >= 0 ? '+' : ''}${g})` : ''}, учу: ${v.learning.size}\nТест словаря: ${lt ? `≈ ${lt.est} (${lt.date}, выдуманных отметил ${lt.fa}%)` : 'не проходил'}\nДобавил сам: ${add.length ? add.length + '\n' + add.map(x => '  ' + x).join('\n') : '0'}`;
}
/* начало периода для статистики повторения: последняя отправка отчёта за прошлые дни, иначе сутки назад */
function prevCopy(id, s) {
  const prev = Object.entries(S.days).filter(([k, v]) => k < id && v && v.copiedAt).map(([, v]) => v.copiedAt);
  const last = prev.length ? Math.max(...prev) : 0;
  return last || Date.now() - 864e5;
}

/* ---------- ошибка дня ----------
   Кандидаты: предложения прошлых модулей (разминка и перевод), где первый ответ был неверным.
   Порядок: сначала ни разу не бывшие «ошибкой дня», потом те, что в «ошибке дня» снова не совпали с первого раза; среди них самые старые.
   Выбор запоминается в s.eodSrc, чтобы не менялся при перезагрузке. Можно задать вручную в модуле: fix: {ru, bad, a: [...], note, from}. */
/* все повторы своих ошибок в других днях: src → 'ok' (с первой попытки верно) | 'bad' (снова неверно). Не начатые не считаются */
function retryLog(exceptId) {
  const used = {};
  for (const [k, v] of Object.entries(S.days)) { if (k === exceptId || !v) continue;
    const add = (src, r) => { if (!src || !r || !r.first) return; if (r.fo) used[src] = 'ok'; else if (used[src] !== 'ok') used[src] = 'bad'; };
    add(Array.isArray(v.eodSrc) ? v.eodSrc[0] : v.eodSrc, (v.eo || {})[0]); (v.rpSrc || []).forEach((src, j) => add(src, (v.rp || {})[j])); }
  return used;
}
/* выбрать n своих неверных предложений из модулей не новее minAge дней назад.
   Порядок: ни разу не повторённые, потом снова неверные; среди них самые старые. Исправленные с первой попытки больше не берутся.
   Выбор запоминается в s[field] (массив src), чтобы не менялся при перезагрузке. */
async function pickRetries(d, s, field, n, minAge, exclude = []) {
  const used = retryLog(d.id), lim = new Date(d.date + 'T12:00'); lim.setDate(lim.getDate() - minAge); const limK = iso(lim);
  const cand = [];
  for (const meta of CAT.days.filter(x => x.date < d.date && x.date <= limK)) {
    const st = S.days[meta.id]; if (!st) continue;
    for (const key of ['wu', 'tr']) for (const [i, r] of Object.entries(st[key] || {})) if (r && r.first && !r.fo && !r.self) cand.push({ src: `${meta.id}/${key}/${i}`, meta, key, i: +i, bad: r.first });
  }
  const rank = c => used[c.src] === 'ok' ? 2 : used[c.src] === 'bad' ? 1 : 0;
  let pick = (s[field] || []).map(src => cand.find(x => x.src === src)).filter(Boolean);
  if (!pick.length || pick.length < (s[field] || []).length) {
    pick = cand.filter(x => rank(x) < 2 && !exclude.includes(x.src)).sort((a, b) => rank(a) - rank(b) || (a.meta.date < b.meta.date ? -1 : a.meta.date > b.meta.date ? 1 : a.i - b.i)).slice(0, n);
    s[field] = pick.map(x => x.src); save();
  }
  const out = [];
  for (const c of pick) { const mod = (await loadModule(c.meta.file)).default, t = (c.key === 'wu' ? mod.warmup : mod.translate || [])[c.i];
    if (t) out.push({ ru: t.ru, a: t.a, note: t.note, bad: c.bad, src: c.src, from: `${dayName(c.meta.date)}, ${c.key === 'wu' ? 'разминка' : 'перевод'}` }); }
  return out.length ? out : null;
}
/* ошибка дня: одно предложение из любого прошлого дня. Можно задать вручную в модуле: fix: {ru, bad, a: [...], note, from} */
async function pickEod(d, s) {
  if (d.fix) return [{ ...d.fix, from: d.fix.from || 'письма' }];
  if (typeof s.eodSrc === 'string') s.eodSrc = [s.eodSrc]; // прежний формат
  const r = await pickRetries(d, s, 'eodSrc', 1, 1);
  return r;
}

/* ---------- страница модуля ---------- */
async function dayPage(id, to) {
  const meta = CAT.days.find(x => x.id === id); if (!meta) return archive();
  loading(); const d = (await loadModule(meta.file)).default;
  const s = S.days[id] || (S.days[id] = { tr: {}, wu: {}, speak: '', write: '', hard: '', min: '' }); save();
  enrollDay(id); enrollWords();
  d._eod = await pickEod(d, s);
  d._rep = await pickRetries(d, s, 'rpSrc', 2, 3, d._eod ? d._eod.map(x => x.src) : []);
  const G = g => `<button class="ico gbtn" data-guide="${g}">? как делать</button>`;
  const parts = [], CLH = clHtml(d.checklist !== false); let n = 0;
  /* раздел: шапка с отметкой «сделано»; сделанный раздел сворачивается до шапки (s.sec[key] = true) */
  const marks = s.sec || (s.sec = {});
  const sec = (key, title, tagT, body) => { const mk = key !== 'rep'; parts.push({ key, title, mk, html: `<section class="sec" id="s-${key}"><h2><span class="sn">${++n}</span><button type="button" class="st" disabled>${title}</button><span class="tag">${tagT}</span>${mk ? `<button type="button" class="secdone" data-sd="${key}" aria-pressed="false">Готово</button>` : ''}</h2><div class="secb">${body}</div></section>` }); };
  const due = todayList().length;
  if (!s.t0) { s.t0 = Date.now(); save(); }
  if (d._eod) { const e = d._eod[0];
    sec('eo', 'Ошибка дня', 'исправить', `<p class="mute">Твоё неверное предложение из ${esc(e.from)}. Найди ошибку сам и напиши предложение правильно. Не подглядывай в разбор, 30 секунд.</p>
    <p class="eod">Тогда ты написал: <s>${esc(e.bad)}</s></p>${CLH}${trHtml(d._eod, 'eo', s)}`); }
  sec('rev', 'Повторение фраз', 'вспомнить', `${G('srs')}<p>${due ? `Сегодня к повтору <b>${due}</b>. Сделай их первыми, пока свежая голова.` : 'На сегодня всё повторено.'}</p><div class="btns sm"><a class="btn ${due ? '' : 'alt'}" href="#/review">Открыть повторение</a></div>`);
  if ((d.warmup && d.warmup.length) || d._rep) sec('wu', 'Разминка: старые темы', 'вспомнить', `${CLH}${d.warmup && d.warmup.length ? `<p class="mute">Темы прошлых дней на новых предложениях. Если ошибся, сначала открой тему и повтори её, потом иди дальше.</p>${trHtml(d.warmup, 'wu', s)}` : ''}${d._rep ? `<h3 class="rph">Твои ошибки 3+ дня назад</h3><p class="mute">Эти предложения ты тогда перевёл неверно. Исправишь с первой попытки, и они больше не вернутся. Ошибёшься, вернутся снова через несколько дней.</p>${d._rep.map((e, i) => `<p class="mute rpbad">${i + 1}. ${esc(e.from)}: тогда <span class="df">${pastError(e.bad, e.a)}</span></p>`).join('')}${trHtml(d._rep, 'rp', s)}` : ''}`);
  if (d.review) sec('err', 'Разбор твоих ошибок', 'понять', d.review);
  const oldTests = (d.related || []).length ? `<div class="list">${d.related.map((r, i) => refRow(r, i + 1)).join('')}</div>` : '';
  if (d.theory) sec('th', 'Грамматика дня', 'понять', G('grammar') + fmt(d.theory) + (!oldTests ? '' : d.quiz ? `<details><summary>Тесты по теме из раздела «Грамматика» (не обязательно)</summary>${oldTests}</details>` : `<h2>Закрепи тестами</h2><p class="mute">В тестах другие предложения, чем в теории: они проверяют, что ты понял правило, а не запомнил пример. Зачёт: ${PASS}%.</p>${oldTests}`));
  if (d.quiz && d.quiz.length) sec('qz', 'Тест дня', 'проверить', `<p class="mute">Вопросы новые и собраны по твоим ошибкам. Клик только выделяет вариант, его можно поменять. Засчитывается после «Проверить». С клавиатуры: 1–4 и Enter.</p>${d.quiz.map((q, i) => `<div class="qz" data-i="${i}" tabindex="-1"><p class="trq"><span class="mute">${i + 1}.</span> ${qzText(q)}</p>${q.hint ? `<p class="mute">${q.hint}</p>` : ''}<div class="opts ${qzLong(q) ? 'long' : ''}"></div><div class="trfb"></div></div>`).join('')}`);
  const phInVw = d.date >= '2026-12-09';
  if (d.phrases && !phInVw) sec('ph', 'Фразы дня', 'выучить', `<p class="mute">Послушай каждую, повтори вслух 3 раза с той же интонацией. Специально не зубри: с завтрашнего дня они будут приходить в повторение.</p><table class="ex ph">` +
    d.phrases.map(p => `<tr><td><b>${esc(p.en)}</b>${p.note ? `<small class="mute">${p.note}</small>` : ''}</td><td>${esc(p.ru)}</td><td class="say">${sayBtns(p.en)}</td></tr>`).join('') + '</table>');
  /* слова дня: из письма Mr. X и частотные; сразу в тренажёре. Своё слово из книги или видео добавляется здесь же */
  const own = Object.entries(S.words || {}).filter(([, w]) => w.day === id);
  /* фразы дня с 09.12 тоже в тренажёре слов (build.js, PH_FROM): показываем их один раз, в таблице рядом со словами */
  const vw = (d.vocab || []).concat(phInVw ? (d.phrases || []).map(p => ({ en: p.en, ru: p.ru, ex: p.note, src: 'фраза дня' })) : []);
  if (d.vocab || phInVw) sec('vw', phInVw && d.phrases ? 'Слова и фразы дня' : 'Слова дня', 'выучить', `<p class="mute">Всё новое попадает в <a href="#/vocab">тренажёр слов</a> само. Слова прочитай вслух один раз${phInVw && d.phrases ? ', фразы повтори за диктором 3 раза с той же интонацией' : ''}. Зубрить не надо.</p>${vw.length ? `<table class="ex ph">${vw.map(w => `<tr><td><b>${esc(w.en)}</b>${w.ex ? `<small class="mute">${esc(w.ex)}</small>` : ''}</td><td>${esc(w.ru)}<small class="mute">${esc(w.src || '')}</small></td><td class="say">${sayBtns(w.en)}</td></tr>`).join('')}</table>` : ''}
    <h3>Своё слово из книги, видео или письма</h3><p class="mute">Незнакомое слово, которое хочешь знать. Лучше с куском фразы: не <i>tight</i>, а <i>sit tight</i>. Перевод я проверю по отчёту.</p>
    <div class="wadd"><input class="inp" id="ven" placeholder="по-английски" autocomplete="off" spellcheck="false"><input class="inp" id="vru" placeholder="перевод" autocomplete="off"><input class="inp" id="vsrc" placeholder="где встретил: Phantom, глава 2" autocomplete="off"><select class="inp" id="vtag" title="Тема"><option value="">тема</option>${TAGS.map(t => `<option>${t}</option>`).join('')}</select><button class="btn" id="vgo">Добавить</button></div><p class="mute" id="vmsg" aria-live="polite"></p>
    ${own.length ? `<p class="mute">Добавил сегодня: ${own.map(([en, w]) => esc(en) + ' — ' + esc(w.ru)).join(' · ')}</p>` : ''}
    <div class="btns sm"><a class="btn" href="#/vocab">Открыть тренажёр${dueCount() ? ': ' + dueCount() : ''}</a></div>`);
  if (d.translate) sec('tr', 'Переведи сам', 'применить', `<p class="mute">Предложения новые, их не было ни в теории, ни во фразах. Пиши по-английски без подсказок. Enter = проверить. Если написал по-другому, но уверен, что верно, отметь это, а я проверю в отчёте.</p>${CLH}${trHtml(d.translate, 'tr', s)}`);
  if (d.letter) sec('let', 'Письмо от ' + esc(d.letter.from), 'читать', `<p class="mute">Mr. X это вымышленный собеседник, с которым ты переписываешься. Прочитай письмо вслух. Сначала попробуй понять без словарика.</p>
    <div class="letter"><p>${esc(d.letter.text).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')}</p><div class="btns sm">${sayBtns(d.letter.text)}</div></div>
    ${d.letter.gloss ? `<details><summary>Словарик к письму</summary><table class="ex">${d.letter.gloss.map(g => `<tr><td><b>${esc(g[0])}</b></td><td>${esc(g[1])}</td></tr>`).join('')}</table></details>` : ''}`);
  if (d.write) sec('wr', 'Письмо', 'писать', `${G('writing')}<p><b>${d.write.task}</b></p>${d.write.words ? `<p class="mute">Используй минимум 3: ${d.write.words.map(esc).join(' · ')}</p>` : ''}
    <p class="mute">Без переводчика. Не знаешь слово, напиши его по-русски в скобках, я подскажу. Перед отправкой проверь себя по чек-листу из подсказки.</p><textarea class="ta" id="write" rows="8" placeholder="Hi X, …">${esc(s.write)}</textarea>`);
  if (d.speak) sec('sp', 'Говорение', 'говорить', `${G('speaking')}<p><b>${d.speak.task}</b></p>${d.speak.plan ? '<ol class="alg">' + d.speak.plan.map(x => `<li>${x}</li>`).join('') + '</ol>' : ''}
    <div class="rule"><b>Как:</b> 1) подумай 1 минуту, без записей на русском; 2) нажми в поле ниже и включи диктовку <kbd>Win</kbd>+<kbd>H</kbd> (на телефоне микрофон на клавиатуре); 3) говори 1–2 минуты без остановок, ошибки не исправляй; 4) текст после диктовки не редактируй.</div>
    <textarea class="ta" id="speak" rows="6" placeholder="Здесь появится текст диктовки…">${esc(s.speak)}</textarea>`);
  if (d.tasks && d.tasks.length) sec('tk', 'Задания для блоков плана', 'план', `<p class="mute">Что именно делать в блоках сегодняшнего плана, кроме модуля. Темы и материал подобраны под тебя.</p><div class="steps">${d.tasks.map((t, i) => `<div class="rule tkb" id="tk-${i}"><b>${t.min ? t.min + '′ · ' : ''}${esc(t.block)}</b><br>${t.d}${t.field ? `<textarea class="ta" data-tk="${i}" rows="${t.rows || 5}" style="margin-top:10px" placeholder="${esc(t.field)}">${esc((s.tk || {})[i] || '')}</textarea>` : ''}</div>`).join('')}</div>`);
  if (d.think) sec('th2', 'Думать на английском сегодня', 'привычка', d.think);
  sec('dyn', 'Итоги и динамика', 'посмотреть', dynamicsHtml(d.date, factMin));
  /* отчёт: минуты из плана, отдельные поля для видео и чтения, список незаполненного перед копированием */
  const RD = s.rd || {}, R = (k, label, ph, w) => `<label class="rf${w ? ' ' + w : ''}"><span>${label}</span><input class="inp" data-rd="${k}" autocomplete="off" placeholder="${esc(ph)}" value="${esc(RD[k] || '')}"></label>`;
  const V = s.vid || {}, F = (k, label, ph, w) => `<label class="rf${w ? ' ' + w : ''}"><span>${label}</span><input class="inp" data-f="${k}" autocomplete="off" placeholder="${ph}" value="${esc(V[k.slice(4)] || '')}"></label>`;
  const some = (...x) => x.some(v => String(v || '').trim()) ? ' open' : '';
  sec('rep', 'Отчёт для Claude', 'отправить', `<p class="mute">Заполни, что было сегодня, нажми «Скопировать» и пришли мне в чат. Я разберу ошибки, и следующий модуль соберу из них.</p>
    <h3>Время</h3>
    <div class="trrow"><label class="mute" style="white-space:nowrap" for="min">Минут за день</label><input class="inp" id="min" inputmode="numeric" style="max-width:110px" value="${esc(s.min)}" placeholder="${factMin(d.date) ? 'из плана: ' + factMin(d.date) : 'напр. 80'}"><span class="mute" id="minhint"></span></div>
    <details class="rfd"${some(...Object.values(V))}><summary>Видео <span class="mute">· если смотрел</span></summary>
    <div class="rfs">${F('vid.what', 'Что смотрел', 'напр. Infinity Train', 'wide')}${F('vid.ep', 'Серия и минута сцены', 'напр. 2 серия, 4:10–7:30')}${F('vid.p1', 'Понял с 1-го раза, %', 'напр. 50')}${F('vid.p2', 'С последнего раза, %', 'напр. 90')}${F('vid.ear', '«Ухо»: знал, но не узнал', 'напр. 12')}${F('vid.word', '«Слово»: не знал', 'напр. 5')}</div>
    <label class="rf wide"><span>Фразы из видео (по одной на строку, можно с репликой целиком)</span><textarea class="ta" data-f="vid.phr" rows="3" placeholder="напр. What a nice way to spend our last day">${esc(V.phr || '')}</textarea></label>
    <label class="rf wide"><span>Что не расслышал и как это звучало</span><input class="inp" data-f="vid.miss" autocomplete="off" placeholder="напр. won't have → «вон афте»" value="${esc(V.miss || '')}"></label>
    </details><details class="rfd"${some(s.read, ...Object.values(RD))}><summary>Чтение <span class="mute">· если читал</span></summary>
    <div class="rfs">${R('book', 'Книга', readingNow()[0] ? readingNow()[0].title : 'напр. The Elephant Man', 'wide')}${R('where', 'Где остановился', 'напр. глава 3, с. 18')}${R('pages', 'Страниц сегодня', 'напр. 8')}</div>
    <label class="rf wide"><span>Как шло (легко / трудно, что непонятно)</span><input class="inp" id="read" autocomplete="off" placeholder="напр. легко, 3 новых слова: …" value="${esc(s.read || '')}"></label>
    </details>
    <h3>Трудно / заметки</h3>
    <textarea class="ta" id="hard" rows="3" placeholder="Что было трудно? Что пропустил и почему? Вопросы ко мне (можно по-русски)">${esc(s.hard)}</textarea>
    <div class="miss" id="miss" aria-live="polite"></div>
    <div class="btns"><button class="btn" id="copy">Скопировать отчёт</button><button class="btn alt" id="done">${s.done ? '✓ Модуль сделан' : 'Отметить модуль сделанным'}</button></div><p class="mute" id="copied" aria-live="polite"></p>`);

  const [y, m] = id.split('-');
  show(`<p class="mute">${dayName(d.date)} ${y} · модуль дня${TYPE[d.type] ? ' · ' + TYPE[d.type] : ''}</p><h1>${esc(d.title)}</h1><p class="mute">${esc(d.focus)}</p>
    <div class="dprog" id="dprog"></div>
    <nav class="toc">${parts.map((p, i) => `<a href="javascript:void 0" data-to="s-${p.key}"><span>${i + 1}</span>${p.title.replace(/<[^>]+>/g, '')}</a>`).join('')}</nav>${parts.map(p => p.html).join('')}`,
    H([`#/days/${y}`, y], [`#/days/${y}/${m}`, monName(y, m)], dayName(d.date)));
  const go = key => { const el = document.getElementById('s-' + key); if (!el) return; el.classList.add('open'); const st = el.querySelector(':scope > h2 .st'); if (st && el.classList.contains('dn')) st.setAttribute('aria-expanded', 'true'); el.scrollIntoView({ behavior: 'smooth' }); };
  document.querySelectorAll('[data-to]').forEach(a => a.onclick = () => go(a.dataset.to.slice(2)));
  const mk = parts.filter(p => p.mk);
  const paintMarks = () => {
    mk.forEach(p => {
      const on = !!marks[p.key], el = document.getElementById('s-' + p.key), b = el.querySelector('.secdone');
      el.classList.toggle('dn', on); b.setAttribute('aria-pressed', on); const st = el.querySelector(':scope > h2 .st'); st.disabled = !on; if (on) st.setAttribute('aria-expanded', el.classList.contains('open')); else st.removeAttribute('aria-expanded');
      const t = document.querySelector(`[data-to="s-${p.key}"]`); if (t) t.classList.toggle('ok', on);
    });
    const k = mk.filter(p => marks[p.key]).length, next = mk.find(p => !marks[p.key]), box = document.getElementById('dprog');
    box.innerHTML = `<div class="dpbar" role="progressbar" aria-valuemin="0" aria-valuemax="${mk.length}" aria-valuenow="${k}" aria-label="Разделов сделано"><i style="width:${k / mk.length * 100}%"></i></div>
      <div class="dprow"><span class="mute">Сделано разделов: <b>${k} из ${mk.length}</b></span>${next ? `<button type="button" class="btn sm" id="dnext">Продолжить: ${parts.indexOf(next) + 1}. ${next.title.replace(/<[^>]+>/g, '')} →</button>` : `<button type="button" class="btn sm" id="dnext">Все разделы сделаны: к отчёту →</button>`}</div>`;
    document.getElementById('dnext').onclick = () => go(next ? next.key : 'rep');
  };
  const setMark = (key, on) => { marks[key] = on; if (!on) delete marks[key]; save(); paintMarks(); };
  document.querySelectorAll('[data-sd]').forEach(b => b.onclick = e => { e.stopPropagation(); const key = b.dataset.sd, on = !marks[key]; setMark(key, on); const el = document.getElementById('s-' + key); el.classList.remove('open'); paintMarks(); if (on) { const i = mk.findIndex(p => p.key === key), nx = mk.slice(i + 1).find(p => !marks[p.key]) || mk.find(p => !marks[p.key]); if (nx) go(nx.key); } });
  /* свёрнутый раздел раскрывается кликом по шапке */
  document.querySelectorAll('.sec > h2 .st').forEach(t => t.onclick = () => { const el = t.closest('.sec'); if (!el.classList.contains('dn')) return; el.classList.toggle('open'); t.setAttribute('aria-expanded', el.classList.contains('open')); });
  paintMarks();
  { const en = document.getElementById('ven'), ru = document.getElementById('vru'), src = document.getElementById('vsrc'), msg = document.getElementById('vmsg');
    const add = () => { const e = addWord(en.value, ru.value, src.value, id, document.getElementById('vtag').value); if (e) { msg.textContent = e; return; } msg.textContent = `Добавлено: ${en.value.trim()}. Уже в тренажёре.`; en.value = ru.value = ''; en.focus(); };
    if (en) { document.getElementById('vgo').onclick = add; [en, ru, src].forEach(x => x.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }); } }
  /* разминка и перевод отмечаются сами, когда проверено каждое предложение */
  const autoMark = () => ['wu', 'tr', 'eo'].forEach(key => { const items = key === 'wu' ? (d.warmup || []).concat(d._rep || []) : key === 'eo' ? d._eod : d.translate; const bb = key === 'wu' ? Object.assign({}, s.wu, ...Object.entries(s.rp || {}).map(([j, v]) => ({ [(d.warmup || []).length + +j]: v }))) : null; if (!items || !items.length || marks[key]) return; const b = bb || s[key] || {}; if (items.every((_, i) => b[i] && b[i].ok != null)) { const el = document.getElementById('s-' + key); el.classList.add('open'); setMark(key, true); } });
  const ownMin = () => { const n = parseInt(s.min); return isNaN(n) ? null : n; }, minutes = () => ownMin() ?? factMin(d.date);
  /* чего не хватает в отчёте: показываем до копирования, копировать всё равно можно */
  const missing = () => {
    const r = [], cnt = (items, b) => (items || []).filter((_, i) => ((b || {})[i] || {}).ok != null).length, blank = x => !String(x ?? '').trim();
    if (!minutes() && ownMin() !== 0) r.push('минуты за день (впиши здесь или в плане на главной)');
    if (d._eod && cnt(d._eod, s.eo) < 1) r.push('ошибка дня');
    if (d._rep && cnt(d._rep, s.rp) < d._rep.length) r.push(`повтор своих ошибок: ${cnt(d._rep, s.rp)} из ${d._rep.length}`);
    if (d.warmup && d.warmup.length && cnt(d.warmup, s.wu) < d.warmup.length) r.push(`разминка: ${cnt(d.warmup, s.wu)} из ${d.warmup.length}`);
    if (d.quiz && d.quiz.length && Object.keys(s.qz || {}).length < d.quiz.length) r.push(`тест дня: ${Object.keys(s.qz || {}).length} из ${d.quiz.length}`);
    if (d.translate && d.translate.length && cnt(d.translate, s.tr) < d.translate.length) r.push(`перевод: ${cnt(d.translate, s.tr)} из ${d.translate.length}`);
    if (d.write && !(s.write || '').trim()) r.push('письмо Mr. X');
    if (d.speak && !(s.speak || '').trim()) r.push('говорение (диктовка)');
    (d.tasks || []).forEach((t, i) => { if (t.field && blank((s.tk || {})[i])) r.push('задание: ' + t.block); });
    if ((d.type === 'review' || d.retro) && RETRO_Q.some((_, i) => blank(((S.retro || {})[weekKey(d.date)] || {})[i]))) r.push('самоанализ недели (на странице «План недели»)');
    const v = s.vid || {}; if (!blank(v.what) && (blank(v.ear) || blank(v.word))) r.push('видео: «ухо» и «слово»');
    if (!blank(v.what) && blank(v.ep)) r.push('видео: серия');
    const rd = s.rd || {}; if ((!blank(rd.book) || !blank(s.read) || !blank(rd.pages)) && blank(rd.where)) r.push('чтение: где остановился');
    return r;
  };
  const paintMiss = () => {
    const r = missing(), box = document.getElementById('miss'), f = factMin(d.date), mh = document.getElementById('minhint');
    box.innerHTML = r.length ? `<b>Не заполнено:</b> ${r.map(esc).join(' · ')}` : '<b>Всё заполнено.</b> Можно копировать.';
    box.className = 'miss ' + (r.length ? 'warn' : 'ok');
    mh.textContent = f ? `в плане на главной: ${f} мин${ownMin() != null && ownMin() !== f ? ', в отчёт пойдёт число отсюда' : ''}` : 'в плане на главной минут нет';
  };
  ['speak', 'write', 'hard', 'min', 'read'].forEach(k => { const el = document.getElementById(k); if (el) el.oninput = () => { s[k] = el.value; save(); paintMiss(); }; });
  document.querySelectorAll('[data-tk]').forEach(el => el.oninput = () => { (s.tk || (s.tk = {}))[el.dataset.tk] = el.value; save(); paintMiss(); });
  document.querySelectorAll('[data-rd]').forEach(el => el.oninput = () => { (s.rd || (s.rd = {}))[el.dataset.rd] = el.value; save(); paintMiss(); });
  document.querySelectorAll('[data-f]').forEach(el => el.oninput = () => { const v = s.vid || (s.vid = {}); v[el.dataset.f.slice(4)] = el.value; save(); paintMiss(); });
  paintMiss();
  wireTr(d, s, () => { autoMark(); paintMiss(); });
  if (d.quiz && d.quiz.length) wireQuiz(d, s, () => { if (!marks.qz && d.quiz.every((_, i) => s.qz[i])) { document.getElementById('s-qz').classList.add('open'); setMark('qz', true); } paintMiss(); });
  /* сразу к месту: #/day/id/tk2 = задание блока №2, #/day/id/next = первый несделанный раздел, иначе раздел по ключу */
  if (to) { const m = /^tk(\d+)$/.exec(to);
    if (to === 'next') { const nx = mk.find(p => !marks[p.key]); go(nx ? nx.key : 'rep'); }
    else if (m) { go('tk'); const el = document.getElementById('tk-' + m[1]); if (el) { el.classList.add('hl'); setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); setTimeout(() => el.classList.remove('hl'), 2500); } }
    else go(to === 'ph' && phInVw ? 'vw' : to); }
  trackTime(id, s);
  document.getElementById('done').onclick = e => { s.done = !s.done; save(); e.target.textContent = s.done ? '✓ Модуль сделан' : 'Отметить модуль сделанным'; };
  document.getElementById('copy').onclick = () => {
    /* тесты: лучший результат + все попытки с начала периода и вопросы, где ошибся */
    const from = prevCopy(id, s), runs = key => { const rr = testRuns(key, from); return rr.length ? `
   попыток за день: ${rr.length} (${rr.map(r => r.p + '%').join(' → ')})${rr.some(r => r.bad.length) ? `
   вопросы с ошибкой: ${[...new Set(rr.flatMap(r => r.bad))].join(' | ')}` : ''}` : ''; };
    const tests = (d.related || []).filter(r => r.includes('/')).map(r => { const [tid, mid] = r.split('/'), t = topicEntry(tid); if (t && mid === 'exam') return `${t.title} / ЭКЗАМЕН: ${S.tests.exam[tid] == null ? 'не сдавал' : 'лучший ' + S.tests.exam[tid] + '%'}${runs(tid + '/exam')}`; const mm = t && t.modules.find(x => x.id === mid); return mm ? `${t.title} / ${plain(mm.title)}: ${modScore(tid, mid) == null ? 'не проходил' : 'лучший ' + modScore(tid, mid) + '%'}${runs(r)}` : ''; }).filter(Boolean).join('\n');
    const v = s.vid || {}, q = x => String(x ?? '').trim().replace(/%$/, '') || '?';
    const vid = ['what', 'ep', 'p1', 'p2', 'ear', 'word', 'phr', 'miss'].some(k => String(v[k] || '').trim()) ? `\n\n--- Видео ---\nЧто: ${q(v.what)} · серия: ${q(v.ep)}\nПонимание: ${q(v.p1)}% → ${q(v.p2)}%\nУхо ${q(v.ear)} / слово ${q(v.word)}${v.miss ? `\nНе расслышал: ${v.miss}` : ''}${v.phr ? `\nФразы:\n${v.phr.split('\n').map(x => x.trim()).filter(Boolean).map(x => '  ' + x).join('\n')}` : ''}` : '';
    const rd = s.rd || {}, read = s.read || rd.book || rd.where || rd.pages ? `\n\n--- Чтение ---\nКнига: ${q(rd.book || (readingNow()[0] || {}).title)}\nГде остановился: ${q(rd.where)}\nСтраниц: ${q(rd.pages)}${s.read ? `\nКак шло: ${s.read}` : ''}` : '', miss = missing();
    s.copiedAt = Date.now(); save();
    const tk = (d.tasks || []).map((t, i) => t.field ? `[${t.block}]\n${((s.tk || {})[i] || '').trim() || '—'}` : '').filter(Boolean).join('\n\n');
    const R = (S.retro || {})[weekKey(d.date)] || {}, retro = d.type === 'review' || d.retro ? `\n\n--- Самоанализ недели ---\n${RETRO_Q.map((q, i) => `${i + 1}. ${q}\n   ${(R[i] || '').trim() || '—'}`).join('\n')}` : '';
    const txt = `=== Модуль дня ${d.date} · ${d.title} ===\nМинут всего: ${minutes() || (ownMin() === 0 ? 0 : '?')}${ownMin() == null && factMin(d.date) ? ' (из плана)' : ''}\n` +
      (d._eod ? `\n--- Ошибка дня (из ${d._eod[0].from}) ---\nТогда: ${d._eod[0].bad}\n${trReport(d._eod, s.eo)}\n` : '') +
      (d.warmup && d.warmup.length ? `\n--- Разминка ---\n${trReport(d.warmup, s.wu)}\n` : '') +
      (d._rep ? `\n--- Повтор своих ошибок (3+ дня) ---\n${d._rep.map((e, i) => `${i + 1}) ${e.from}, тогда: ${e.bad}`).join('\n')}\n${trReport(d._rep, s.rp)}\n` : '') +
      (d.translate && d.translate.length ? `\n--- Перевод ---\n${trReport(d.translate, s.tr)}\n` : '') + (d.quiz && d.quiz.length ? `\n--- Тест дня ---\n${qzReport(d.quiz, s.qz)}\n` : '') + `\n--- Тесты ---\n${tests || '—'}${d.write || s.write ? `\n\n--- Письмо${d.letter ? ' (ответ ' + d.letter.from + ')' : ''} ---\n${s.write || '—'}` : ''}${d.speak || s.speak ? `\n\n--- Говорение (диктовка) ---\n${s.speak || '—'}` : ''}${tk ? `\n\n--- Задания блоков ---\n${tk}` : ''}${vid}${read}${retro}\n\n--- Трудно / заметки ---\n${s.hard || '—'}\n\n${srsReport(prevCopy(id, s))}\n\n${vocabReport(prevCopy(id, s))}\n\n${wordsReport(prevCopy(id, s))}\n\n${timeReport(d, s)}` + (planReport(d.date) ? `\n\n${planReport(d.date)}` : '') + (miss.length ? `\n\nНе заполнено: ${miss.join('; ')}` : '');
    copyText(txt, document.getElementById('copied'));
  };
}

export function register() {
  route(/^days$/, () => archive());
  route(/^days\/(\d{4})$/, y => archive(y));
  route(/^days\/(\d{4})\/(\d{2})$/, month);
  route(/^days\/(\d{4})-(\d{2})$/, (y, m) => redirect(`#/days/${y}/${m}`)); // старые ссылки
  route(/^day\/(\d{4}-\d{2}-\d{2})$/, id => dayPage(id));
  route(/^day\/(\d{4}-\d{2}-\d{2})\/(\w+)$/, (id, to) => dayPage(id, to)); // сразу к разделу: #/day/2026-11-29/tk
  route(/^day$/, () => latest() ? redirect('#/day/' + latest().id) : archive());
}
