/* Разбор отчёта дня (текст «=== Модуль дня … ===» со страницы модуля) в строку DAILY для me/progress.js.
   Чистые функции без файлов: их проверяет tests/report.test.js, CLI — tools/report.js. */

/* текст секции «--- <начало заголовка> … ---» до следующей секции; null, если секции нет */
export function section(text, head) {
  const lines = text.split(/\r?\n/);
  const i = lines.findIndex(l => l.startsWith('--- ' + head));
  if (i < 0) return null;
  const end = lines.findIndex((l, j) => j > i && l.startsWith('--- '));
  return lines.slice(i + 1, end < 0 ? undefined : end).join('\n');
}

const firstTry = s => { const m = s && s.match(/С первой попытки: (\d+) из (\d+)/); return m ? [+m[1], +m[2]] : null; };
/* английские слова: латиница с апострофом; русские вставки ученика не считаются */
export const enWords = s => (s ? s.match(/[A-Za-z][A-Za-z'’]*/g) || [] : []).length;

export function parseReport(text) {
  const d = text.match(/=== Модуль дня (\d{4}-\d\d-\d\d)/);
  if (!d) throw new Error('нет строки «=== Модуль дня ГГГГ-ММ-ДД»');
  const best = (section(text, 'Тесты') || '').match(/лучший (\d+)%/g) || [];
  /* число, вписанное руками в отчёт, главнее плана; «(из плана)», «?» или нет строки → берём итог плана */
  const own = text.match(/^Минут всего: (\d+)(?! *\(из плана\)|\d)/m);
  const min = own || text.match(/Время за день: (\d+) мин/) || text.match(/Минут всего: (\d+)/);
  const vid = (section(text, 'Видео ---') || '').match(/Ухо (\d+) \/ слово (\d+)/);
  const row = {
    date: d[1],
    tr: firstTry(section(text, 'Перевод')),
    wu: firstTry(section(text, 'Разминка')),
    typos: null,
    tests: best.length ? Math.round(best.map(b => +b.match(/\d+/)[0]).reduce((a, b) => a + b, 0) / best.length) : null,
    letter: enWords(section(text, 'Письмо (ответ')) || null,
    speak: enWords(section(text, 'Говорение')) || null,
    min: min ? +min[1] : null,
  };
  if (vid) { row.ear = +vid[1]; row.word = +vid[2]; }
  return row;
}

/* промахи с первой попытки: [{part, ru, first}] — список для разбора */
export function misses(text) {
  const out = [];
  let part = '', ru = '';
  for (const l of text.split(/\r?\n/)) {
    const h = l.match(/^--- (.+?) ---/); if (h) { part = h[1]; continue; }
    const q = l.match(/^\d+\. (.+)/); if (q) { ru = q[1]; continue; }
    const f = l.match(/^\s+первый ответ: (.+)/);
    if (f && !/\[(совпало сразу|не делал)[\],]/.test(f[1])) out.push({ part, ru, first: f[1].trim() });
  }
  return out;
}

const v = x => x === null ? 'null' : Array.isArray(x) ? `[${x.join(',')}]` : typeof x === 'string' ? `'${x}'` : String(x);
export const rowLine = r => '{' + Object.entries(r).map(([k, x]) => `${k}:${v(x)}`).join(', ') + '}';

/* вставка строки в массив DAILY файла progress.js; повтор даты — ошибка */
export function insertDaily(src, row) {
  if (src.includes(`{date:'${row.date}', tr:`)) throw new Error(`строка DAILY за ${row.date} уже есть`);
  const m = src.match(/export const DAILY = \[[\s\S]*?\n\];/);
  if (!m) throw new Error('нет массива DAILY');
  const body = m[0].slice(0, -3).replace(/\s*$/, '');
  return src.replace(m[0], `${body},\n${rowLine(row)}\n];`);
}
