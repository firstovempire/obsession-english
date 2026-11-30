/* Графики и сводки прогресса. Используются в двух местах:
   1) «Итоги и динамика» в начале модуля дня (dynamicsHtml): коротко, только главное;
   2) страница «Мой прогресс» (engine/progress.js): то же, но полнее.
   Данные: me/progress.js (DAILY и ERRORS веду я после каждого отчёта) + время из виджета плана. */
import { esc, dayName } from './core.js';
import { ERRORS, DAILY } from '../me/progress.js';

/* состояние ошибки на дату (включая тексты этого дня 'ГГГГ-ММ-ДД.1') */
export const errState = (e, upTo = '9999') => {
  const lim = upTo + '.9', seen = e.seen.filter(x => x <= lim), last = seen[seen.length - 1] || '';
  const after = e.clean.filter(c => c > last && c <= lim).length;
  if (!seen.length && !after) return null;
  return after >= 3 ? ['побеждена', 'ok', 2] : after >= 1 ? ['уходит', 'mid', 1] : ['активна', 'bad', 0];
};

export const pct = r => r && r[1] ? Math.round(r[0] / r[1] * 100) : null;
const short = d => +d.slice(8) + '.' + d.slice(5, 7);
export const TARGET_TR = 60;   // цель недели по переводу с первой попытки, %
export const PLAN_MIN = 90;    // дневной план, мин

/* строки отчётов до даты (не включая её); минуты, если я их не вписал, берутся из виджета плана */
export const reportRows = (before = '9999', minutesOf = () => null) =>
  DAILY.filter(x => x.date < before).map(x => ({ ...x, min: x.min != null ? x.min : (minutesOf(x.date) || null) }));

export const activeAt = date => ERRORS.filter(e => (errState(e, date) || [])[2] === 0).length;

/* ---------- графики ----------
   Одна серия, один цвет (--a). Сетка: тонкие сплошные линии. Подпись значения только у последней точки,
   остальные значения видны при наведении (подсказка над точкой, без JS). */
const niceTop = (max, step) => Math.max(step, Math.ceil(max / step) * step);

export function trend(rows, o) {
  const vals = rows.map(o.v), have = vals.filter(v => v != null);
  if (!have.length) return '<p class="mute">Пока нет данных.</p>';
  const W = 560, H = 190, L = 34, R = 14, T = 22, B = 26, iw = W - L - R, ih = H - T - B;
  const top = o.max || niceTop(Math.max(...have, o.ref || 0) * 1.1, o.step || 10);
  const n = rows.length, step = iw / n, xc = i => L + step * i + step / 2, y = v => T + ih - (v / top) * ih;
  const grid = [0, top / 2, top].map(g => `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" class="grid"/><text x="${L - 6}" y="${y(g) + 4}" class="yl">${Math.round(g)}</text>`).join('');
  const ref = o.ref != null ? `<line x1="${L}" x2="${W - R}" y1="${y(o.ref)}" y2="${y(o.ref)}" class="ref"/><text x="${W - R}" y="${y(o.ref) - 5}" class="refl">${esc(o.refLabel || '')}</text>` : '';
  let marks = '';
  if (o.kind === 'bar') {
    const bw = Math.min(30, step * 0.62);
    marks = rows.map((r, i) => { const v = vals[i]; if (v == null) return '';
      const h = Math.max(2, (v / top) * ih), x = xc(i) - bw / 2, yy = T + ih - h, r4 = Math.min(4, bw / 2, h);
      return `<path d="M${x},${T + ih} V${yy + r4} Q${x},${yy} ${x + r4},${yy} H${x + bw - r4} Q${x + bw},${yy} ${x + bw},${yy + r4} V${T + ih} Z" class="bm${i === n - 1 ? ' last' : ''}"/>`; }).join('');
  } else {
    /* линия рвётся там, где данных нет */
    let d = '', pen = false;
    vals.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + xc(i).toFixed(1) + ',' + y(v).toFixed(1) + ' '; pen = true; });
    marks = `<path d="${d}" class="ln"/>` + vals.map((v, i) => v == null ? '' : `<circle cx="${xc(i)}" cy="${y(v)}" r="4.5" class="dot${i === n - 1 ? ' last' : ''}"/>`).join('');
  }
  const lastI = vals.map((v, i) => v != null ? i : -1).filter(i => i >= 0).pop();
  const lastLab = lastI != null ? `<text x="${xc(lastI)}" y="${y(vals[lastI]) - 10}" class="vl">${vals[lastI]}${o.unit || ''}</text>` : '';
  const hits = rows.map((r, i) => { const v = vals[i], tip = `${short(r.date)}: ${v == null ? 'нет данных' : v + (o.unit || '')}${v != null && o.extra ? ' · ' + o.extra(r) : ''}`;
    const ty = v == null ? T + ih - 8 : y(v) - 12;
    return `<g class="hit" tabindex="0" aria-label="${esc(tip)}"><rect x="${xc(i) - step / 2}" y="${T}" width="${step}" height="${ih + B}"/>${i === lastI ? '' : `<text x="${xc(i)}" y="${Math.max(12, ty)}" class="tip">${esc(v == null ? '–' : v + (o.unit || ''))}</text>`}<text x="${xc(i)}" y="${H - 8}" class="xl">${short(r.date)}</text></g>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="trend" role="img" aria-label="${esc(o.title || '')}">${grid}${ref}${marks}${lastLab}${hits}</svg>`;
}

/* маленькая линия для плитки */
export function spark(rows, v) {
  const vals = rows.map(v), have = vals.filter(x => x != null);
  if (have.length < 2) return '';
  const W = 120, H = 30, max = Math.max(...have), min = Math.min(...have), span = max - min || 1, n = vals.length;
  let d = '', pen = false;
  vals.forEach((x, i) => { if (x == null) { pen = false; return; } d += (pen ? 'L' : 'M') + (3 + i * (W - 6) / (n - 1)).toFixed(1) + ',' + (H - 4 - (x - min) / span * (H - 8)).toFixed(1) + ' '; pen = true; });
  return `<svg viewBox="0 0 ${W} ${H}" class="spark" aria-hidden="true"><path d="${d}"/></svg>`;
}

/* ---------- плитки ---------- */
function delta(cur, prev, better, unit = '') {
  if (cur == null || prev == null) return '<small class="mute">не с чем сравнить</small>';
  const d = cur - prev; if (!d) return '<small class="mute">как в прошлый раз</small>';
  const good = (d > 0) === (better === 'up');
  return `<small class="dl ${good ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}${unit} · ${good ? 'лучше' : 'хуже'}</small>`;
}
export function tile(t, val, sub, dl, sp) {
  return `<div class="kpi"><small class="mute">${t}</small><b>${val}</b>${sub ? `<small class="mute">${sub}</small>` : ''}${dl || ''}${sp || ''}</div>`;
}
export function tiles(rows) {
  /* сравниваем с последним прошлым отчётом, где эта цифра была (воскресенье без перевода не ломает сравнение) */
  const cur = rows[rows.length - 1], before = rows.slice(0, -1).reverse();
  const was = f => { for (const r of before) { const v = f(r); if (v != null) return v; } return null; }, P = k => was(r => r[k]);
  const tr = pct(cur.tr), trP = was(r => pct(r.tr)), act = activeAt(cur.date), actP = before.length ? activeAt(before[0].date) : null;
  return `<div class="kpis">
    ${tile('Перевод с первой попытки', tr == null ? '—' : tr + '%', cur.tr ? `${cur.tr[0]} из ${cur.tr[1]} · цель ${TARGET_TR}%` : 'не делал', delta(tr, trP, 'up', '%'), spark(rows, r => pct(r.tr)))}
    ${tile('Активных ошибок', act, 'ниже = лучше', delta(act, actP, 'down'), spark(rows, r => activeAt(r.date)))}
    ${tile('Минут за день', cur.min == null ? '—' : cur.min, `план ${PLAN_MIN}`, delta(cur.min, P('min'), 'up'), spark(rows, r => r.min))}
    ${tile('Слов в письме Mr. X', cur.letter == null ? '—' : cur.letter, cur.speak ? `и ${cur.speak} в диктовке` : '', delta(cur.letter, P('letter'), 'up'), spark(rows, r => r.letter))}
  </div>`;
}

/* ---------- ошибки ---------- */
const dots = (e, dates) => `<span class="dots">${dates.map(d => {
  const bad = e.seen.some(x => x.startsWith(d)), ok = !bad && e.clean.some(x => x.startsWith(d));
  return `<i class="${bad ? 'b' : ok ? 'o' : ''}" title="${short(d)}: ${bad ? 'была' : ok ? 'чисто' : 'не проверялась'}"></i>`; }).join('')}</span>`;

export function errorCards(list, dates, withTrain) {
  return list.map(({ e, st }) => { const [tid, mid] = (e.topic || '').split('/'), tr = withTrain && tid && withTrain(tid);
    return `<div class="ecard ${st[1]}"><div class="eh"><b>${esc(e.title)}</b>${dots(e, dates)}</div>
      <small><s>${esc(e.bad)}</s> → ${esc(e.good)}</small>
      <small class="mute">была ${e.seen.length}×${e.clean.length ? ` · чисто ${e.clean.length}×` : ''}${tr ? ` · <a href="#/g/${tid}${mid ? '/' + mid : ''}">тренировать →</a>` : ''}</small></div>`; }).join('');
}
export const liveErrors = date => ERRORS.map(e => ({ e, st: errState(e, date) })).filter(x => x.st)
  .sort((a, b) => a.st[2] - b.st[2] || b.e.seen.length - a.e.seen.length);
export const dotsLegend = '<p class="mute dleg"><span class="dots"><i class="b"></i></span> была · <span class="dots"><i class="o"></i></span> был шанс, но чисто · <span class="dots"><i></i></span> не проверялась. Кружки = последние отчёты, слева старые.</p>';

/* ---------- «Итоги и динамика» в модуле дня ---------- */
export function dynamicsHtml(dayDate, minutesOf) {
  const rows = reportRows(dayDate, minutesOf);
  if (!rows.length) return '<p class="mute">Это первый модуль: сравнивать пока не с чем. С завтрашнего дня здесь будут итоги и графики.</p>';
  const cur = rows[rows.length - 1], prev = rows[rows.length - 2], last = rows.slice(-10), dates = last.map(r => r.date);
  const live = liveErrors(cur.date), act = live.filter(x => x.st[2] === 0), going = live.filter(x => x.st[2] === 1), won = live.filter(x => x.st[2] === 2);
  return `<p class="mute">Итог отчёта за ${dayName(cur.date)}${prev ? `, в сравнении с ${dayName(prev.date)}` : ''}.</p>
  ${tiles(rows)}
  <div class="charts2">
    <figure class="cfig"><figcaption>Перевод с первой попытки, %</figcaption>${trend(last, { v: r => pct(r.tr), unit: '%', max: 100, ref: TARGET_TR, refLabel: 'цель ' + TARGET_TR + '%', title: 'Перевод с первой попытки по дням', extra: r => r.tr[0] + ' из ' + r.tr[1] })}</figure>
    <figure class="cfig"><figcaption>Минут за день</figcaption>${trend(last, { kind: 'bar', v: r => r.min, step: 30, ref: PLAN_MIN, refLabel: 'план ' + PLAN_MIN, title: 'Минут за день' })}</figure>
  </div>
  <h2>Ошибки сейчас <small class="mute"><span class="pill bad">активна ${act.length}</span> <span class="pill mid">уходит ${going.length}</span> <span class="pill ok">побеждена ${won.length}</span></small></h2>
  <div class="ecards">${errorCards(act.concat(going), dates)}</div>${dotsLegend}
  <p><a href="#/progress">Весь прогресс: все графики, побеждённые ошибки, грамматика, фразы →</a></p>`;
}
