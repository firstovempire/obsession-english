/* Игры со словами (#/vocab/play): пары линией, пропуск в примере, собери слово, собери фразу, спринт.
   Логика в games-core.js. Игры сроки повторов не двигают: промах ставит слово в «не угаданные» (gameMark). */
import { S, save, route, show, crumbs, esc, say, sayBtns, wireCommon, onLeave } from './core.js';
import { vtabs, enrolledWords, gameMark, gameLog } from './vocab.js';
import { shuffle } from './vocab-core.js';
import { pairsRound, pairsScore, PAIR_ROUNDS, MISS_PENALTY, cloze, clozeCheck, lettersOk, scramble, lettersCheck, phraseTasks, phrasePieces, phraseCheck,
  sprintCard, sprintStart, sprintAnswer, timeLeft, SPRINT_MS, SPRINT_STEP, isRecord, MIN_WORDS } from './games-core.js';

const ROUND = 10; // заданий в «пропуске», «буквах» и «фразе»
const GAMES = [
  ['pairs', 'Пары', 'Соедини английское слово с переводом линией. 3 раунда на время', '⟷'],
  ['cloze', 'Пропуск в примере', 'Впиши слово в предложение в нужной форме', '_'],
  ['letters', 'Собери слово', 'Буквы перемешаны: собери слово по переводу', 'Aa'],
  ['phrase', 'Собери фразу', 'Слова перемешаны: расставь по порядку', '≡'],
  ['sprint', 'Спринт', '60 секунд: верный ли перевод. Серия умножает очки', '⚡'],
];
const T = Object.fromEntries(GAMES.map(g => [g[0], g[1]]));
const cr = last => crumbs(['#/', 'Главная'], ['#/vocab', 'Слова'], ...(last ? [['#/vocab/play', 'Игры'], last] : ['Игры']));
const best = m => ((S.games || {}).best || {})[m];
const fmtMs = ms => (ms / 1000).toFixed(1).replace('.', ',') + ' с';
const bestTxt = m => { const b = best(m); return b == null ? '' : m === 'pairs' ? `рекорд ${fmtMs(b)}` : m === 'sprint' ? `рекорд ${b}` : ''; };
const shake = el => { el.classList.remove('gshake'); void el.offsetWidth; el.classList.add('gshake'); };
let stop = () => {}; // снять таймеры и обработчики клавиш прошлой игры
const leave = () => { stop(); stop = () => {}; document.onkeydown = null; };
/* клавиши игры: ушёл со страницы игр — обработчик снимается, Enter на другой странице игру не запустит */
const keys = fn => { document.onkeydown = e => { if (!location.hash.startsWith('#/vocab/play/')) { document.onkeydown = null; return; } fn(e); }; };

function menu() {
  leave(); const n = enrolledWords().length;
  show(`${vtabs('vocab/play')}<h1>Игры</h1>
  <p class="mute">Те же слова и фразы, что в карточках. Игры не сдвигают сроки повторов, но ошибка в игре отправляет слово в «Не угаданные».</p>
  <div class="list">${GAMES.map(([k, t, d, ic]) => `<a class="row" href="#/vocab/play/${k}"><span class="num">${ic}</span><span><b>${t}</b><small>${d}${bestTxt(k) ? ' · ' + bestTxt(k) : ''}</small></span><span class="badge">${n >= MIN_WORDS[k] ? 'Играть →' : 'мало слов'}</span></a>`).join('')}</div>`, cr());
}

/* итог игры: строка, рекорд, кнопки «ещё» и «к играм» */
function finish(m, line, miss, n, score) {
  gameLog(m, n, miss);
  let rec = '';
  if (score != null) { const G = S.games || (S.games = {}), B = G.best || (G.best = {}); if (isRecord(m, score, B[m])) { const had = B[m] != null; B[m] = score; save(); if (had) rec = '<div class="why ok"><b class="h">Новый рекорд!</b></div>'; } }
  show(`<h1>${T[m]}: готово</h1>${rec}<p>${line}</p>${miss.length ? `<p class="mute">Ушли в «Не угаданные»: <b>${[...new Set(miss)].map(esc).join(', ')}</b></p>` : '<p class="mute">Без ошибок.</p>'}
    <div class="btns"><button class="btn" id="again">Ещё раз</button><a class="btn alt" href="#/vocab/play">К играм</a>${miss.length ? '<a class="btn alt" href="#/vocab/miss">Гонять не угаданные</a>' : ''}</div>`, cr(T[m]));
  document.getElementById('again').onclick = () => GAME[m]();
  keys(e => { if (e.key === 'Enter') { e.preventDefault(); GAME[m](); } });
}
const few = m => { show(`<h1>${T[m]}</h1><p>Пока мало слов для этой игры. Новые слова приходят с модулем дня.</p><div class="btns"><a class="btn alt" href="#/vocab/play">К играм</a></div>`, cr(T[m])); };

/* ---------- 1. Пары линией ---------- */
function pairs() {
  leave(); const all = enrolledWords(); if (all.length < MIN_WORDS.pairs) return few('pairs');
  const m = new Map(all.map(w => [w.en, w])), miss = []; let round = 0, misses = 0, pool = all;
  const t0 = performance.now();
  function next() {
    if (round >= PAIR_ROUNDS || pool.length < 2) {
      const ms = performance.now() - t0, sc = Math.round(pairsScore(ms, misses));
      return finish('pairs', `Время <b>${fmtMs(ms)}</b>, ошибок ${misses}${misses ? ` (+${MISS_PENALTY / 1000} с за каждую)` : ''}. Итог: <b>${fmtMs(sc)}</b>${best('pairs') != null ? ` · рекорд ${fmtMs(Math.min(best('pairs'), sc))}` : ''}.`, miss, round, sc);
    }
    const r = pairsRound(pool, Math.random); round++;
    if (r.left.length < 2) { round = PAIR_ROUNDS; return next(); }
    const used = new Set(r.left); pool = pool.filter(w => !used.has(w.en)); if (pool.length < 2) pool = all.filter(w => !used.has(w.en));
    show(`<div class="meta"><span>Раунд ${round} из ${PAIR_ROUNDS}</span><span id="gt">0,0 с</span><span class="mute">ошибок <b id="gm">${misses}</b></span></div>
      <p class="mute gtip">Проведи линию от слова к переводу или нажми оба по очереди.</p>
      <div class="gpairs" id="gp"><svg class="glines" id="gs" aria-hidden="true"></svg>
        <div class="gcol">${r.left.map(en => `<button class="gi" data-s="l" data-en="${esc(en)}">${esc(en)}</button>`).join('')}</div>
        <div class="gcol">${r.right.map(en => `<button class="gi" data-s="r" data-en="${esc(en)}">${esc(m.get(en).ru)}</button>`).join('')}</div>
      </div>`, cr(T.pairs));
    const box = document.getElementById('gp'), svg = document.getElementById('gs'), done = [];
    const tm = setInterval(() => { const el = document.getElementById('gt'); if (el) el.textContent = fmtMs(performance.now() - t0); }, 100);
    stop = () => clearInterval(tm);
    const NS = 'http://www.w3.org/2000/svg';
    const anchor = el => { const b = box.getBoundingClientRect(), r = el.getBoundingClientRect(); return [el.dataset.s === 'l' ? r.right - b.left : r.left - b.left, r.top + r.height / 2 - b.top]; };
    const curve = ([x1, y1], [x2, y2]) => { const dx = (x2 - x1) / 2; return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`; };
    const line = (cls, d) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', cls); p.setAttribute('d', d); svg.appendChild(p); return p; };
    const fit = () => { svg.setAttribute('viewBox', `0 0 ${box.clientWidth} ${box.clientHeight}`); svg.setAttribute('width', box.clientWidth); svg.setAttribute('height', box.clientHeight);
      done.forEach(([a, b, p]) => p.setAttribute('d', curve(anchor(a), anchor(b)))); };
    fit(); const onRes = () => fit(); window.addEventListener('resize', onRes);
    const prevStop = stop; stop = () => { prevStop(); window.removeEventListener('resize', onRes); };
    let sel = null, drag = null, moved = false;
    const clearSel = () => { if (sel) sel.classList.remove('on'); sel = null; if (drag) { drag.remove(); drag = null; } };
    function tryMatch(a, b) {
      const l = a.dataset.s === 'l' ? a : b, rr = a.dataset.s === 'l' ? b : a; clearSel();
      if (l.dataset.en === rr.dataset.en) {
        const p = line('gl ok c' + (done.length % 5), curve(anchor(l), anchor(rr))), len = p.getTotalLength ? p.getTotalLength() : 300;
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len; requestAnimationFrame(() => { p.style.strokeDashoffset = 0; });
        l.classList.add('done', 'c' + (done.length % 5)); rr.classList.add('done', 'c' + (done.length % 5)); l.disabled = rr.disabled = true; done.push([l, rr, p]);
        gameMark(l.dataset.en, 'er', true); say(l.dataset.en);
        if (done.length === r.left.length) { stop(); const t = setTimeout(next, 650); stop = () => clearTimeout(t); }
      } else {
        const p = line('gl bad', curve(anchor(l), anchor(rr))); setTimeout(() => p.remove(), 450);
        shake(l); shake(rr); misses++; miss.push(l.dataset.en); gameMark(l.dataset.en, 'er', false);
        document.getElementById('gm').textContent = misses;
      }
    }
    box.addEventListener('pointerdown', e => {
      const it = e.target.closest('.gi'); if (!it || it.disabled) return;
      e.preventDefault();
      if (sel && sel !== it && sel.dataset.s !== it.dataset.s) return tryMatch(sel, it);
      clearSel(); sel = it; it.classList.add('on'); moved = false;
      drag = line('gl drag', ''); try { box.setPointerCapture(e.pointerId); } catch (err) { /* нет захвата */ }
    });
    box.addEventListener('pointermove', e => {
      if (!sel || !drag) return; const b = box.getBoundingClientRect(), a = anchor(sel), pt = [e.clientX - b.left, e.clientY - b.top];
      if (Math.hypot(pt[0] - a[0], pt[1] - a[1]) > 10) moved = true;
      drag.setAttribute('d', curve(a, pt));
    });
    box.addEventListener('pointerup', e => {
      if (!sel) return; if (drag) { drag.remove(); drag = null; }
      if (!moved) return; // касание: слово выбрано, ждём второе
      const t = document.elementFromPoint(e.clientX, e.clientY), it = t && t.closest('.gi');
      if (it && !it.disabled && it.dataset.s !== sel.dataset.s) tryMatch(sel, it); else clearSel();
    });
  }
  next();
}

/* ---------- общая обёртка для заданий по одному: прогресс, ошибки, итог ---------- */
function steps(m, tasks, render) {
  let i = 0, ok = 0; const miss = [];
  const go = () => {
    if (i >= tasks.length) return finish(m, `Верно с первого раза: <b>${ok} из ${tasks.length}</b>.`, miss, tasks.length);
    const t = tasks[i];
    render(t, `<div class="meta"><span>${i + 1} из ${tasks.length}</span><span class="mute">верно ${ok}</span></div><div class="bar"><i style="width:${i / tasks.length * 100}%"></i></div>`,
      (okFirst, missed) => { if (okFirst) ok++; if (missed) miss.push(t.en); i++; go(); });
  };
  go();
}

/* ---------- 2. Пропуск в примере ---------- */
function clozeGame() {
  leave(); const tasks = shuffle(enrolledWords().map(w => ({ w, c: cloze(w), en: w.en })).filter(x => x.c)).slice(0, ROUND);
  if (!tasks.length) return few('cloze');
  steps('cloze', tasks, ({ w, c }, head, done) => {
    let first = true, over = false, good = false;
    show(`${head}<div class="rule gcz"><p class="gsent">${esc(c.before)} <input class="inp gin" id="ci" autocomplete="off" autocapitalize="off" spellcheck="false" size="${Math.max(4, c.answer.length)}" aria-label="пропущенное слово">${esc(c.tail)} ${esc(c.after)}</p>
      <p class="mute">Подсказка: <b>${esc(w.ru)}</b> · букв: ${c.size}</p></div><div id="cf"></div>
      <div class="btns"><button class="btn" id="cc">Проверить (Enter)</button><button class="btn alt" id="cg">Не знаю</button></div>`, cr(T.cloze));
    const inp = document.getElementById('ci'), fb = document.getElementById('cf'), btns = document.querySelector('.btns');
    inp.focus();
    /* верно с первого раза → угадал; не знаю или другое слово → промах; верно после «почти» (форма) → без отметки */
    const end = g => { good = g; over = true; inp.disabled = true; if (!good) gameMark(w.en, 're', false); else if (first) gameMark(w.en, 're', true);
      fb.innerHTML = `<div class="why ${good ? 'ok' : 'bad'}"><b class="h">${good ? 'Верно' : 'Ответ'}</b>${esc(c.before)} <b>${esc(c.answer)}</b>${esc(c.tail)} ${esc(c.after)} ${sayBtns(w.ex)}</div>`; wireCommon(fb); say(w.ex);
      btns.innerHTML = '<button class="btn" id="cn">Дальше (Enter)</button>'; document.getElementById('cn').onclick = () => done(good && first, !good); };
    const check = () => {
      if (over) return done(good && first, !good);
      const r = clozeCheck(inp.value, c, w); if (!inp.value.trim()) return;
      if (r === 'ok') return end(true);
      if (r === 'form') { fb.innerHTML = '<div class="why"><b class="h">Почти</b>Слово то, но в этом предложении нужна другая форма. Посмотри на слова рядом.</div>'; first = false; shake(inp); inp.select(); return; }
      first = false; end(false);
    };
    document.getElementById('cc').onclick = check;
    document.getElementById('cg').onclick = () => { first = false; end(false); };
    keys(e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  });
}

/* ---------- 4 и 5. Собрать из кусков: буквы слова или слова фразы ---------- */
function build(m, tasks, opts) {
  steps(m, tasks, (t, head, done) => {
    const pieces = opts.pieces(t), picked = []; let first = true, over = false;
    show(`${head}<div class="rule gbd"><p class="mute">${opts.prompt(t)}</p><div class="gslots${opts.word ? ' gword' : ''}" id="bs"></div><div class="gtiles${opts.word ? ' gword' : ''}" id="bt"></div></div><div id="bf"></div>
      <div class="btns"><button class="btn alt" id="bu">Стереть (⌫)</button><button class="btn alt" id="bg">Сдаюсь</button></div>`, cr(T[m]));
    const slots = document.getElementById('bs'), tiles = document.getElementById('bt'), fb = document.getElementById('bf'), btns = document.querySelector('.btns');
    const draw = () => {
      slots.innerHTML = picked.length ? picked.map((k, j) => `<button class="gk on" data-j="${j}">${esc(pieces[k])}</button>`).join('') : `<span class="mute">${opts.word ? 'нажимай на буквы' : 'нажимай на слова по порядку'}</span>`;
      tiles.innerHTML = pieces.map((p, k) => `<button class="gk${picked.includes(k) ? ' used' : ''}" data-k="${k}" ${picked.includes(k) || over ? 'disabled' : ''}>${esc(p)}</button>`).join('');
    };
    /* промах — всё, кроме «собрал верно с первого раза» (ошибка в порядке тоже промах) */
    const end = good => { over = true; const ok1 = good && first; gameMark(t.en, opts.dir, ok1); draw();
      fb.innerHTML = `<div class="why ${good ? 'ok' : 'bad'}"><b class="h">${good ? 'Верно' : 'Ответ'}</b>${esc(opts.answer(t))} ${sayBtns(opts.answer(t))}${opts.after ? opts.after(t) : ''}</div>`; wireCommon(fb); say(opts.answer(t));
      btns.innerHTML = '<button class="btn" id="bn">Дальше (Enter)</button>'; document.getElementById('bn').onclick = () => done(ok1, !ok1); };
    const put = k => { if (over || picked.includes(k)) return; picked.push(k); draw();
      if (picked.length === pieces.length) { if (opts.check(picked.map(j => pieces[j]), t)) end(true); else { first = false; shake(slots); fb.innerHTML = '<p class="mute">Не так. Нажми на кусок сверху, и он вернётся вниз.</p>'; } } };
    const back = j => { if (over) return; fb.innerHTML = ''; picked.splice(j == null ? picked.length - 1 : j, 1); draw(); };
    tiles.onclick = e => { const b = e.target.closest('[data-k]'); if (b) put(+b.dataset.k); };
    slots.onclick = e => { const b = e.target.closest('[data-j]'); if (b) back(+b.dataset.j); };
    document.getElementById('bu').onclick = () => back();
    document.getElementById('bg').onclick = () => { first = false; end(false); };
    keys(e => {
      if (over) { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('bn').click(); } return; }
      if (e.key === 'Backspace') { e.preventDefault(); back(); return; }
      if (opts.word && /^[a-z]$/i.test(e.key)) { const k = pieces.findIndex((p, j) => p === e.key.toLowerCase() && !picked.includes(j)); if (k >= 0) put(k); }
    });
    draw();
  });
}
function letters() {
  leave(); const tasks = shuffle(enrolledWords().filter(lettersOk)).slice(0, ROUND).map(w => ({ en: w.en, w }));
  if (!tasks.length) return few('letters');
  build('letters', tasks, { word: true, dir: 're', pieces: t => scramble(t.en), prompt: t => `Собери слово: <b>${esc(t.w.ru)}</b>`, check: (p, t) => lettersCheck(p, t.en), answer: t => t.en.toLowerCase(),
    after: t => t.w.ex ? `<p class="mute">${esc(t.w.ex)}</p>` : '' });
}
function phrase() {
  leave(); const tasks = shuffle(phraseTasks(enrolledWords())).slice(0, ROUND);
  if (!tasks.length) return few('phrase');
  build('phrase', tasks, { word: false, dir: 'er', pieces: t => phrasePieces(t.text), prompt: t => `Собери: <b>${esc(t.hint)}</b>`, check: (p, t) => phraseCheck(p, t.text), answer: t => t.text });
}

/* ---------- 6. Спринт ---------- */
function sprint() {
  leave(); const ws = enrolledWords().filter(w => !w.ph); if (ws.length < MIN_WORDS.sprint) return few('sprint');
  show(`<h1>Спринт</h1><p>60 секунд. Видишь слово и перевод: верный он или нет? Каждые ${SPRINT_STEP} верных подряд увеличивают множитель очков, ошибка его сбрасывает.</p>
    <p class="mute">Кнопки, стрелки ← → или клавиши 1 и 2.${bestTxt('sprint') ? ' ' + bestTxt('sprint') + '.' : ''}</p><div class="btns"><button class="btn" id="sg">Старт (Enter)</button></div>`, cr(T.sprint));
  const start = () => {
    let st = sprintStart(), card = sprintCard(ws), lock = false; const miss = [], t0 = performance.now();
    show(`<div class="meta"><span>очки <b id="ss">0</b></span><span>×<b id="sx">1</b></span><span id="sl">60 с</span></div><div class="bar"><i id="sb" style="width:100%"></i></div>
      <div class="gspr" id="sc"><p class="gen" id="se"></p><p class="gru" id="sr"></p></div>
      <div class="btns g2"><button class="btn alt gno" data-a="0">✗ Неверно</button><button class="btn gyes" data-a="1">✓ Верно</button></div>`, cr(T.sprint));
    const box = document.getElementById('sc');
    const paint = () => { document.getElementById('se').textContent = card.en; document.getElementById('sr').textContent = card.ru; };
    const answer = yes => {
      if (lock) return; const good = yes === card.truth; st = sprintAnswer(st, good);
      gameMark(card.en, 'er', good); if (!good) miss.push(card.en);
      box.classList.remove('ok', 'bad'); void box.offsetWidth; box.classList.add(good ? 'ok' : 'bad'); if (!good) shake(box);
      document.getElementById('ss').textContent = st.score; document.getElementById('sx').textContent = st.mult;
      let c = sprintCard(ws); for (let i = 0; i < 3 && c.en === card.en; i++) c = sprintCard(ws); card = c; paint();
    };
    document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => answer(b.dataset.a === '1'));
    keys(e => { if (e.key === 'ArrowRight' || e.key === '2') { e.preventDefault(); answer(true); } else if (e.key === 'ArrowLeft' || e.key === '1') { e.preventDefault(); answer(false); } });
    let raf = 0;
    const tick = () => {
      const left = timeLeft(t0, performance.now()), bar = document.getElementById('sb'); if (!bar) return;
      bar.style.width = left / SPRINT_MS * 100 + '%'; document.getElementById('sl').textContent = Math.ceil(left / 1000) + ' с';
      if (left <= 0) { lock = true; document.onkeydown = null; return finish('sprint', `Очки: <b>${st.score}</b>. Верно ${st.ok}, ошибок ${st.no}.`, miss, st.ok + st.no, st.score); }
      raf = requestAnimationFrame(tick);
    };
    stop = () => cancelAnimationFrame(raf);
    paint(); raf = requestAnimationFrame(tick);
  };
  document.getElementById('sg').onclick = start;
  keys(e => { if (e.key === 'Enter') { e.preventDefault(); start(); } });
}

const GAME = { pairs, cloze: clozeGame, letters, phrase, sprint };
export function register() {
  route(/^vocab\/play$/, menu);
  route(/^vocab\/play\/(pairs|cloze|letters|phrase|sprint)$/, m => { GAME[m](); onLeave(leave); });
}
