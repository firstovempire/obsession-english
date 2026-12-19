/* Интервальное повторение фраз. Тексты карточек берутся из каталога (исправил опечатку в контенте — исправилось везде),
   прогресс по карточке лежит в S.srs[en] = {b: ступень, due, n: показов, l: забываний, off: убрана}. */
import { S, save, CAT, DAY, today, route, show, crumbs, esc, norm, diff, say, sayBtns, wireCommon } from './core.js';
import { pickNorm, spreadBacklog, kindOf } from './srs-core.js';

export const STEPS = [1, 3, 7, 16, 35, 90], LEARNED = 3;
/* карточки = контент (CAT.cards). Свои слова ученика (S.words) с 09.12 идут в тренажёр слов (vocab.js), а не сюда. */
let map = null;
export const resetCards = () => { map = null; };
export const cardMap = () => { if (!map) map = new Map(CAT.cards.map(c => [c.en, c])); return map; };
export function enroll(cards, when) { let ch = false; cards.forEach(c => { if (!S.srs[c.en]) { S.srs[c.en] = { b: 0, due: when, l: 0, n: 0 }; ch = true; } }); if (ch) save(); }
export const enrollDecks = () => enroll(CAT.cards.filter(c => !c.day), today());
export const enrollDay = id => enroll(CAT.cards.filter(c => c.day === id), today() + DAY);
export const active = () => Object.keys(S.srs).filter(k => cardMap().has(k) && !S.srs[k].off);
export const dueList = () => { const t = today(); return active().filter(k => S.srs[k].due <= t).map(k => cardMap().get(k)); };
/* норма на день: ~12 карточек ≈ 10 минут (замер 01.12: 30 карточек = 26 минут). Остальные к повтору ждут завтра.
   Состав нормы — смесь новых, старых и трудных (srs-core.js). «Ещё» добавляет порцию той же смеси только в этой сессии. */
export const CAP = 12;
let extra = 0;
/* Норма считается по учебному дню, а не по календарю: ученик часто занимается после полуночи.
   Начало дня = последнее «Закончить день» в плане, но не раньше чем GAP назад (если день забыли закрыть). */
export const GAP = 18 * 3600e3;
export const normStart = (now = Date.now()) => { let last = 0;
  for (const k in S.plan || {}) { const c = (S.plan[k] || {}).closed; if (c && c <= now && c > last) last = c; }
  return Math.max(last, now - GAP); };
const doneToday = () => { const t = normStart(), L = S.srsLog || {}, set = new Set(); for (const k in L) if (+k >= t) set.add(L[k].e); return set; };
export const todayList = () => { const done = doneToday();
  return pickNorm(S.srs, active(), today(), Math.max(0, CAP + extra - done.size), done).map(k => cardMap().get(k)); };
/* разовая разгрузка завала (19.12): к повтору копилось 40–70 фраз при норме 12 */
function unclog() { if (S.srsSpread) return; spreadBacklog(S.srs, active(), today()); S.srsSpread = today(); save(); }
/* ctx у карточки: ситуация, чтобы было ясно, какое «это» (it / this / that). До ответа видна часть до « → »,
   после ответа видна целиком (с самим словом). */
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

/* ---------- таблица перед повторением ----------
   Ученик просил (01.12): сначала спокойно увидеть, какие фразы и конструкции будут, особенно те, что мы ещё не проходили,
   и только потом повторять. Конструкцию определяем по словам фразы; taught = тема уже была в модулях. */
const CONSTR = [
  { re: /\b(won't|will|'ll)\b/, name: 'Будущее: will / won\'t', ex: 'will + голый глагол = «сделаю, будет». won\'t = will not = «не будет».', taught: false },
  { re: /\b(gonna|going to)\b/, name: 'gonna = going to', ex: '«Собираюсь (что-то сделать)». Gonna это разговорное сокращение going to: I\'m gonna work = я собираюсь работать.', taught: false },
  { re: /\b(didn't|did)\b/, name: 'Прошедшее: did / didn\'t', ex: 'did not + голый глагол = «не сделал». Вопрос: Did you…? = «Ты сделал…?»', taught: false },
  { re: /\b(was|were|wasn't|weren't)\b/, name: 'Прошедшее to be: was / were', ex: 'was = был (I, he, she, it), were = были (you, we, they).', taught: false },
  { re: /\b('ve|have|has|'s) got to\b|\bgotta\b/, name: 'have got to = надо', ex: 'Разговорное «обязан, надо»: You\'ve got to see it = ты обязан это увидеть. Это не прошедшее время.', taught: false },
  { re: /\b(?!(?:tired|called|closed|interested|bored|used|excited|scared|married|named|need|indeed|speed|bed|red|feed|seed|shed)\b)[a-z]+ed\b/, name: 'Прошедшее время: -ed', ex: 'Обычный глагол + -ed = прошедшее: slip → slipped, work → worked. Тема впереди, пока учи фразу целиком.', taught: false },
  { re: /\b(found|went|came|said|told|knew|saw|made|thought|left|felt)\b|(?<!('ve|have|has|'s) )\bgot\b(?! to)/, name: 'Прошедшее время (неправильный глагол)', ex: 'Особая форма прошедшего: find → found, go → went. Пока учи фразу целиком.', taught: false },
  { re: /\b(have to|has to|had to)\b/, name: 'have to = надо', ex: '«Должен, приходится»: I have to work = мне надо работать. После to голый глагол.', taught: false },
  { re: /\b(can|can't|cannot|could|couldn't)\b/, name: 'can / can\'t + глагол', ex: '«Мочь». После can глагол голый: без to и без -s (he can swim). Тема впереди, разбор был 2 декабря.', taught: false },
  { re: /\b(put up with|find out|found out|look like|looks like|give up|figure out|pick up|come on|be into|are you into|i'm into|take your time)\b/, name: 'Фразовое выражение', ex: 'Глагол + маленькое слово дают новый смысл, который не выводится из слов по отдельности. Учи целиком, как одно слово.', taught: false },
  { re: /\bthere (is|are|'s)\b|\bthere's\b/, name: 'there is / there are', ex: '«Есть, находится»: There is a cat on the sofa = на диване (есть) кот. Тема впереди.', taught: false },
  { re: /\b(is|are|am|'s|'re|'m) called\b|\bcalled\b/, name: 'is called = называется', ex: 'What\'s that called? = Как это называется? Called не глагол-действие, а «названный».', taught: false },
  { re: /\b(am|is|are|'m|'s|'re)( not)? \w+ing\b/, name: 'am / is / are + -ing', ex: '«Прямо сейчас» или «в эти дни». Без am / is / are -ing не работает как время.', taught: true },
  { re: /\b(like|likes|love|loves|enjoy|enjoys|hate|hates|into|keep|keeps|practice|practise|stop|finish|mind)\s+\w+ing\b|^ ?\w+ing\b/, name: '-ing после глагола', ex: 'Reading = «чтение», learning = «изучение». После like / love / enjoy / keep / practice второй глагол с -ing. Это не Continuous.', taught: true },
  { re: /\b(this|that|these|those)\b/, name: 'this / that / these / those', ex: 'Рядом → this / these, далеко или реакция на слова → that / those. These / those только с are.', taught: true },
  { re: /\b(do|does|don't|doesn't)\b/, name: 'do / does: вопрос и отрицание', ex: 'Для глагола-действия: Do you…? He doesn\'t… После does / doesn\'t глагол без -s.', taught: true },
  { re: /\b(am|is|are|isn't|aren't|'m|'s|'re)\b/, name: 'to be: am / is / are', ex: 'Перед состоянием, местом, профессией: I\'m sure, It\'s over, He\'s an outcast.', taught: true },
];
export const constrOf = en => { const s = ' ' + String(en).toLowerCase().replace(/[’]/g, "'") + ' ';
  const all = CONSTR.filter(c => c.re.test(s)); const nw = all.filter(c => !c.taught);
  return (nw.length ? nw.slice(0, 2) : all.slice(0, 1)); };

function previewTable(start) {
  const due = todayList(), m = cardMap();
  const rows = due.map(c => ({ c, k: constrOf(c.en), isNew: !(S.srs[c.en] || {}).n, hard: kindOf(S.srs[c.en] || {}) === 'hard' }));
  const nNew = rows.filter(r => r.isNew).length, nHard = rows.filter(r => r.hard).length;
  const untaught = r => r.k.some(k => !k.taught);
  rows.sort((a, b) => untaught(b) - untaught(a) || (b.isNew - a.isNew));
  const groups = new Map(); rows.forEach(r => r.k.forEach(k => { const g = groups.get(k.name) || { k, n: 0 }; g.n++; groups.set(k.name, g); }));
  const gl = [...groups.values()].sort((a, b) => a.k.taught - b.k.taught || b.n - a.n);
  const nUn = rows.filter(untaught).length;
  return `<h1>Что сегодня в повторении</h1>
  <p class="mute">${due.length} ${due.length % 10 === 1 && due.length % 100 !== 11 ? 'фраза' : 'фраз'} на сегодня (норма ${CAP}, около 10 минут${dueList().length > due.length ? `; ещё ${dueList().length - due.length} подождут до завтра` : ''}). В норме: новых ${nNew} · старых ${due.length - nNew - nHard} · трудных ${nHard}. Сначала просмотри таблицу спокойно, без спешки: что значит фраза и из чего она сделана. ${nUn ? `<b>${nUn}</b> из них с грамматикой, которую мы ещё не проходили: они сверху, учи их как готовые куски.` : 'Вся грамматика уже знакома.'}</p>
  ${gl.length ? `<h2>Конструкции</h2><table class="ex">${gl.map(g => `<tr><td><b>${esc(g.k.name)}</b> <span class="pill ${g.k.taught ? 'ok' : 'mid'}">${g.k.taught ? 'проходили' : 'не проходили'}</span><small class="mute">${esc(g.k.ex)}</small></td><td style="width:1%;white-space:nowrap">${g.n} ${g.n % 10 === 1 && g.n % 100 !== 11 ? 'фраза' : 'фраз'}</td></tr>`).join('')}</table>` : ''}
  <h2>Фразы</h2>
  <table class="ex prevt">${rows.map(r => `<tr class="${untaught(r) ? 'un' : ''}"><td><b>${esc(r.c.en)}</b> ${sayBtns(r.c.en)}<small class="mute">${esc(r.c.ru)}</small>${r.c.ctx ? `<small class="mute">Ситуация: ${esc(r.c.ctx)}</small>` : ''}${r.isNew ? ' <span class="pill">новая</span>' : r.hard ? ' <span class="pill mid">трудная</span>' : ''}</td>
    <td>${r.k.map(k => `<b class="${k.taught ? '' : 'unk'}">${esc(k.name)}</b>`).join(' · ') || '<span class="mute">просто слова, грамматика знакомая</span>'}${r.c.note ? `<small class="mute">${r.c.note}</small>` : ''}</td></tr>`).join('')}</table>
  ${start ? `<div class="btns"><button class="btn" id="go">Посмотрел — начать повторение</button></div>` : `<div class="btns"><a class="btn" href="#/review">К повторению</a></div>`}`;
}
function preview() {
  if (!todayList().length) return review();
  show(previewTable(true), crumbs(['#/', 'Главная'], 'Повторение'));
  wireCommon(document.getElementById('app'));
  document.getElementById('go').onclick = () => { S.srsPrev = today(); save(); review(); window.scrollTo(0, 0); };
}

function review() {
  const queue = todayList().sort(() => Math.random() - .5); let done = 0, again = 0, t0 = 0; const cnt = [0, 0, 0, 0];
  const cr = crumbs(['#/', 'Главная'], 'Повторение') + ' · <a href="#/review/table">таблица фраз</a>';
  function next() {
    const c = queue.shift();
    if (!c) { const rest = dueList().length;
      show(`<h1>${done ? 'Норма на сегодня сделана' : 'На сегодня всё'}</h1><p class="mute">${done ? `Ответов: ${done}. Легко ${cnt[3]} · с трудом ${cnt[2]} · частично ${cnt[1]} · не вспомнил ${cnt[0]}. Повторить ещё раз пришлось: ${again}. Это попадёт в отчёт модуля дня.` : `Дневная норма (${CAP} фраз) уже пройдена.`} ${rest ? `Ещё ${rest} к повтору подождут до завтра: так и задумано, больше ${CAP} в день не нужно.` : 'Новые появятся завтра.'}</p><div class="btns"><a class="btn" href="#/">На главную</a>${rest ? `<button class="btn alt" id="more">Есть силы: ещё ${Math.min(6, rest)}</button>` : ''}</div>`, cr);
      const mb = document.getElementById('more'); if (mb) mb.onclick = () => { extra += 6; review(); }; return; }
    show(`<div class="meta"><span>Осталось: ${queue.length + 1}</span><span>${c.day ? `<a href="#/day/${c.day}">${esc(c.src)}</a>` : esc(c.src)}</span></div><div class="bar"><i style="width:${done / (done + queue.length + 1) * 100}%"></i></div>
      <p class="mute">Скажи вслух по-английски, потом напиши:</p><p class="q">${esc(c.ru)}</p>${c.ctx ? `<p class="mute ctx">Ситуация: ${esc(c.ctx.split(' → ')[0])}</p>` : ''}
      <div class="trrow"><input class="inp" id="ri" autocomplete="off" spellcheck="false" placeholder="Enter = показать ответ"><button class="btn" id="rv">Показать</button></div><div id="rfb"></div>`, cr);
    const inp = document.getElementById('ri'), fb = document.getElementById('rfb'); inp.focus(); t0 = Date.now();
    const reveal = () => {
      const v = inp.value.trim(), ok = v && norm(v) === norm(c.en);
      inp.disabled = true; document.getElementById('rv').remove(); say(c.en);
      fb.innerHTML = `<div class="why ${ok ? 'ok' : ''}"><b class="h">${ok ? 'Точно' : 'Ответ'}</b><p class="df">${v && !ok ? diff(v, c.en) : esc(c.en)}</p>${c.ctx && c.ctx.includes(' → ') ? `<p class="mute">«Это»: ${esc(c.ctx)}</p>` : ''}${c.note ? `<p class="mute">${c.note}</p>` : ''}${sayBtns(c.en)}</div>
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

export function register() {
  route(/^review$/, () => { unclog(); return S.srsPrev === today() ? review() : preview(); }); // таблица один раз в день, перед первым повторением
  route(/^review\/go$/, review);
  route(/^review\/table$/, () => { show(previewTable(false), crumbs(['#/', 'Главная'], ['#/review', 'Повторение'], 'таблица фраз')); wireCommon(document.getElementById('app')); });
  route(/^review\/all$/, list);
}
