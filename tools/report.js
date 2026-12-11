/* Отчёт дня → строка DAILY.
   Запуск из корня:  node tools/report.js me/reports/ГГГГ/ММ/ДД.md [--apply]
   Печатает строку DAILY и промахи с первой попытки. --apply вставляет строку в me/progress.js (typos: null — проставь руками). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseReport, misses, rowLine, insertDaily } from './report-core.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [file, flag] = process.argv.slice(2);
if (!file) { console.log('Нужен путь к отчёту: node tools/report.js me/reports/2026/12/11.md [--apply]'); process.exit(1); }

const text = fs.readFileSync(file, 'utf8');
const row = parseReport(text);
console.log(rowLine(row));
console.log('\nПромахи с первой попытки:');
misses(text).forEach(m => console.log(`  [${m.part}] ${m.ru}\n      ${m.first}`));

if (flag === '--apply') {
  const p = path.join(ROOT, 'me', 'progress.js');
  fs.writeFileSync(p, insertDaily(fs.readFileSync(p, 'utf8'), row));
  console.log('\n✓ строка вставлена в me/progress.js');
}
