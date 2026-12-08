/* Мои слова: счётчик словаря.
   1) Слова из повторения: все слова из карточек (фразы дня, колоды, свои слова), приведённые к простой форме.
      «Знаю» = слово есть хотя бы в одной карточке, которая держится неделю и дольше (ступень LEARNED+).
   2) Свои слова: ученик добавляет слово с переводом и местом, где встретил. Оно идёт в тренажёр слов (vocab.js).
   3) Слова тренажёра: «знаю», когда слово держится в направлении «пишу» (ступень 1+).
      Хранятся в S.words[en] = {ru, src, t, day}.
   4) Тест словарного запаса раз в месяц: метод «да / нет» с несуществующими словами (Meara).
      6 частотных полос по ~1000 слов, по 20 слов в каждой, плюс 24 выдуманных слова для поправки на угадывание.
      Результат в S.vtest[дата] = {est, bands, fa}. Оценка примерная, ±500. */
import { S, save, CAT, route, show, crumbs, esc, today, DAY, dayName, iso } from './core.js';
import { cardMap, active, LEARNED } from './srs.js';
import { wordMap, enrollWords, knownWords, learningWords, vtabs } from './vocab.js';
import { status, TAGS, dupes } from './vocab-core.js';

export const GOAL = 4000, GOAL_DATE = '2027-11-30';

/* ---------- слово → простая форма ---------- */
const CONTR = { "n't": ' not', "'m": ' am', "'re": ' are', "'ll": ' will', "'ve": ' have', "'d": ' would' };
const KEEP = new Set(['is', 'was', 'has', 'does', 'this', 'his', 'its', 'us', 'yes', 'bus', 'gas', 'less', 'news', 'series', 'always', 'perhaps', 'thus', 'nothing', 'something', 'anything', 'everything', 'morning', 'evening', 'during', 'thing', 'king', 'ring', 'sing', 'bring', 'spring', 'need', 'feed', 'speed', 'red', 'bed', 'hundred', 'indeed', 'interested', 'tired', 'married']);
const IRR = { am: 'be', are: 'be', is: 'be', was: 'be', were: 'be', been: 'be', being: 'be', has: 'have', had: 'have', does: 'do', did: 'do', done: 'do', went: 'go', gone: 'go', made: 'make', said: 'say', got: 'get', took: 'take', came: 'come', saw: 'see', knew: 'know', thought: 'think', told: 'tell', found: 'find', gave: 'give', left: 'leave', felt: 'feel', men: 'man', women: 'woman', children: 'child', people: 'people', wrote: 'write', read: 'read', ate: 'eat', slept: 'sleep', bought: 'buy', met: 'meet', ran: 'run', sat: 'sit', stood: 'stand', heard: 'hear', lost: 'lose', better: 'good', best: 'good', worse: 'bad', worst: 'bad', me: 'i', my: 'i', mine: 'i', him: 'he', her: 'she', them: 'they', their: 'they', our: 'we', your: 'you', an: 'a' };
export function lemma(w) {
  w = w.toLowerCase();
  if (IRR[w]) return IRR[w];
  if (KEEP.has(w) || w.length <= 3) return w;
  if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
  if (/(ss|sh|ch|x|z)es$/.test(w)) return w.slice(0, -2);
  if (/[^su]s$/.test(w)) return w.slice(0, -1);
  if (/ing$/.test(w) && w.length > 5) { const b = w.slice(0, -3); return /(.)\1$/.test(b) && !/(ll|ss)$/.test(b) ? b.slice(0, -1) : b; }
  if (/ied$/.test(w)) return w.slice(0, -3) + 'y';
  if (/ed$/.test(w) && w.length > 4) { const b = w.slice(0, -2); return /(.)\1$/.test(b) && !/(ll|ss)$/.test(b) ? b.slice(0, -1) : b; }
  return w;
}
export function wordsOf(text) {
  let t = ' ' + String(text).toLowerCase().replace(/[’‘]/g, "'") + ' ';
  for (const k in CONTR) t = t.split(k).join(CONTR[k]);
  t = t.replace(/'s\b/g, ' ').replace(/won not/g, 'will not').replace(/ca not/g, 'can not');
  return (t.match(/[a-z][a-z'-]*/g) || []).map(x => x.replace(/^'+|'+$/g, '')).filter(x => x && (x.length > 1 || x === 'a' || x === 'i')).map(lemma);
}

/* ---------- словарь из карточек ---------- */
/* {known, learning, fresh} — множества простых форм. Слово «знаю», если оно есть хотя бы в одной выученной карточке */
export function vocab() {
  const m = cardMap(), known = new Set(), seen = new Set();
  active().forEach(k => { const r = S.srs[k], c = m.get(k); if (!c) return; const ws = wordsOf(c.en);
    ws.forEach(w => { seen.add(w); if (r.b >= LEARNED) known.add(w); }); });
  knownWords().forEach(en => wordsOf(en).forEach(w => { seen.add(w); known.add(w); }));
  learningWords().forEach(en => wordsOf(en).forEach(w => seen.add(w)));
  const learning = new Set([...seen].filter(w => !known.has(w)));
  return { known, learning, all: seen };
}
/* снимок числа знакомых слов по дням для графика: S.whist[дата] = число */
export function snapshot() {
  const n = vocab().known.size, k = iso(new Date()), H = S.whist || (S.whist = {});
  if (H[k] !== n) { H[k] = n; save(); }
  return n;
}

/* ---------- свои слова ---------- */
export function addWord(en, ru, src, day, tag) {
  en = en.trim().replace(/\s+/g, ' '); ru = ru.trim(); if (!en || !ru) return 'Нужно и слово, и перевод.';
  if ([...wordMap().values()].some(w => dupes([w, { en }]).length)) return 'Это слово уже есть в тренажёре.'; // регистр, точка и a/the не важны
  (S.words || (S.words = {}))[en] = { ru, src: (src || '').trim(), t: Date.now(), day: day || iso(new Date()), ...(tag && TAGS.includes(tag) ? { tag } : {}) };
  save(); enrollWords(); return '';
}
export const wordsSince = from => Object.entries(S.words || {}).filter(([, w]) => w.t > from).map(([en, w]) => `${en} — ${w.ru}${w.src ? ' (' + w.src + ')' : ''}`);

/* ---------- тест словарного запаса ---------- */
const BANDS = [
  ['house', 'water', 'friend', 'money', 'answer', 'between', 'young', 'believe', 'country', 'leave', 'important', 'door', 'morning', 'carry', 'during', 'enough', 'remember', 'happen', 'child', 'week'],
  ['kitchen', 'hungry', 'weather', 'prison', 'prove', 'wide', 'bottle', 'ancient', 'extra', 'wedding', 'empty', 'sharp', 'ordinary', 'lady', 'honest', 'gift', 'smoke', 'arrive', 'apart', 'threat'],
  ['journey', 'borrow', 'tongue', 'bury', 'ugly', 'satisfy', 'loose', 'harvest', 'frighten', 'thumb', 'pile', 'fancy', 'steep', 'guilty', 'rescue', 'tidy', 'pray', 'swallow', 'entire', 'merchant'],
  ['wrist', 'kneel', 'timid', 'ditch', 'stumble', 'blunt', 'cradle', 'glimpse', 'haste', 'vow', 'sly', 'peel', 'flutter', 'idle', 'sermon', 'crumb', 'scold', 'wreck', 'lump', 'jolly'],
  ['brittle', 'saunter', 'rummage', 'plight', 'smirk', 'gaunt', 'nudge', 'wince', 'drizzle', 'stifle', 'fickle', 'sleek', 'quaint', 'falter', 'mingle', 'hoard', 'squint', 'ponder', 'lurk', 'gnaw'],
  ['wistful', 'cajole', 'brusque', 'dour', 'ruse', 'pensive', 'swathe', 'imbue', 'bleary', 'wane', 'gaudy', 'quell', 'laud', 'vex', 'terse', 'aloof', 'dawdle', 'mire', 'glib', 'stoic'],
];
const FAKE = ['blorn', 'frunt', 'stralp', 'crimble', 'flonder', 'darsh', 'plinter', 'morrock', 'tasp', 'gremble', 'snorp', 'dribbet', 'lorvish', 'traddle', 'pelk', 'vorsh', 'grastle', 'mungle', 'frackle', 'nobbet', 'glimber', 'trelm', 'spundle', 'quorm'];
export const BAND_N = BANDS.length;
/* оценка: доля «знаю» в полосе с поправкой на ложные «знаю» у выдуманных слов, × 1000 на полосу */
export function estimate(yes) {
  const fa = FAKE.filter(w => yes.has(w)).length / FAKE.length;
  const bands = BANDS.map(b => { const h = b.filter(w => yes.has(w)).length / b.length; return fa >= 1 ? 0 : Math.max(0, (h - fa) / (1 - fa)); });
  return { est: Math.round(bands.reduce((a, x) => a + x * 1000, 0) / 50) * 50, bands: bands.map(x => Math.round(x * 100)), fa: Math.round(fa * 100) };
}
export const lastTest = () => { const T = S.vtest || {}, k = Object.keys(T).sort().pop(); return k ? { date: k, ...T[k] } : null; };

function testPage() {
  const items = [...BANDS.flat(), ...FAKE].map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const yes = new Set();
  show(`<h1>Тест словарного запаса</h1>
  <div class="rule"><b>Как:</b> отметь слова, которые <b>знаешь</b>: можешь сказать хотя бы одно значение по-русски. Узнал, но не помнишь значение? Не отмечай.<br>
  Среди слов есть <b>выдуманные</b>. Если отметишь их, тест это заметит и снизит оценку. Не угадывай. Займёт 3–5 минут.</div>
  <div class="vgrid">${items.map(w => `<label class="vw"><input type="checkbox" data-w="${esc(w)}"> ${esc(w)}</label>`).join('')}</div>
  <div class="btns"><button class="btn" id="vdone">Готово, посчитать</button><a class="btn alt" href="#/words">Отмена</a></div>`,
    crumbs(['#/', 'Главная'], ['#/vocab', 'Слова'], ['#/words', 'Словарь'], 'тест'));
  document.querySelectorAll('[data-w]').forEach(c => c.onchange = () => c.checked ? yes.add(c.dataset.w) : yes.delete(c.dataset.w));
  document.getElementById('vdone').onclick = () => {
    const r = estimate(yes); (S.vtest || (S.vtest = {}))[iso(new Date())] = r; save();
    location.hash = '#/words';
  };
}

/* ---------- страница ---------- */
const STATUS = e => ({ new: ['новое', ''], learning: ['учу', 'mid'], rest: ['на отдыхе', 'ok'], learned: ['выучено', 'ok'] })[status(e)] || ['нет', ''];
function page() {
  const v = vocab(), n = snapshot(), lt = lastTest(), H = S.whist || {}, hk = Object.keys(H).sort();
  const wk = hk.filter(k => k <= iso(new Date(Date.now() - 7 * DAY))).pop(), grow = wk != null ? n - H[wk] : null;
  const own = Object.entries(S.words || {}).sort((a, b) => b[1].t - a[1].t);
  const daysLeft = Math.max(1, Math.round((new Date(GOAL_DATE) - new Date()) / DAY));
  const need = lt ? Math.max(0, Math.ceil((GOAL - lt.est) / daysLeft * 10) / 10) : null;
  const stale = !lt || Date.now() - new Date(lt.date + 'T12:00') > 30 * DAY;
  show(`${vtabs('words')}<h1>Словарь</h1>
  <div class="kpis">
    <div class="kpi"><small class="mute">Словарный запас (тест)</small><b>${lt ? '≈ ' + lt.est : '—'}</b><small class="mute">${lt ? `тест ${dayName(lt.date)} · цель ${GOAL} к ноябрю 2027` : 'пройди тест ниже'}</small>${lt ? `<span class="pbar"><i style="width:${Math.min(100, lt.est / GOAL * 100)}%"></i></span>` : ''}</div>
    <div class="kpi"><small class="mute">Знаю из повторения</small><b>${n}</b><small class="mute">слов держатся неделю и дольше</small>${grow != null ? `<small class="dl ${grow > 0 ? 'up' : ''}">${grow > 0 ? '▲ +' + grow : '= 0'} за 7 дней</small>` : ''}</div>
    <div class="kpi"><small class="mute">Учу сейчас</small><b>${v.learning.size}</b><small class="mute">слов в карточках, которые ещё не держатся</small></div>
    <div class="kpi"><small class="mute">Своих слов добавлено</small><b>${own.length}</b><small class="mute">за 7 дней: ${own.filter(([, w]) => w.t > Date.now() - 7 * DAY).length}</small></div>
  </div>
  ${lt ? `<p class="mute">Чтобы к ноябрю 2027 было ${GOAL}, нужно в среднем <b>+${need} слова в день</b>, которые остаются в памяти.${lt.fa > 15 ? ` <b>Внимание:</b> в последнем тесте ты отметил ${lt.fa}% выдуманных слов, оценка неточная. В следующий раз не угадывай.` : ''}</p>` : ''}
  <div class="rule ${stale ? 'warn' : ''}"><b>Тест словарного запаса</b> раз в месяц, 3–5 минут. ${lt ? `Последний: ${dayName(lt.date)}, по полосам частотности: ${lt.bands.map((b, i) => `${i + 1}k ${b}%`).join(' · ')}.` : 'Ещё не проходил.'}
    ${stale ? '<br><b>Пора пройти.</b>' : ''} <a class="btn sm ${stale ? '' : 'alt'}" href="#/words/test" style="margin-left:6px">Пройти тест</a></div>

  <h2>Добавить слово</h2>
  <p class="mute">Встретил незнакомое слово в мультике, книге или письме? Добавь: оно сразу попадёт в <a href="#/vocab">тренажёр слов</a>. Перевод бери из словаря, я проверю его по отчёту. Лучше добавлять с куском фразы: не <i>palate</i>, а <i>a gross palate</i>.</p>
  <div class="wadd"><input class="inp" id="wen" placeholder="по-английски: a gross palate" autocomplete="off" spellcheck="false"><input class="inp" id="wru" placeholder="перевод: отвратительный вкус" autocomplete="off"><input class="inp" id="wsrc" placeholder="где встретил: Infinity Train, 2 серия" autocomplete="off"><select class="inp" id="wtag" title="Тема"><option value="">тема</option>${TAGS.map(t => `<option>${t}</option>`).join('')}</select><button class="btn" id="wgo">Добавить</button></div>
  <p class="mute" id="wmsg" aria-live="polite"></p>

  ${own.length ? `<h2>Мои добавленные (${own.length})</h2><table class="ex">${own.map(([en, w]) => { const [t, c] = STATUS((S.vocab || {})[en]); return `<tr><td><b>${esc(en)}</b><small class="mute">${esc(w.ru)}${w.src ? ' · ' + esc(w.src) : ''}</small></td><td style="width:1%;white-space:nowrap"><span class="pill ${c}">${t}</span> <button class="ico" data-del="${esc(en)}" title="Удалить слово">✕</button></td></tr>`; }).join('')}</table>` : ''}

  <details><summary>Как считается</summary><p><b>Знаю из повторения</b>: все слова из карточек (фразы дня, колоды, свои слова), приведённые к простой форме (likes, liked → like). Слово знаю, если оно есть хотя бы в одной карточке, которая держится неделю и дольше. Служебные слова (the, is, to) тоже считаются, это часть словаря.</p>
  <p><b>Тест</b>: 120 слов из 6 частотных полос (самые частые 1000, следующие 1000 и т. д.) и 24 выдуманных. Доля знакомых в каждой полосе × 1000 с поправкой на угаданные выдуманные. Оценка примерная, ±500, но рост от месяца к месяцу она показывает честно.</p></details>
  <details><summary>Все слова из повторения (${v.all.size})</summary><p class="wlist">${[...v.all].sort().map(w => `<span class="${v.known.has(w) ? 'k' : ''}">${esc(w)}</span>`).join(' ')}</p><p class="mute">Выделены те, что знаю.</p></details>`,
    crumbs(['#/', 'Главная'], ['#/vocab', 'Слова'], 'словарь'));
  const msg = document.getElementById('wmsg'), en = document.getElementById('wen'), ru = document.getElementById('wru'), src = document.getElementById('wsrc');
  const go = () => { const e = addWord(en.value, ru.value, src.value, '', document.getElementById('wtag').value); if (e) { msg.textContent = e; return; } const w = en.value.trim(); en.value = ru.value = ''; page(); document.getElementById('wmsg').textContent = `Добавлено: ${w}. Источник остаётся заполненным для следующего слова.`; document.getElementById('wsrc').value = src.value; document.getElementById('wen').focus(); };
  document.getElementById('wgo').onclick = go;
  [en, ru, src].forEach(x => x.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const k = b.dataset.del; if (!confirm(`Удалить «${k}» из своих слов и из повторения?`)) return; delete S.words[k]; if (S.vocab) delete S.vocab[k]; save(); page(); });
}
export function register() { route(/^words$/, page); route(/^words\/test$/, testPage); }
