/* Графики и сводки прогресса. Используются в двух местах:
   1) «Итоги и динамика» в начале модуля дня (dynamicsHtml): одна фраза, три цифры, один график, 5 главных ошибок;
   2) страница «Мой прогресс» (engine/progress.js): то же, но полнее.
   Стиль: минимум рамок и цвета. Цвет только там, где он что-то значит (лучше / хуже, ошибка была / чисто).
   Данные: me/progress.js (DAILY и ERRORS веду я после каждого отчёта) + время из виджета плана. */
import { esc, dayName } from './core.js';
import { ERRORS, DAILY, GOALS } from '../me/progress.js';

/* состояние ошибки на дату (включая тексты этого дня 'ГГГГ-ММ-ДД.1') */
export const errState = (e, upTo = '9999') => {
  const lim = upTo + '.9', seen = e.seen.filter(x => x <= lim), last = seen[seen.length - 1] || '';
  const after = e.clean.filter(c => c > last && c <= lim).length;
  if (!seen.length && !after) return null;
  return after >= 3 ? ['побеждена', 'ok', 2] : after >= 1 ? ['уходит', 'mid', 1] : ['активна', 'bad', 0];
};

export const pct = r => r && r[1] ? Math.round(r[0] / r[1] * 100) : null;
const short = d => +d.slice(8) + '.' + d.slice(5, 7);
/* цель по переводу с первой попытки, %: одна на весь сайт, из целей недели (GOALS) */
export const TARGET_TR = (((GOALS || {}).items || []).find(x => x.k === 'tr') || {}).target || 50;
export const PLAN_MIN = 90;    // дневной план, мин

/* строки отчётов до даты (не включая её); минуты, если я их не вписал, берутся из виджета плана */
export const reportRows = (before = '9999', minutesOf = () => null) =>
  DAILY.filter(x => x.date < before).map(x => ({ ...x, min: x.min != null ? x.min : (minutesOf(x.date) || null) }));
export const activeAt = date => ERRORS.filter(e => (errState(e, date) || [])[2] === 0).length;

/* ---------- график ----------
   w = ширина в точках экрана, под которую он рисуется (чтобы шрифт не сжимался): 680 на всю ширину, 470 в две колонки.
   Одна серия, один цвет. Сетка: только ось и линия цели. Подпись значения у последней точки, остальные при наведении. */
const niceTop = (max, step) => Math.max(step, Math.ceil(max / step) * step);
export function trend(rows, o) {
  const vals = rows.map(o.v), have = vals.filter(v => v != null);
  if (!have.length) return '<p class="mute">Пока нет данных.</p>';
  const W = o.w || 470, H = o.h || 150, L = 8, R = 8, T = 22, B = 24, iw = W - L - R, ih = H - T - B;
  const top = o.max || niceTop(Math.max(...have, o.ref || 0) * 1.15, o.step || 10);
  const n = rows.length, step = iw / n, xc = i => L + step * i + step / 2, y = v => T + ih - (v / top) * ih;
  const axis = `<line x1="${L}" x2="${W - R}" y1="${T + ih}" y2="${T + ih}" class="axis"/>`;
  const ref = o.ref != null ? `<line x1="${L}" x2="${W - R}" y1="${y(o.ref)}" y2="${y(o.ref)}" class="ref"/><text x="${L}" y="${y(o.ref) - 6}" class="refl">${esc(o.refLabel || '')}</text>` : '';
  const lastI = vals.map((v, i) => v != null ? i : -1).filter(i => i >= 0).pop();
  let marks = '';
  if (o.kind === 'bar') {
    const bw = Math.min(22, step * 0.5);
    marks = vals.map((v, i) => { if (v == null) return '';
      const h = Math.max(2, (v / top) * ih), x = xc(i) - bw / 2, yy = T + ih - h, r = Math.min(3, bw / 2, h);
      return `<path d="M${x},${T + ih} V${yy + r} Q${x},${yy} ${x + r},${yy} H${x + bw - r} Q${x + bw},${yy} ${x + bw},${yy + r} V${T + ih} Z" class="bm${i === lastI ? ' last' : ''}"/>`; }).join('');
  } else {
    let d = '', pen = false;
    vals.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + xc(i).toFixed(1) + ',' + y(v).toFixed(1) + ' '; pen = true; });
    marks = `<path d="${d}" class="ln"/>` + vals.map((v, i) => v == null ? '' : `<circle cx="${xc(i)}" cy="${y(v)}" r="${i === lastI ? 4.5 : 3}" class="dot${i === lastI ? ' last' : ''}"/>`).join('');
  }
  const lastLab = lastI != null ? `<text x="${xc(lastI)}" y="${y(vals[lastI]) - 10}" class="vl">${vals[lastI]}${o.unit || ''}</text>` : '';
  const every = Math.ceil(n / 8); // подписи дат не чаще 8 на график
  const hits = rows.map((r, i) => { const v = vals[i], tip = `${short(r.date)}: ${v == null ? 'нет данных' : v + (o.unit || '')}${v != null && o.extra ? ' · ' + o.extra(r) : ''}`;
    return `<g class="hit" tabindex="0" aria-label="${esc(tip)}"><title>${esc(tip)}</title><rect x="${xc(i) - step / 2}" y="${T}" width="${step}" height="${ih + B}"/>${i === lastI || v == null ? '' : `<text x="${xc(i)}" y="${Math.max(12, y(v) - 10)}" class="tip">${v}${o.unit || ''}</text>`}${(i % every === 0 && n - 1 - i >= every) || i === n - 1 ? `<text x="${xc(i)}" y="${H - 6}" class="xl">${short(r.date)}</text>` : ''}</g>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="trend" role="img" aria-label="${esc(o.title || '')}">${axis}${ref}${marks}${lastLab}${hits}</svg>`;
}

/* ---------- главные цифры: без рамок, только число, подпись и сдвиг к прошлому отчёту ---------- */
function shift(cur, prev, better, unit = '') {
  if (cur == null || prev == null || cur === prev) return '';
  const d = cur - prev, good = (d > 0) === (better === 'up');
  return `<em class="${good ? 'up' : 'dn'}">${d > 0 ? '+' : '−'}${Math.abs(d)}${unit}</em>`;
}
export function stats(rows, withLetter) {
  const cur = rows[rows.length - 1], before = rows.slice(0, -1).reverse();
  const was = f => { for (const r of before) { const v = f(r); if (v != null) return v; } return null; };
  const tr = pct(cur.tr), act = activeAt(cur.date), actP = before.length ? activeAt(before[0].date) : null;
  const cell = (label, val, note, sh) => `<div><span>${label}</span><b>${val}</b><small>${note}${sh ? ' · ' + sh : ''}</small></div>`;
  return `<div class="stats">
    ${cell('Перевод с первой попытки', tr == null ? '—' : tr + '%', `цель ${TARGET_TR}%`, shift(tr, was(r => pct(r.tr)), 'up', '%'))}
    ${cell('Минут за день', cur.min == null ? '—' : cur.min, `план ${PLAN_MIN}`, shift(cur.min, was(r => r.min), 'up'))}
    ${cell('Активных ошибок', act, 'меньше = лучше', shift(act, actP, 'down'))}
    ${withLetter ? cell('Слов в письме', cur.letter == null ? '—' : cur.letter, cur.speak ? `и ${cur.speak} в диктовке` : '', shift(cur.letter, was(r => r.letter), 'up')) : ''}
  </div>`;
}
/* одна фраза словами: что сейчас главное */
export function headline(rows) {
  const cur = rows[rows.length - 1], tr = pct(cur.tr), act = activeAt(cur.date);
  const a = tr == null ? 'перевода не было' : tr >= TARGET_TR ? `перевод ${tr}%, цель взята` : `перевод ${tr}%, до цели ${TARGET_TR - tr}%`;
  const b = cur.min == null ? 'минуты не указаны' : cur.min >= PLAN_MIN ? `план по времени выполнен (${cur.min} мин)` : `времени ${cur.min} из ${PLAN_MIN} мин`;
  return `<p class="headline">${dayName(cur.date)}: ${a}, ${b}, активных ошибок ${act}.</p>`;
}

/* ---------- ошибки: строка = точка статуса, название, кружки по отчётам, сколько раз. Пример раскрывается по клику ---------- */
const dots = (e, dates) => `<span class="dots">${dates.map(d => {
  const bad = e.seen.some(x => x.startsWith(d)), ok = !bad && e.clean.some(x => x.startsWith(d));
  return `<i class="${bad ? 'b' : ok ? 'o' : ''}" title="${short(d)}: ${bad ? 'была' : ok ? 'чисто' : 'не проверялась'}"></i>`; }).join('')}</span>`;
export function errorList(list, dates, train) {
  return `<div class="elist">${list.map(({ e, st }) => { const [tid, mid] = (e.topic || '').split('/'), tr = train && tid && train(tid);
    return `<details class="erow"><summary><i class="sd ${st[1]}" title="${st[0]}"></i><span class="et">${esc(e.title)}</span>${dots(e, dates)}<span class="ec">${e.seen.length}×</span></summary>
      <p><s>${esc(e.bad)}</s><br>→ ${esc(e.good)}${tr ? `<br><a href="#/g/${tid}${mid ? '/' + mid : ''}">тренировать →</a>` : ''}</p></details>`; }).join('')}</div>`;
}
export const liveErrors = date => ERRORS.map(e => ({ e, st: errState(e, date) })).filter(x => x.st)
  .sort((a, b) => a.st[2] - b.st[2] || b.e.seen.length - a.e.seen.length);
export const dotsLegend = '<p class="mute dleg"><span class="dots"><i class="b"></i></span> ошибка была · <span class="dots"><i class="o"></i></span> был шанс, но чисто · <span class="dots"><i></i></span> не проверялась. Нажми на строку, чтобы увидеть пример.</p>';

/* ---------- «Итоги и динамика» в модуле дня ---------- */
export function dynamicsHtml(dayDate, minutesOf) {
  const rows = reportRows(dayDate, minutesOf);
  if (!rows.length) return '<p class="mute">Это первый модуль: сравнивать пока не с чем. С завтрашнего дня здесь будут итоги и графики.</p>';
  const cur = rows[rows.length - 1], last = rows.slice(-10), dates = last.map(r => r.date);
  const act = liveErrors(cur.date).filter(x => x.st[2] === 0);
  return `${headline(rows)}
  ${stats(rows)}
  <figure class="cfig"><figcaption>Перевод с первой попытки</figcaption>${trend(last, { w: 680, h: 150, v: r => pct(r.tr), unit: '%', max: 100, ref: TARGET_TR, refLabel: 'цель ' + TARGET_TR + '%', title: 'Перевод с первой попытки по дням', extra: r => r.tr[0] + ' из ' + r.tr[1] })}</figure>
  <h3 class="eh3">Главные ошибки <span class="mute">${Math.min(5, act.length)} из ${act.length} активных</span></h3>
  ${errorList(act.slice(0, 5), dates)}
  <p class="mute"><a href="#/progress">Все ошибки, графики и отчёт словами →</a></p>`;
}
