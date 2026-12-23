/* Списки файлов, которые легко забыть обновить: предзагрузка в index.html и офлайн-набор в sw.js */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url), read = f => fs.readFileSync(new URL(f, root), 'utf8');
const graph = new Set();
(function walk(f) {
  if (graph.has(f)) return; graph.add(f);
  for (const m of read(f).matchAll(/^(?:import|export)\s[^;]*?from\s*'(\.[^']+)'/gm)) walk(new URL(m[1], 'http://x/' + f).pathname.slice(1));
})('engine/main.js');

test('граф импортов прочитан целиком', () => {
  for (const f of fs.readdirSync(new URL('engine/', root)).filter(f => f.endsWith('.js'))) assert.ok(graph.has('engine/' + f), `engine/${f} никто не импортирует`);
});
test('все модули запуска предзагружаются, лишних нет', () => {
  const list = [...read('index.html').matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...list].sort(), [...graph].sort());
});
test('все модули запуска сохраняются для офлайна', () => {
  const core = read('sw.js').match(/const CORE = \[([\s\S]*?)\];/)[1];
  for (const f of graph) assert.ok(core.includes(`'${f}'`), `${f} нет в CORE`);
});

/* сеть висит, всё лежит в кэше: четыре секунды ждёт только первый файл */
test('при зависшей сети service worker ждёт один раз', async () => {
  const on = {}, waits = [];
  const hit = { ok: true, from: 'cache' }, cache = { match: async () => hit, put: async () => {} };
  const self = { location: { href: 'https://site.test/sw.js', origin: 'https://site.test' }, addEventListener: (k, f) => { on[k] = f; } };
  new Function('self', 'caches', 'fetch', 'setTimeout', read('sw.js'))(self, { open: async () => cache }, () => new Promise(() => {}), (f, ms, v) => { waits.push(ms); queueMicrotask(() => f(v)); });
  for (const u of ['engine/main.js', 'engine/core.js', 'content/catalog.json']) {
    let res; on.fetch({ request: { method: 'GET', url: 'https://site.test/' + u }, waitUntil() {}, respondWith: p => { res = p; } });
    assert.equal(await res, hit);
  }
  assert.deepEqual(waits.map(ms => ms > 0), [true, false, false]);
});
