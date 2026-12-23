/* Чистая логика облачной синхронизации: без браузера и Firebase, проверяется тестами (tests/sync.test.js). */

/* отпечаток части: хранить вторую полную копию прогресса нельзя, вместе они не помещаются в память браузера (~5 МБ) */
export function mark(str) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return `#${str.length}.${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`;
}
/* раньше в браузере лежали полные тексты частей: переводим их в отпечатки */
export const marksOnly = sent => Object.fromEntries(Object.entries(sent).map(([k, v]) => [k, v.startsWith('#') ? v : mark(v)]));

/* дни: 2026 — одним документом (так он уже лежит в облаке), с 2027 — по месяцам: у документа Firestore предел 1 МиБ */
export const dayPart = id => 'days-' + (id < '2027' ? id.slice(0, 4) : id.slice(0, 7));
export function splitDays(days) {
  const p = {}; for (const id in days) (p[dayPart(id)] || (p[dayPart(id)] = {}))[id] = days[id]; return p;
}

const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
/* ключи из обоих; при конфликте — b */
export function merge(a, b, depth) {
  if (!isObj(a) || !isObj(b) || depth <= 0) return b === undefined ? a : b;
  const out = { ...a }; for (const k in b) out[k] = k in a ? merge(a[k], b[k], depth - 1) : b[k]; return out;
}
/* дни сливаются до отдельного ответа (день → раздел → пункт), иначе день с одного устройства стирал бы день с другого */
export const mergeDepth = name => name.startsWith('days-') ? 3 : name === 'tests' ? 2 : 1;

/* привести объект к новому виду, не меняя сам объект и вложенные: открытая страница модуля держит ссылки на них */
export function assignDeep(to, from) {
  if (to === from) return;
  for (const k in to) if (!(k in from)) delete to[k];
  for (const k in from) { if (isObj(to[k]) && isObj(from[k])) assignDeep(to[k], from[k]); else to[k] = from[k]; }
}
export function applyDays(days, name, data) {
  const pre = name.slice(5);
  for (const id in days) if (id.startsWith(pre) && dayPart(id) === name && !(id in data)) delete days[id];
  for (const id in data) { if (isObj(days[id]) && isObj(data[id])) assignDeep(days[id], data[id]); else days[id] = data[id]; }
}
