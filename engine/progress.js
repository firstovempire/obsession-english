/* Прогресс. Порядок по важности: главные цифры → графики → ошибки по статусу → грамматика и фразы → время → срезы.
   Ошибки и цифры отчётов веду я в me/progress.js; фразы, тесты и время берутся из сохранённого состояния. */
import { S, CAT, route, show, crumbs, esc, dayName } from './core.js';
import { ERRORS, SNAPSHOTS, NOTES } from '../me/progress.js';
import { cardMap, active, LEARNED, srsStats, hardCards } from './srs.js';
import { mastery, modScore, PASS, topicEntry } from './grammar.js';
import { isDone } from './days.js';
import { timeChart, factMin } from './method.js';
import { errState as errAt, reportRows, tiles, trend, pct, TARGET_TR, PLAN_MIN, liveErrors, errorCards, dotsLegend } from './dynamics.js';

const errState = e => errAt(e) || ['активна', 'bad', 0];
export const activeErrors = () => ERRORS.filter(e => errState(e)[2] === 0).length;

const fig = (cap, note, svg) => `<figure class="cfig"><figcaption>${cap}${note ? `<small class="mute"> · ${note}</small>` : ''}</figcaption>${svg}</figure>`;

function progress() {
  const rows = reportRows('9999', factMin), cur = rows[rows.length - 1];
  const m = cardMap(), all = active(), learned = all.filter(k => S.srs[k].b >= LEARNED), fresh = all.filter(k => !S.srs[k].n);
  const hard = hardCards().map(x => x.k), wk7 = srsStats(Date.now() - 7 * 864e5), rec = wk7.cards ? Math.round((wk7.cnt[2] + wk7.cnt[3]) / wk7.cards * 100) : null;
  const ready = CAT.grammar.filter(t => t.ready);
  const live = cur ? liveErrors(cur.date) : [], dates = rows.slice(-10).map(r => r.date), byS = k => live.filter(x => x.st[2] === k);
  const train = tid => topicEntry(tid);

  /* вывод одной строкой: что сейчас главное */
  const trs = rows.map(r => pct(r.tr)).filter(v => v != null), trAvg = trs.length ? Math.round(trs.reduce((a, b) => a + b, 0) / trs.length) : null;
  const wk = rows.slice(-7), full = wk.filter(r => r.min != null && r.min >= PLAN_MIN).length;
  const verdict = cur ? `<div class="verdict"><b>Главное сейчас:</b> перевод с первой попытки в среднем <b>${trAvg ?? '—'}%</b> при цели ${TARGET_TR}%. Тесты ${cur.tests ?? '—'}%: правила ты знаешь, а в своих предложениях ошибаешься. Последние ${wk.length} отчётов: полный план (${PLAN_MIN}+ мин) в <b>${full}</b>.</div>` : '';

  const notes = (NOTES || []).slice().sort((a, b) => a.date < b.date ? 1 : -1), note = notes[0];
  const words = note ? `<section class="words"><h2>Отчёт словами <small class="mute">· ${dayName(note.date)} · ${esc(note.title)}</small></h2>${note.html}
    ${notes.length > 1 ? `<details><summary>Прошлые отчёты (${notes.length - 1})</summary>${notes.slice(1).map(n => `<h3>${dayName(n.date)} · ${esc(n.title)}</h3>${n.html}`).join('')}</details>` : ''}</section>` : '';
  const col = (k, t, empty) => { const l = byS(k); return `<div class="ecol"><h3><span class="pill ${['bad', 'mid', 'ok'][k]}">${t}</span> <span class="mute">${l.length}</span></h3>${l.length ? errorCards(l, dates, train) : `<p class="mute">${empty}</p>`}</div>`; };

  show(`<h1>Мой прогресс</h1>
  ${words}
  <h2>Цифры</h2>
  ${rows.length ? verdict + tiles(rows) : '<p class="mute">Цифры появятся после первого отчёта.</p>'}

  ${rows.length ? `<h2>Динамика по отчётам</h2>
  <div class="charts2">
    ${fig('Перевод с первой попытки, %', 'выше = лучше', trend(rows, { v: r => pct(r.tr), unit: '%', max: 100, ref: TARGET_TR, refLabel: 'цель ' + TARGET_TR + '%', title: 'Перевод с первой попытки', extra: r => r.tr[0] + ' из ' + r.tr[1] }))}
    ${fig('Минут за день', 'выше = лучше', trend(rows, { kind: 'bar', v: r => r.min, step: 30, ref: PLAN_MIN, refLabel: 'план ' + PLAN_MIN, title: 'Минут за день' }))}
    ${fig('Слов в письме Mr. X', 'длиннее = лучше', trend(rows, { kind: 'bar', v: r => r.letter, step: 50, title: 'Слов в письме' }))}
    ${fig('Видео: не узнал на слух', 'ниже = лучше', trend(rows, { v: r => r.ear, step: 10, title: 'Промахи на слух', extra: r => r.word != null ? 'не знал слов: ' + r.word : '' }))}
  </div>` : ''}

  <h2>Ошибки</h2>
  <p class="mute">Веду я после каждого отчёта. Уходит = после последней ошибки был хотя бы один чистый отчёт. Побеждена = три чистых подряд.</p>
  <div class="ecols">${col(0, 'активны', 'Активных нет. Так держать.')}${col(1, 'уходят', 'Пока ни одна.')}</div>
  ${byS(2).length ? `<details><summary>Побеждённые (${byS(2).length})</summary><div class="ecards">${errorCards(byS(2), dates, train)}</div></details>` : ''}
  ${dotsLegend}

  <h2>Грамматика и фразы</h2>
  <div class="pcards">
    <div class="pcard"><h3>Грамматика</h3><p class="mute">Готово тем: ${ready.length} из ${CAT.grammar.length}</p>
      ${ready.map(t => { const done = t.modules.filter(x => modScore(t.id, x.id) >= PASS).length, ex = S.tests.exam[t.id];
        return `<a class="prow" href="#/g/${t.id}"><span>${esc(t.title)}</span><span class="pbar"><i style="width:${done / t.modules.length * 100}%"></i></span><small class="mute">${done}/${t.modules.length}${ex != null ? ` · экзамен ${ex}%` : ''}</small></a>`; }).join('')}</div>
    <div class="pcard"><h3>Фразы</h3>
      <div class="kpis k3">${[['всего', all.length], ['выучено', learned.length], ['не начаты', fresh.length]].map(([t, v]) => `<div class="kpi"><small class="mute">${t}</small><b>${v}</b></div>`).join('')}</div>
      <p class="mute">Выучено = держится неделю и дольше. <a href="#/review/all">Все фразы →</a></p>
      <p>За 7 дней: ${wk7.cards ? `повторил <b>${wk7.cards}</b>, вспомнил <b>${rec}%</b> <span class="mute">(легко ${wk7.cnt[3]} · с трудом ${wk7.cnt[2]} · частично ${wk7.cnt[1]} · не вспомнил ${wk7.cnt[0]})</span>` : '<span class="mute">повторений не было</span>'}</p>
      ${hard.length ? `<details><summary>Трудные (${hard.length})</summary><p class="mute">Не вспомнил + частично, от 3 раз.</p><table class="ex">${hard.slice(0, 15).map(k => `<tr><td>${esc(k)}</td><td>${esc(m.get(k).ru)} · не вспомнил ${S.srs[k].l || 0}× · частично ${S.srs[k].p || 0}×</td></tr>`).join('')}</table></details>` : ''}</div>
  </div>

  <h2 id="time">Время по блокам плана</h2><p class="mute">Из виджета плана на главной. Модулей дня сделано: ${CAT.days.filter(d => isDone(d.id)).length} из ${CAT.days.length}.</p>${timeChart()}

  <h2>Контрольные срезы</h2><p class="mute">Раз в месяц одно и то же задание: 2 минуты о себе. Я считаю ошибки и оцениваю уровень.</p>
  <table class="ex">${SNAPSHOTS.map(x => `<tr><td><b>${dayName(x.date)} ${x.date.slice(0, 4)}</b><small class="mute">${esc(x.what)}</small></td><td>уровень <b>${esc(x.level)}</b> · ${x.words} слов · <b>${x.err100}</b> ошибок на 100 слов<small class="mute">${esc(x.note)}</small></td></tr>`).join('')}</table>

  <details><summary>Как понять, что прогресс есть</summary><ol class="alg"><li><b>Ошибки уходят:</b> активных меньше, побеждённых больше.</li>
  <li><b>Перевод с первой попытки растёт:</b> цель сейчас ${TARGET_TR}%, дальше 70% и выше на новых темах.</li>
  <li><b>Срезы раз в месяц:</b> меньше ошибок на 100 слов, длиннее текст за те же 2 минуты.</li></ol></details>`,
    crumbs(['#/', 'Главная'], 'Прогресс'));
}
export function register() { route(/^progress$/, progress); }
