/* Интервальное повторение фраз. Тексты карточек берутся из каталога (исправил опечатку в контенте — исправилось везде),
   прогресс по карточке лежит в S.srs[en] = {b: ступень, due, n: показов, l: забываний, off: убрана}. */
import { S, save, CAT, DAY, today, route, show, crumbs, esc, norm, diff, say, sayBtns, wireCommon } from './core.js';

export const STEPS = [1, 3, 7, 16, 35, 90], LEARNED = 3;
/* карточки = контент (CAT.cards) + свои слова ученика (S.words, страница «Мои слова»). Контент важнее при совпадении.
   Кэш пересобирается, когда меняется число своих слов (в том числе после синхронизации). */
let map = null, mapN = -1;
export const resetCards = () => { map = null; };
const own = () => Object.entries(S.words || {}).map(([en, w]) => ({ en, ru: w.ru, src: 'Мои слова', note: w.src ? 'встретил: ' + esc(w.src) : '', own: 1 }));
export const cardMap = () => { const n = Object.keys(S.words || {}).length; if (!map || n !== mapN) { mapN = n; map = new Map([...own(), ...CAT.cards].map(c => [c.en, c])); } return map; };
export function enroll(cards, when) { let ch = false; cards.forEach(c => { if (!S.srs[c.en]) { S.srs[c.en] = { b: 0, due: when, l: 0, n: 0 }; ch = true; } }); if (ch) save(); }
export const enrollDecks = () => enroll(CAT.cards.filter(c => !c.day), today());
export const enrollDay = id => enroll(CAT.cards.filter(c => c.day === id), today() + DAY);
export const active = () => Object.keys(S.srs).filter(k => cardMap().has(k) && !S.srs[k].off);
export const dueList = () => { const t = today(); return active().filter(k => S.srs[k].due <= t).map(k => cardMap().get(k)); };
/* оценки: 0 не вспомнил · 1 частично · 2 с трудом · 3 легко.
   Не вспомнил: ступень с нуля, карточка вернётся в этой же сессии. Частично: ступень на шаг назад, завтра снова, и ещё раз в конце сессии.
   С трудом: ступень та же. Легко: ступень выше. */
export const GRADES = ['не вспомнил', 'частично', 'с трудом', 'легко'];
function grade(en, g) {
  const r = S.srs[en]; if (!r) return;
  r.n = (r.n || 0) + 1;
  if (g === 0) { r.b = 0; r.l = (r.l || 0) + 1; }
  else if (g === 1) { r.b = Math.max(0, r.b - 1); r.p = (r.p || 0) + 1; }
  else if (g === 3) r.b = Math.min(r.b + 1, STEPS.length - 1);
  r.due = today() + (g === 0 ? 0 : g === 1 ? 1 : STEPS[r.b]) * DAY; save();
}

/* журнал повторения для отчёта: S.srsLog[время] = {e: фраза, g: оценка, ok: написал точно, s: секунд на карточку}. Хранится 60 дней. */
function logAnswer(en, g, ok, sec) {
  const L = S.srsLog || (S.srsLog = {}), now = Date.now(), old = now - 60 * DAY;
  for (const k in L) if (+k < old) delete L[k];
  let k = now; while (L[k]) k++; // ключ уникален, даже если два ответа в одну миллисекунду
  L[k] = { e: en, g, ok: ok ? 1 : 0, s: Math.round(sec) }; save();
}
/* сводка за период: первая оценка каждой карточки, плюс сколько всего ответов и минут */
export function srsStats(from, to = Infinity) {
  const L = S.srsLog || {}, ent = Object.keys(L).map(Number).filter(t => t > from && t <= to).sort((a, b) => a - b).map(t => ({ t, ...L[t] }));
  const firstG = new Map(); ent.forEach(x => { if (!firstG.has(x.e)) firstG.set(x.e, x); });
  const cnt = [0, 0, 0, 0]; firstG.forEach(x => cnt[x.g]++);
  const by = g => [...firstG.values()].filter(x => x.g === g).map(x => x.e);
  return { answers: ent.length, cards: firstG.size, cnt, miss: by(0), part: by(1), typed: [...firstG.values()].filter(x => x.ok).length, sec: ent.reduce((a, x) => a + (x.s || 0), 0) };
}
/* трудные карточки за всё время: не вспомнил + частично, от 3 раз */
export const hardCards = () => active().map(k => ({ k, r: S.srs[k] })).filter(x => (x.r.l || 0) + (x.r.p || 0) >= 3).sort((a, b) => (b.r.l + (b.r.p || 0)) - (a.r.l + (a.r.p || 0)));
export function srsReport(from) {
  const st = srsStats(from), due = dueList().length, hard = hardCards();
  if (!st.cards) return `Повторение: не делал. К повтору сейчас: ${due}`;
  const pc = Math.round((st.cnt[2] + st.cnt[3]) / st.cards * 100);
  return `--- Повторение ---
Повторил карточек: ${st.cards} (ответов ${st.answers}, ${Math.max(1, Math.round(st.sec / 60))} мин), осталось к повтору: ${due}
` +
    `Легко ${st.cnt[3]} · с трудом ${st.cnt[2]} · частично ${st.cnt[1]} · не вспомнил ${st.cnt[0]} → вспомнил ${pc}%
Написал точь-в-точь: ${st.typed} из ${st.cards}` +
    (st.miss.length ? `
Не вспомнил: ${st.miss.join(' | ')}` : '') + (st.part.length ? `
Частично: ${st.part.join(' | ')}` : '') +
    (hard.length ? `
Трудные за всё время (не вспомнил + частично ≥ 3): ${hard.slice(0, 10).map(x => `${x.k} (${x.r.l || 0}+${x.r.p || 0})`).join(' | ')}` : '');
}

function review() {
  const queue = dueList().sort(() => Math.random() - .5); let done = 0, again = 0, t0 = 0; const cnt = [0, 0, 0, 0];
  const cr = crumbs(['#/', 'Главная'], 'Повторение');
  function next() {
    const c = queue.shift();
    if (!c) return show(`<h1>${done ? 'Повторение окончено' : 'Нечего повторять'}</h1><p class="mute">${done ? `Ответов: ${done}. Легко ${cnt[3]} · с трудом ${cnt[2]} · частично ${cnt[1]} · не вспомнил ${cnt[0]}. Повторить ещё раз пришлось: ${again}. Это попадёт в отчёт модуля дня.` : 'Все карточки повторены. Новые появятся завтра.'}</p><div class="btns"><a class="btn" href="#/">На главную</a></div>`, cr);
    show(`<div class="meta"><span>Осталось: ${queue.length + 1}</span><span>${c.day ? `<a href="#/day/${c.day}">${esc(c.src)}</a>` : esc(c.src)}</span></div><div class="bar"><i style="width:${done / (done + queue.length + 1) * 100}%"></i></div>
      <p class="mute">Скажи вслух по-английски, потом напиши:</p><p class="q">${esc(c.ru)}</p>
      <div class="trrow"><input class="inp" id="ri" autocomplete="off" spellcheck="false" placeholder="Enter = показать ответ"><button class="btn" id="rv">Показать</button></div><div id="rfb"></div>`, cr);
    const inp = document.getElementById('ri'), fb = document.getElementById('rfb'); inp.focus(); t0 = Date.now();
    const reveal = () => {
      const v = inp.value.trim(), ok = v && norm(v) === norm(c.en);
      inp.disabled = true; document.getElementById('rv').remove(); say(c.en);
      fb.innerHTML = `<div class="why ${ok ? 'ok' : ''}"><b class="h">${ok ? 'Точно' : 'Ответ'}</b><p class="df">${v && !ok ? diff(v, c.en) : esc(c.en)}</p>${c.note ? `<p class="mute">${c.note}</p>` : ''}${sayBtns(c.en)}</div>
        <p class="mute">Как вспомнил? Клавиши 1–4. <b>Частично</b> = вспомнил смысл или половину фразы, но не всю (не то слово, нет предлога).</p><div class="btns g4"><button class="btn alt g" data-g="0">1 · Не вспомнил</button><button class="btn alt g" data-g="1">2 · Частично</button><button class="btn alt g" data-g="2">3 · С трудом</button><button class="btn g" data-g="3">4 · Легко</button></div>
        <p><button class="lnk" id="off">Знаю намертво или фраза не нужна → убрать из повторения</button></p>`;
      wireCommon(fb);
      const go = g => { document.onkeydown = null; grade(c.en, g); logAnswer(c.en, g, ok, (Date.now() - t0) / 1000); cnt[g]++; done++;
        if (g === 0) { again++; queue.splice(Math.min(4, queue.length), 0, c); } else if (g === 1 && !c._p) { again++; queue.push(Object.assign({}, c, { _p: 1 })); } next(); };
      fb.querySelectorAll('.g').forEach(b => b.onclick = () => go(+b.dataset.g));
      document.getElementById('off').onclick = () => { document.onkeydown = null; S.srs[c.en].off = true; save(); done++; next(); };
      document.onkeydown = e => { if (/^[1-4]$/.test(e.key)) { e.preventDefault(); go(e.key - 1); } };
    };
    document.getElementById('rv').onclick = reveal;
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); reveal(); } };
  }
  next();
}

/* список всех карточек: посмотреть и вернуть убранные */
function list() {
  const m = cardMap(), rows = [...m.values()].filter(c => S.srs[c.en]);
  const st = c => { const r = S.srs[c.en]; return r.off ? 'убрана' : !r.n ? 'новая' : r.b >= LEARNED ? 'выучена' : 'учится'; };
  show(`<h1>Все фразы</h1><p class="mute">Всего ${rows.length}. Убранные можно вернуть.</p><table class="ex">${rows.map(c => `<tr><td><b>${esc(c.en)}</b><small class="mute">${esc(c.ru)}</small></td><td style="width:1%;white-space:nowrap"><span class="pill ${st(c) === 'выучена' ? 'ok' : st(c) === 'убрана' ? 'mid' : ''}">${st(c)}</span>${S.srs[c.en].off ? ` <button class="ico" data-on="${esc(c.en)}">вернуть</button>` : ''}</td></tr>`).join('')}</table>`,
    crumbs(['#/', 'Главная'], ['#/review', 'Повторение'], 'все фразы'));
  document.querySelectorAll('[data-on]').forEach(b => b.onclick = () => { delete S.srs[b.dataset.on].off; S.srs[b.dataset.on].due = today(); save(); list(); });
}

export function register() { route(/^review$/, review); route(/^review\/all$/, list); }
