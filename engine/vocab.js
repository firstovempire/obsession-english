/* Тренажёр слов (#/vocab): два направления, «легко / не угадал», отдых для угаданных, «гонять» не угаданные.
   Логика сроков в vocab-core.js. Здесь: какие слова есть, хранилище, экраны, отчёт.
   Слова = CAT.words (поле vocab в модулях дня) + свои слова S.words (страница «Мои слова», модуль дня).
   Прогресс: S.vocab[en] = {er, re, t}; журнал ответов S.vlog[время] = {e, d, g, c, up} (60 дней). */
import { S, save, CAT, DAY, today, iso, route, show, crumbs, esc, say, sayBtns, wireCommon, diff, plural, dayName } from './core.js';
import { grade, unlockRe, check, todayQueue, missedList, hardList, status, isKnown, session, fresh, NEW_DAY, STREAK } from './vocab-core.js';

const V = () => S.vocab || (S.vocab = {});
/* все слова: из модулей и свои. Свои с теми же en перекрываются словами модуля */
export function wordMap() {
  const m = new Map();
  for (const [en, w] of Object.entries(S.words || {})) m.set(en, { en, ru: w.ru, src: w.src || 'Мои слова', day: w.day || '', own: 1 });
  for (const w of (CAT && CAT.words) || []) m.set(w.en, w);
  return m;
}
/* слово попадает в тренажёр, когда его день наступил или модуль этого дня уже открыт (учебный день часто впереди календаря) */
export function enrollWords() {
  const t = iso(new Date()), v = V(); let ch = false;
  for (const w of wordMap().values()) if (!v[w.en] && (w.own || !w.day || w.day <= t || S.days[w.day])) { v[w.en] = { er: fresh(today()), t: Date.now() }; ch = true; }
  if (ch) save();
}
const live = list => { const m = wordMap(); return list.filter(x => m.has(x.en)); };
export const dueCount = () => { enrollWords(); return live(todayQueue(V(), today())).length; };

function answer(en, d, easy) {
  const e = V()[en], r = e && e[d]; if (!r) return { counted: false, up: 0 };
  const res = grade(r, easy, Date.now(), today());
  if (d === 'er' && easy) unlockRe(e, today());
  const L = S.vlog || (S.vlog = {}), now = Date.now(), old = now - 60 * DAY;
  for (const k in L) if (+k < old) delete L[k];
  let k = now; while (L[k]) k++;
  L[k] = { e: en, d, g: easy ? 1 : 0, c: res.counted ? 1 : 0, ...(res.up ? { up: 1 } : {}) };
  save(); return res;
}

/* ---------- экраны ---------- */
const ST = { new: ['новое', ''], learning: ['учу', 'mid'], rest: ['на отдыхе', 'ok'], learned: ['выучено', 'ok'] };
const cr = last => crumbs(['#/', 'Главная'], last ? ['#/vocab', 'Слова'] : 'Слова', ...(last ? [last] : []));
function counts() {
  const v = V(), all = Object.keys(v).filter(en => wordMap().has(en)), by = s => all.filter(en => status(v[en]) === s).length;
  return { all: all.length, due: live(todayQueue(v, today())).length, miss: live(missedList(v)).length, hard: live(hardList(v)).length, rest: by('rest'), learned: by('learned'), learning: by('learning'), fresh: by('new') };
}
function home() {
  enrollWords(); const c = counts();
  show(`<h1>Слова</h1>
  <p class="mute">Каждое слово в двух направлениях. <b>Узнаю</b>: видишь английское, вспоминаешь перевод. <b>Пишу</b>: видишь русское, пишешь английское; открывается после первого «легко» в «узнаю». ${STREAK} раза подряд «легко» в разные дни → слово уходит на отдых на 14 дней, потом на 45, потом считается выученным. Промах возвращает его в начало.</p>
  <div class="kpis">
    <div class="kpi"><small class="mute">На сегодня</small><b>${c.due}</b><small class="mute">новых не больше ${NEW_DAY} в день</small></div>
    <div class="kpi"><small class="mute">Не угаданные</small><b>${c.miss}</b><small class="mute">гонять сколько хочешь</small></div>
    <div class="kpi"><small class="mute">Учу · на отдыхе</small><b>${c.learning + c.fresh} · ${c.rest}</b><small class="mute">из ${c.all} слов</small></div>
    <div class="kpi"><small class="mute">Выучено</small><b>${c.learned}</b><small class="mute">держится полгода</small></div>
  </div>
  <div class="btns">${c.due ? `<a class="btn" href="#/vocab/go">Начать: ${c.due}</a>` : '<span class="badge ok">норма на сегодня сделана</span>'}
    ${c.miss ? `<a class="btn alt" href="#/vocab/miss">Гонять не угаданные: ${c.miss}</a>` : ''}${c.hard ? `<a class="btn alt" href="#/vocab/hard">Трудные: ${c.hard}</a>` : ''}<a class="btn alt" href="#/vocab/all">Все слова</a></div>
  <p class="mute">Засчитывается первый ответ слова за день. «Гонять» можно сколько угодно: до завтра сроки от этого не сдвинутся, но память закрепится. Своё слово из книги или видео добавь в модуле дня или на странице <a href="#/words">Мои слова</a>.</p>`, cr());
}

const MODE = {
  go: { t: 'Норма на сегодня', need: 1, list: () => todayQueue(V(), today()) },
  miss: { t: 'Не угаданные', need: 2, list: () => missedList(V()) },
  hard: { t: 'Трудные', need: 2, list: () => hardList(V()) },
};
function run(mode) {
  enrollWords(); const M = MODE[mode], m = wordMap();
  const items = live(M.list()).sort(() => Math.random() - .5), ses = session(items, M.need), tot = [0, 0], ups = [];
  if (!items.length) return home();
  const crumb = cr(M.t);
  function next() {
    const c = ses.next();
    if (!c) {
      show(`<h1>${M.t}: готово</h1><p class="mute">Ответов: ${ses.answers()}. Легко ${tot[1]} · не угадал ${tot[0]}.${ups.length ? ` Ушли на отдых или выучены: <b>${ups.map(esc).join(', ')}</b>.` : ''}</p>
        <div class="btns"><a class="btn" href="#/vocab">К словам</a>${live(missedList(V())).length && mode !== 'miss' ? `<a class="btn alt" href="#/vocab/miss">Гонять не угаданные</a>` : ''}</div>`, crumb);
      return;
    }
    const w = m.get(c.en), re = c.d === 're';
    show(`<div class="meta"><span>Осталось: ${ses.left()}</span><span>${re ? 'Пишу по-английски' : 'Узнаю'}</span><span class="mute">${esc(w.src || '')}</span></div>
      <div class="bar"><i style="width:${ses.answers() / (ses.answers() + ses.left()) * 100}%"></i></div>
      ${re ? `<p class="mute">Напиши по-английски:</p><p class="q">${esc(w.ru)}</p><div class="trrow"><input class="inp" id="vi" autocomplete="off" spellcheck="false" placeholder="Enter = проверить"><button class="btn" id="vr">Проверить</button></div>`
        : `<p class="mute">Что значит? Вспомни перевод про себя:</p><p class="q">${esc(w.en)} ${sayBtns(w.en)}</p><div class="btns"><button class="btn" id="vr">Показать (Enter)</button></div>`}
      <div id="vfb"></div>`, crumb);
    if (!re) say(w.en);
    const inp = document.getElementById('vi'), fb = document.getElementById('vfb'); if (inp) inp.focus();
    const reveal = () => {
      const v = inp ? inp.value.trim() : '', ok = re && check(v, w);
      if (inp) inp.disabled = true; document.getElementById('vr').remove(); if (re) say(w.en);
      fb.innerHTML = `<div class="why ${ok ? 'ok' : ''}"><b class="h">${re ? (ok ? 'Верно' : 'Ответ') : 'Перевод'}</b>
        <p class="df">${re ? (v && !ok ? diff(v, w.en) : esc(w.en)) : `<b>${esc(w.ru)}</b>`}</p>${w.ex ? `<p class="mute">${esc(w.ex)}</p>` : ''}${re ? sayBtns(w.en) : ''}</div>
        <p class="mute">${re ? (ok ? 'Написал точно. ' : v ? 'Опечатка в одну букву, а слово ты знал? Тогда честно «легко». ' : '') : 'Вспомнил до того, как открыл? '}Клавиши 1 и 2.</p>
        <div class="btns g2"><button class="btn alt g" data-g="0">1 · Не угадал</button><button class="btn g" data-g="1">2 · Легко</button></div>`;
      wireCommon(fb);
      const go = easy => { document.onkeydown = null; const r = answer(c.en, c.d, easy); tot[easy ? 1 : 0]++; if (r.up) ups.push(w.en); ses.answer(easy); next(); };
      fb.querySelectorAll('.g').forEach(b => b.onclick = () => go(b.dataset.g === '1'));
      setTimeout(() => { document.onkeydown = e => { if (e.key === '1' || e.key === '2') { e.preventDefault(); go(e.key === '2'); } }; }, 0);
    };
    document.getElementById('vr').onclick = reveal;
    if (inp) inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); reveal(); } };
    else document.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } };
  }
  next();
}

function all() {
  enrollWords(); const v = V(), rows = [...wordMap().values()].filter(w => v[w.en]).sort((a, b) => (v[b.en].t || 0) - (v[a.en].t || 0));
  const dir = r => !r ? '<span class="mute">закрыто</span>' : !r.n ? 'новое' : r.lv === 0 ? `учу ${r.k}/${STREAK}` : r.lv === 3 ? 'выучено' : `отдых до ${dayName(iso(new Date(r.due)))}`;
  show(`<h1>Все слова</h1><p class="mute">Всего ${rows.length}. Узнаю / пишу, сколько раз не угадал.</p><table class="ex">${rows.map(w => { const e = v[w.en], [t, c] = ST[status(e)];
    return `<tr><td><b>${esc(w.en)}</b><small class="mute">${esc(w.ru)} · ${esc(w.src || '')}</small></td><td style="white-space:nowrap"><small>${dir(e.er)} · ${dir(e.re)}${(e.er.l || 0) + ((e.re || {}).l || 0) ? ` · промахов ${(e.er.l || 0) + ((e.re || {}).l || 0)}` : ''}</small></td><td style="width:1%"><span class="pill ${c}">${t}</span></td></tr>`; }).join('')}</table>`, cr('все слова'));
}

/* ---------- для других страниц ---------- */
export const knownWords = () => { const v = V(); return Object.keys(v).filter(en => isKnown(v[en])); };
export const learningWords = () => { const v = V(); return Object.keys(v).filter(en => !isKnown(v[en])); };
/* отчёт: первые ответы за день (засчитанные) с прошлого отчёта */
export function vocabReport(from) {
  const L = S.vlog || {}, ent = Object.keys(L).map(Number).filter(t => t > from).sort((a, b) => a - b).map(t => L[t]);
  const c = counts(); if (!ent.length) return `--- Тренажёр слов ---\nНе занимался. На сегодня: ${c.due}, не угаданных: ${c.miss}`;
  const first = ent.filter(x => x.c), by = d => { const a = first.filter(x => x.d === d); return `${a.filter(x => x.g).length} из ${a.length}`; };
  const miss = [...new Set(first.filter(x => !x.g).map(x => x.e + (x.d === 're' ? ' (пишу)' : '')))], up = [...new Set(ent.filter(x => x.up).map(x => x.e))];
  const neu = Object.values(V()).filter(e => e.er.first > from).length;
  return `--- Тренажёр слов ---\nОтветов: ${ent.length} (засчитано ${first.length}), новых слов: ${neu}\nС первого раза: узнаю ${by('er')} · пишу ${by('re')}` +
    (miss.length ? `\nНе угадал: ${miss.join(' | ')}` : '') + (up.length ? `\nУшли на отдых или выучены: ${up.join(', ')}` : '') +
    `\nСейчас: учу ${c.learning + c.fresh}, на отдыхе ${c.rest}, выучено ${c.learned}, не угаданных ${c.miss}`;
}

export function register() {
  route(/^vocab$/, home);
  route(/^vocab\/(go|miss|hard)$/, run);
  route(/^vocab\/all$/, all);
}
