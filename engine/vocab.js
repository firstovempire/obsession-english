/* Тренажёр слов (#/vocab): два направления, «легко / не угадал», отдых для угаданных, «гонять» не угаданные.
   Логика сроков в vocab-core.js. Здесь: какие слова есть, хранилище, экраны, отчёт.
   Слова = CAT.words (поле vocab в модулях дня) + свои слова S.words (вкладка «Словарь», модуль дня).
   Список всех слов живёт в «Словаре» (words.js), коллекции и направление — в блоке «Свой набор» на «Тренировке».
   Прогресс: S.vocab[en] = {er, re, t}; журнал ответов S.vlog[время] = {e, d, g, c, up} (60 дней). */
import { S, save, CAT, DAY, today, iso, route, show, crumbs, esc, say, sayBtns, wireCommon, diff, plural, dayName, monName, redirect, refreshNav, rerender } from './core.js';
import { grade, unlockRe, check, todayQueue, missedList, hardList, status, isKnown, session, fresh, STREAK, swipe, tilt, glow, SWIPE, collections, monthReviewDue, pickRandom, trackWord, suggest, withDir, VDIRS, shuffle, MISS_OUT, sessionMisses, normQueue, latestWords, normSize, MORE, posLabel } from './vocab-core.js';
import { vocabMin } from './method.js';

const V = () => S.vocab || (S.vocab = {});
/* все слова: из модулей и свои. Свои с теми же en перекрываются словами модуля */
export function wordMap() {
  const m = new Map();
  for (const [en, w] of Object.entries(S.words || {})) m.set(en, { en, ru: w.ru, src: w.src || 'Мои слова', day: w.day || '', own: 1, ...(w.tag ? { tag: w.tag } : {}) });
  for (const w of (CAT && CAT.words) || []) m.set(w.en, w);
  return m;
}
const isOpen = day => day <= iso(new Date()) || !!S.days[day];
/* слово попадает в тренажёр, когда его день наступил или модуль этого дня уже открыт (учебный день часто впереди календаря) */
export function enrollWords() {
  const v = V(); let ch = false;
  for (const w of wordMap().values()) if (!v[w.en] && (w.own || !w.day || isOpen(w.day))) { v[w.en] = { er: fresh(today()), t: Date.now(), ...(w.ph ? { p: 1 } : {}) }; ch = true; }
  if (ch) save();
}
const live = list => { const m = wordMap(); return list.filter(x => m.has(x.en)); };
/* норма слов на сегодня: по минутам «Слов» в плане дня, «ещё» добавляет MORE только до перезагрузки страницы */
let extra = 0;
const latest = (m = wordMap()) => latestWords([...m.values()], isOpen);
const norm = () => { const m = wordMap(); return normQueue(V(), today(), normSize(vocabMin()) + extra, en => m.has(en), latest(m)); }; // карта слов одна на весь подсчёт
const waiting = () => { const n = new Set(norm().map(x => x.en + '|' + x.d)); return live(todayQueue(V(), today(), latest())).filter(x => !n.has(x.en + '|' + x.d)).length; };
export const dueCount = () => { enrollWords(); return norm().length; };

function answer(en, d, easy, drill, both) {
  const e = V()[en]; if (!e) return { counted: false, up: 0 };
  if (d === 're' && !e.re && !e.p) e.re = fresh(today()); // «Рус → англ» выбран сам: «пишу» у слова открывается сразу
  const r = e[d], res = r ? grade(r, easy, Date.now(), today()) : { counted: false, up: 0 }; // фраза без «пишу»: сроки не двигаем
  trackWord(e, d, easy, Date.now(), { day: today(), drill, both });
  if (d === 'er' && easy) unlockRe(e, today());
  const L = S.vlog || (S.vlog = {}), now = Date.now(), old = now - 60 * DAY;
  for (const k in L) if (+k < old) delete L[k];
  let k = now; while (L[k]) k++;
  L[k] = { e: en, d, g: easy ? 1 : 0, c: res.counted ? 1 : 0, ...(res.up ? { up: 1 } : {}) };
  save(); return res;
}

/* ---------- экраны ---------- */
/* итог сессии: какие слова не угадал. Они остаются в «не угаданных» до «гонять» */
const missHtml = (list, m) => list.length ? `<h3>Не угадал: ${list.length}</h3><table class="ex">${list.map(en => { const w = m.get(en) || { en, ru: '' }; return `<tr><td><b>${esc(w.en)}</b></td><td>${esc(w.ru)}</td></tr>`; }).join('')}</table><p class="mute">Они ждут в «Не угаданные» на «Тренировке». Уйдут оттуда после ${MISS_OUT} «угадал» подряд в этом режиме.</p>` : '';
const cr = last => crumbs(['#/', 'Главная'], last ? ['#/vocab', 'Слова'] : 'Слова', ...(last ? [last] : []));
/* ---------- вкладки раздела «Слова» ---------- */
export const vtabs = on => `<nav class="vtabs">${[['vocab', 'Тренировка'], ['vocab/play', 'Игры'], ['words', 'Словарь']].map(([h, t]) => `<a href="#/${h}" class="${on === h ? 'on' : ''}">${t}</a>`).join('')}</nav>`;

/* ---------- коллекции: день, неделя, месяц, тема, всё ---------- */
const enrolled = () => { const v = V(); return [...wordMap().values()].filter(w => v[w.en]); };
const plus6 = k => new Date(Date.parse(k + 'T00:00:00Z') + 6 * DAY).toISOString().slice(0, 10);
const KIND = {
  day: k => 'День: ' + dayName(k),
  week: k => `Неделя ${dayName(k)} – ${dayName(plus6(k))}`,
  month: k => monName(k.slice(0, 4), k.slice(5, 7)),
  tag: k => 'Тема: ' + k,
  all: () => 'Все слова и фразы',
  rand: k => 'Случайные: ' + k,
};
function setWords(kind, key) {
  const ws = enrolled(); if (kind === 'all') return ws.map(w => w.en);
  const C = collections(ws); return (C[kind] && C[kind].get(key)) || [];
}
/* повтор месяца: какой месяц пора повторить (первые 7 дней следующего), или null */
export function monthDue() { const C = collections(enrolled()); return monthReviewDue(iso(new Date()), S.vmonth, new Set(C.month.keys())); }
export function monthBanner() {
  const k = monthDue(); if (!k) return '';
  return `<div class="rule warn"><b>Повтор месяца: ${KIND.month(k)}</b>, ${plural(setWords('month', k).length, 'слово', 'слова', 'слов')}. Один раз прогони все слова и фразы месяца карточками. <a class="btn sm" href="#/vocab/set/month/${k}" style="margin-left:6px">Гонять</a></div>`;
}
/* «Свой набор»: направление, случайные, всё, месяцы и недели; дни и темы свёрнуты */
let setOpen = false;
function setHtml() {
  const v = V(), ws = enrolled(), C = collections(ws), ph = new Set(ws.filter(w => w.ph).map(w => w.en));
  const row = (kind, key, ens) => { const hold = ens.filter(en => ['rest', 'learned'].includes(status(v[en]))).length, p = ens.filter(en => ph.has(en)).length;
    return `<a class="row" href="#/vocab/set/${kind}/${encodeURIComponent(key)}"><span class="num">${ens.length}</span><span><b>${esc(KIND[kind](key))}</b><small>держится ${hold} из ${ens.length}${p ? ` · фраз ${p}` : ''}${kind === 'month' && (S.vmonth || {})[key] ? ` · повтор месяца сделан: ${S.vmonth[key].ok} из ${S.vmonth[key].n}` : ''}</small></span><span class="badge">Гонять →</span></a>`; };
  const rows = (kind, n) => [...C[kind]].slice(0, n).map(([k, ens]) => row(kind, k, ens)).join('');
  const more = (t, kind, n) => C[kind].size ? `<details><summary>${t}</summary><div class="list">${rows(kind, n)}</div></details>` : '';
  return `<details class="wkd vset" id="vset" ${setOpen ? 'open' : ''}><summary><b>Свой набор</b> <span class="mute">· случайные, неделя, месяц, тема</span></summary>
    <p class="mute">Гоняй сколько хочешь: слово уходит из прогона после двух «угадал» подряд.</p>
    ${dirBar()}
    <div class="vrrow"><span class="mute">Случайные:</span><input class="inp" id="rn" type="number" min="1" max="${ws.length}" inputmode="numeric" aria-label="Сколько случайных слов" value="${Math.min(S.vrand || 20, ws.length)}"><span class="mute">из ${ws.length}</span><button class="btn sm" id="rgo">Гонять</button></div>
    <div class="list">${row('all', 'все', ws.map(w => w.en))}${rows('month', 24)}${rows('week', 8)}</div>
    ${more('По дням', 'day', 14)}${more('По темам', 'tag', 99)}</details>`;
}
function wireSet() {
  const box = document.getElementById('vset'); if (!box) return;
  box.ontoggle = () => { setOpen = box.open; };
  document.querySelectorAll('[data-vd]').forEach(b => b.onclick = () => { S.vdir = b.dataset.vd; save(); rerender(); });
  const rn = document.getElementById('rn'), max = +rn.max;
  const go = () => { const n = Math.max(1, Math.min(max, Math.floor(+rn.value) || 20)); S.vrand = n; save(); location.hash = '#/vocab/set/rand/' + n; };
  document.getElementById('rgo').onclick = go;
  rn.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
}
/* старый адрес #/vocab/sets и «К наборам» после прогона: «Тренировка» с открытым «Своим набором» */
function sets() { setOpen = true; home(); }

/* направление для «гонять» (не угаданные, трудные, свой набор); дневная норма всегда вперемешку */
const VDIR_T = { mix: 'Вперемешку', er: 'Англ → рус', re: 'Рус → англ' };
const vdir = () => VDIRS.includes(S.vdir) ? S.vdir : 'mix';
const dirBar = () => `<div class="vrrow vdir"><span class="mute">Направление:</span>${VDIRS.map(k => `<button class="btn sm ${vdir() === k ? '' : 'alt'}" data-vd="${k}" aria-pressed="${vdir() === k}">${VDIR_T[k]}</button>`).join('')}</div>`;

function counts() {
  const v = V(), m = wordMap(), all = Object.keys(v).filter(en => m.has(en)), by = s => all.filter(en => status(v[en]) === s).length;
  return { all: all.length, due: norm().length, miss: live(missedList(v)).length, hard: live(hardList(v)).length, rest: by('rest'), learned: by('learned'), learning: by('learning'), fresh: by('new') };
}
/* одна строка счёта, одинаковая на «Тренировке» и в «Словаре» */
export function statLine() { const c = counts(); return `<p class="mute vstat">Всего <b>${c.all}</b> · учу <b>${c.learning + c.fresh}</b> · на отдыхе <b>${c.rest}</b> · выучено <b>${c.learned}</b></p>`; }
function home() {
  enrollWords(); const c = counts(), d = vdir();
  show(`${vtabs('vocab')}<h1>Тренировка</h1>${monthBanner()}
  <div class="btns">${c.due ? `<a class="btn" href="#/vocab/go">Начать: ${c.due}</a>` : '<span class="badge ok">✓ норма на сегодня сделана</span>'}
    ${c.miss ? `<a class="btn alt" href="#/vocab/miss">Не угаданные: ${c.miss}</a>` : ''}${c.hard ? `<a class="btn alt" href="#/vocab/hard">Трудные: ${c.hard}</a>` : ''}</div>
  ${d !== 'mix' && (c.miss || c.hard) ? `<p class="mute">«Не угаданные» и «Трудные» сейчас идут ${VDIR_T[d].toLowerCase()}. Поменять можно в «Своём наборе».</p>` : ''}
  <p class="mute">Норма дня: ${normSize(vocabMin())} карточек${vocabMin() ? ` на ${vocabMin()} мин по плану` : ''}. Остальные подождут, это не долг.</p>
  ${statLine()}
  ${c.all ? setHtml() : '<p>Пока пусто: слова появятся с модулем дня.</p>'}
  <details><summary>Как это работает</summary>
    <p><b>Узнаю</b>: видишь английское, вспоминаешь перевод. <b>Пишу</b>: видишь русское, пишешь английское. «Пишу» открывается после первого «угадал» в «узнаю». У фраз дня «пишу» нет.</p>
    <p><b>Отдых.</b> ${STREAK} раза подряд «угадал» в разные дни, и слово отдыхает 14 дней, потом 45, потом считается выученным. Промах возвращает его в начало. За день засчитывается только первый ответ.</p>
    <p><b>Не угаданные.</b> Слово уходит отсюда после ${MISS_OUT} «угадал» подряд. В день промаха считаются только ответы в «Не угаданных» и «Трудных», потом в любом режиме. Трудные: 3 промаха и больше за всё время.</p></details>`, cr());
  wireSet();
}

const MODE = {
  go: { t: 'Норма на сегодня', need: 1, list: norm },
  miss: { t: 'Не угаданные', need: MISS_OUT, list: () => missedList(V()) },
  hard: { t: 'Трудные', need: 2, list: () => hardList(V()) },
};
/* сессия карточками: тап или Enter переворачивает, после переворота свайп вправо = угадал, влево = не угадал.
   То же кнопками, стрелками ← → и клавишами 1 и 2. Логика жеста в vocab-core.js (swipe, tilt, glow). */
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
export const FLY_MS = 280;
function run(mode, kind, key) {
  enrollWords(); const m = wordMap();
  if (mode === 'set') key = decodeURIComponent(key || '');
  const M = mode === 'set' ? { t: KIND[kind](key), need: 2, month: kind === 'month' ? key : null,
    list: () => kind === 'rand' ? pickRandom(enrolled().map(w => w.en), +key).map(en => ({ en, d: V()[en].re ? 're' : 'er' }))
      : setWords(kind, key).flatMap(en => [{ en, d: 'er' }, ...(V()[en].re ? [{ en, d: 're' }] : [])]) } : MODE[mode];
  const items = shuffle(live(withDir(M.list(), mode === 'go' ? 'mix' : vdir()))), ses = session(items, M.need), tot = [0, 0], ups = [];
  const dir = mode === 'go' ? 'mix' : vdir(), drill = mode === 'miss' || mode === 'hard';
  if (!items.length) return mode === 'set' ? sets() : home();
  const firstTry = new Map(), log = []; // первый ответ карточки в этом прогоне — для итога повтора месяца
  const crumb = cr(M.t);
  function next() {
    document.onkeydown = null; refreshNav();
    const c = ses.next();
    if (!c) {
      let mres = '';
      if (M.month) { const ok = [...firstTry.values()].filter(Boolean).length; (S.vmonth || (S.vmonth = {}))[M.month] = { t: Date.now(), ok, n: firstTry.size }; save(); mres = `<div class="why ok"><b class="h">Повтор месяца засчитан</b>С первого раза: ${ok} из ${firstTry.size}.</div>`; }
      show(`<h1>${M.t}: готово</h1>${mres}<p class="mute">Ответов: ${ses.answers()}. Угадал ${tot[1]} · не угадал ${tot[0]}.${ups.length ? ` Ушли на отдых или выучены: <b>${ups.map(esc).join(', ')}</b>.` : ''}</p>${missHtml(sessionMisses(log), m)}
        <div class="btns"><a class="btn" href="#/vocab">К словам</a>${mode === 'go' && waiting() ? `<button class="btn alt" id="more">Есть силы: ещё ${Math.min(MORE, waiting())}</button>` : ''}${kind === 'rand' ? `<button class="btn alt" id="again">Ещё ${key} случайных</button>` : ''}${mode === 'set' ? '<a class="btn alt" href="#/vocab/sets">К наборам</a>' : ''}${live(missedList(V())).length && mode !== 'miss' ? `<a class="btn alt" href="#/vocab/miss">Не угаданные</a>` : ''}</div>`, crumb);
      const ag = document.getElementById('again'); if (ag) ag.onclick = () => run(mode, kind, key);
      const mb = document.getElementById('more'); if (mb) mb.onclick = () => { extra += MORE; run('go'); };
      return;
    }
    const w = m.get(c.en), re = c.d === 're', typed = re && !w.ph;
    show(`<div class="meta"><span>Осталось: ${ses.left()}</span><span>${re ? (w.ph ? 'Фраза: рус → англ' : 'Пишу по-английски') : w.ph ? 'Фраза' : 'Узнаю'}</span><span class="mute">${esc(w.src || '')}</span></div>
      <div class="bar"><i style="width:${ses.answers() / (ses.answers() + ses.left()) * 100}%"></i></div>
      <div class="vstage"><div class="vcard enter" id="vc">
        <div class="vin">
          <div class="vf vfront"><small class="mute">${typed ? 'Напиши по-английски' : re ? 'Скажи по-английски вслух' : w.ph ? 'Что значит фраза? Вспомни про себя' : 'Что значит? Вспомни про себя'}</small>
            <p class="vword${w.ph && !re ? ' ph' : ''}">${esc(re ? w.ru : w.en)}</p>${posLabel(w) ? `<small class="vpos">${posLabel(w)}</small>` : ''}${typed ? `<input class="inp" id="vi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Enter = проверить">` : re ? '' : `<span>${sayBtns(w.en)}</span>`}
            <small class="mute vtip">${typed ? 'Enter: проверить и перевернуть' : 'Нажми на карточку, чтобы перевернуть'}</small></div>
          <div class="vf vback" id="vback"></div>
        </div>
        <b class="vov ok" aria-hidden="true">✓</b><b class="vov no" aria-hidden="true">✗</b>
      </div></div>
      <div class="btns g2 vbtns" id="vb"><button class="btn" id="vr">Перевернуть (Enter)</button></div>`, crumb);
    if (!re) say(w.en);
    const card = document.getElementById('vc'), back = document.getElementById('vback'), vb = document.getElementById('vb'), inp = document.getElementById('vi');
    const ovOk = card.querySelector('.vov.ok'), ovNo = card.querySelector('.vov.no');
    let flipped = false, committing = false, hint = null; // hint — оценка сайта, её принимает Enter
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('enter')));
    if (inp) inp.focus();

    const flip = () => {
      if (flipped) return; flipped = true;
      const v = inp ? inp.value.trim() : '', ok = typed && check(v, w); hint = suggest(typed, ok);
      if (inp) { inp.disabled = true; inp.blur(); } if (re) say(w.en);
      back.className = `vf vback${typed ? (ok ? ' ok' : ' bad') : ''}`;
      back.innerHTML = `<small class="mute">${re ? (ok ? 'Верно' : 'Ответ') : esc(w.en)}</small>
        <p class="vword${w.ph ? ' ph' : ''}">${re ? (v && !ok ? diff(v, w.en) : esc(w.en)) : esc(w.ru)}</p>${posLabel(w) ? `<small class="vpos">${posLabel(w)}</small>` : ''}${re ? `<span>${sayBtns(w.en)}</span>` : ''}
        ${w.ex ? `<p class="vex">${esc(w.ex)}</p>` : ''}
        <small class="mute vtip">${typed && v && !ok ? 'Опечатка в одну букву, а слово знал? Тогда нажми →. ' : ''}${typed ? `Enter: ${ok ? 'угадал' : 'не угадал'} · ` : ''}→ угадал · ← не угадал</small>`;
      wireCommon(back);
      card.classList.add('flipped');
      vb.innerHTML = `<button class="btn ${hint === 0 ? '' : 'alt '}g" data-g="0">← Не угадал</button><button class="btn ${hint === 1 ? '' : 'alt '}g" data-g="1">Угадал →</button>`;
      vb.querySelectorAll('.g').forEach(b => b.onclick = () => commit(b.dataset.g === '1'));
    };
    const commit = easy => {
      if (!flipped || committing) return; committing = true;
      document.onkeydown = null;
      const r = answer(c.en, c.d, easy, drill, dir !== 'mix'); log.push({ en: c.en, easy }); tot[easy ? 1 : 0]++; const fk = c.en + '|' + c.d; if (!firstTry.has(fk)) firstTry.set(fk, easy); if (r.up) ups.push(w.en); ses.answer(easy);
      if (navigator.vibrate) try { navigator.vibrate(easy ? 12 : 20); } catch (e) { /* нет вибро */ }
      const ms = reduced() ? 0 : FLY_MS;
      card.classList.add('fly', easy ? 'go-ok' : 'go-no');
      card.style.transform = `translateX(${easy ? 130 : -130}%) rotate(${easy ? 18 : -18}deg)`;
      (easy ? ovOk : ovNo).style.opacity = 1;
      setTimeout(next, ms);
    };

    /* жест: тянем только перевёрнутую карточку; кнопки и поле ввода жест не начинают */
    let x0 = null, dx = 0, pid = null;
    const paint = d => {
      card.style.transform = d ? `translateX(${d}px) rotate(${tilt(d)}deg)` : '';
      const g = glow(d), s = .7 + .3 * g;
      ovOk.style.opacity = d > 0 ? g : 0; ovNo.style.opacity = d < 0 ? g : 0;
      ovOk.style.setProperty('--s', s); ovNo.style.setProperty('--s', s);
    };
    card.addEventListener('pointerdown', e => {
      if (committing || e.button > 0 || e.target.closest('button,input,a')) return;
      x0 = e.clientX; dx = 0; pid = e.pointerId; card.classList.add('drag');
      try { card.setPointerCapture(pid); } catch (err) { /* jsdom */ }
    });
    card.addEventListener('pointermove', e => {
      if (x0 === null || e.pointerId !== pid) return;
      dx = e.clientX - x0; if (flipped && Math.abs(dx) >= SWIPE.tap) paint(dx);
    });
    const end = e => {
      if (x0 === null || e.pointerId !== pid) return;
      x0 = null; card.classList.remove('drag');
      const r = e.type === 'pointercancel' ? null : swipe(dx, flipped);
      if (r === 'tap') flip(); else if (r) commit(r === 'ok'); else paint(0);
    };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
    card.addEventListener('touchmove', e => { if (x0 !== null && flipped) e.preventDefault(); }, { passive: false });

    document.getElementById('vr').onclick = flip;
    if (inp) inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); flip(); } };
    setTimeout(() => {
      document.onkeydown = e => {
        if (!document.body.contains(card)) { document.onkeydown = null; return; }
        if (e.target === inp && !flipped) return;
        if (!flipped && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(); }
        else if (flipped && e.key === 'Enter' && hint !== null && !e.repeat && !(e.target.closest && e.target.closest('button,a'))) { e.preventDefault(); commit(hint === 1); }
        else if (flipped && (e.key === 'ArrowRight' || e.key === '2')) { e.preventDefault(); commit(true); }
        else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) { e.preventDefault(); commit(false); }
      };
    }, 0);
  }
  next();
}

/* строки «Словаря»: все слова тренажёра, свежие сверху, со статусом и сроками обоих направлений */
const ST = { new: ['новое', ''], learning: ['учу', 'mid'], rest: ['на отдыхе', 'ok'], learned: ['выучено', 'ok'] };
export function wordRows() {
  enrollWords(); const v = V(), dir = r => !r ? 'закрыто' : !r.n ? 'новое' : r.lv === 0 ? `${r.k} из ${STREAK}` : r.lv === 3 ? 'выучено' : `отдых до ${dayName(iso(new Date(r.due)))}`;
  return enrolled().sort((a, b) => (v[b.en].t || 0) - (v[a.en].t || 0)).map(w => { const e = v[w.en], [t, c] = ST[status(e)], l = (e.er.l || 0) + ((e.re || {}).l || 0);
    return `<tr><td><b>${esc(w.en)}</b><small class="mute">${posLabel(w) ? posLabel(w) + ' · ' : ''}${esc(w.ru)}${w.src ? ' · ' + esc(w.src) : ''}</small></td><td style="width:1%;white-space:nowrap"><small class="mute">${t === ST.new[0] ? '' : `узнаю: ${dir(e.er)}${e.p ? '' : ` · пишу: ${dir(e.re)}`}${l ? ` · промахов ${l}` : ''}`}</small></td><td style="width:1%;white-space:nowrap"><span class="pill ${c}">${t}</span>${w.own ? ` <button class="ico" data-del="${esc(w.en)}" title="Удалить своё слово" aria-label="Удалить своё слово">✕</button>` : ''}</td></tr>`; });
}

/* ---------- игры (games.js) ---------- */
export const enrolledWords = () => { enrollWords(); return enrolled(); };
/* ответ в игре: сроки повторов не двигает, но промах ставит слово в «не угаданные», а угадывание помогает выйти.
   d: er — узнал английское, re — вспомнил английское сам (если «пишу» ещё закрыт, считаем в er) */
export function gameMark(en, d, ok) {
  const e = V()[en]; if (!e) return; trackWord(e, d, ok, Date.now(), { day: today(), drill: false }); save();
}
/* итог игры в журнал: S.games.log[время] = {m, n, miss: [en]}; рекорд — S.games.best[m]. Журнал хранится 60 дней */
export function gameLog(m, n, miss) {
  const G = S.games || (S.games = {}), L = G.log || (G.log = {}), now = Date.now(), old = now - 60 * DAY;
  for (const k in L) if (+k < old) delete L[k];
  L[now] = { m, n, miss: [...new Set(miss)] }; save();
}
const GAME_T = { pairs: 'пары', cloze: 'пропуск', letters: 'буквы', phrase: 'фраза', sprint: 'спринт' };
function gamesReport(from) {
  const ent = Object.entries((S.games || {}).log || {}).filter(([t]) => +t > from).map(([, x]) => x); if (!ent.length) return '';
  const by = {}; for (const x of ent) by[x.m] = (by[x.m] || 0) + 1;
  const miss = [...new Set(ent.flatMap(x => x.miss || []))];
  return `\nИгры: ${Object.entries(by).map(([m, n]) => `${GAME_T[m] || m} ×${n}`).join(', ')}${miss.length ? ` · ошибки: ${miss.join(' | ')}` : ''}`;
}

/* ---------- для других страниц ---------- */
export const knownWords = () => { const v = V(); return Object.keys(v).filter(en => isKnown(v[en])); };
export const learningWords = () => { const v = V(); return Object.keys(v).filter(en => !isKnown(v[en])); };
/* отчёт: первые ответы за день (засчитанные) с прошлого отчёта */
export function vocabReport(from) {
  const L = S.vlog || {}, ent = Object.keys(L).map(Number).filter(t => t > from).sort((a, b) => a - b).map(t => L[t]);
  const c = counts(); if (!ent.length) return `--- Тренажёр слов ---\nНе занимался. На сегодня: ${c.due}, не угаданных: ${c.miss}${gamesReport(from)}`;
  const first = ent.filter(x => x.c), by = d => { const a = first.filter(x => x.d === d); return `${a.filter(x => x.g).length} из ${a.length}`; };
  const miss = [...new Set(first.filter(x => !x.g).map(x => x.e + (x.d === 're' ? ' (пишу)' : '')))], up = [...new Set(ent.filter(x => x.up).map(x => x.e))];
  const neu = Object.values(V()).filter(e => e.er.first > from).length;
  return `--- Тренажёр слов ---\nОтветов: ${ent.length} (засчитано ${first.length}), новых слов: ${neu}\nС первого раза: узнаю ${by('er')} · пишу ${by('re')}` +
    (miss.length ? `\nНе угадал: ${miss.join(' | ')}` : '') + (up.length ? `\nУшли на отдых или выучены: ${up.join(', ')}` : '') +
    Object.entries(S.vmonth || {}).filter(([, x]) => x.t > from).map(([k, x]) => `\nПовтор месяца ${k}: с первого раза ${x.ok} из ${x.n}`).join('') +
    `\nСейчас: учу ${c.learning + c.fresh}, на отдыхе ${c.rest}, выучено ${c.learned}, не угаданных ${c.miss}` + gamesReport(from);
}

export function register() {
  route(/^vocab$/, home);
  route(/^vocab\/(go|miss|hard)$/, run);
  route(/^vocab\/all$/, () => redirect('#/words')); // список переехал в «Словарь»
  route(/^vocab\/sets$/, sets);
  route(/^vocab\/set\/(day|week|month|tag|all|rand)\/(.+)$/, (k, key) => run('set', k, key));
}
