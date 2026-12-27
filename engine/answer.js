/* Сравнение ответа с образцами. Чистая логика без DOM, тесты: tests/answer.test.js. */
const CON = { "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "what's": 'what is', "there's": 'there is', "don't": 'do not', "doesn't": 'does not', "isn't": 'is not', "aren't": 'are not', "can't": 'cannot', "i've": 'i have', "let's": 'let us', "i'd": 'i would', "won't": 'will not' };
export const norm = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
  .split(' ').map(w => CON[w] || w).join(' ').replace(/\bcan not\b/g, 'cannot');

/* расстояние в буквах, а не в словах: опечатка (phylosophi) должна стоить меньше, чем другое слово (like вместо enjoy) */
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/* ok — ответ совпал с одним из образцов; best — самый похожий образец (при равенстве первый в списке);
   rest — остальные образцы, без повторов, которые отличаются только сокращением или знаками */
export function compare(answer, variants) {
  const v = norm(answer), ds = variants.map(x => distance(v, norm(x))), min = Math.min(...ds), best = variants[ds.indexOf(min)];
  const seen = new Set([norm(best)]);
  const rest = variants.filter(x => { const k = norm(x); if (seen.has(k)) return false; seen.add(k); return true; });
  return { ok: min === 0, best, rest };
}

/* фраза повторения: main — фраза базы, alt — другие верные ответы.
   ok — ответ верный, exact — совпал с фразой базы, best — с чем сравнивать, если не совпал (при равенстве фраза базы) */
export function matchPhrase(answer, main, alt = []) {
  const { ok, best } = compare(answer, [main, ...alt]);
  return { ok: ok && !!norm(answer), exact: norm(answer) === norm(main), best };
}

/* тест дня: какие варианты показать. Верный ответ и первые ловушки по порядку автора, всего QUIZ_N.
   В старых модулях вариантов 6–8: лишние не показываем, но уже выбранный раньше ответ (picked) остаётся на экране */
export const QUIZ_N = 4;
export function quizOptions(q, picked) {
  const wrong = Object.keys(q.w).filter(k => k !== q.a), out = wrong.slice(0, QUIZ_N - 1);
  if (wrong.includes(picked) && !out.includes(picked)) out[out.length - 1] = picked;
  return [q.a, ...out];
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export function diff(user, model) { // подсветка: чего не хватает (ins) и что лишнее (del), по словам
  const a = user.trim().split(/\s+/).filter(Boolean), b = model.trim().split(/\s+/), k = norm;
  const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = k(a[i]) === k(b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0; const out = [];
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && k(a[i]) === k(b[j])) { out.push(esc(b[j])); i++; j++; }
    else if (j < b.length && (i >= a.length || L[i][j + 1] >= L[i + 1][j])) { out.push(`<ins>${esc(b[j])}</ins>`); j++; }
    else { out.push(`<del>${esc(a[i])}</del>`); i++; }
  }
  return out.join(' ');
}

/* старая неверная попытка: лишние и неверные слова зачёркнуты, на месте пропуска «…»; верные слова не подсказываем.
   Метка пропуска рядом с зачёркнутым словом не нужна: это замена слова, а не пропуск */
const GAP = '<ins>…</ins>', isDel = w => !!w && w.startsWith('<del>');
export function pastError(bad, variants) {
  const t = diff(bad, compare(bad, variants).best).split(' ').map(w => w.startsWith('<ins>') ? GAP : w);
  return t.filter((w, i) => w !== GAP || (t[i - 1] !== GAP && !isDel(t[i - 1]) && !isDel(t[i + 1]))).join(' ');
}
