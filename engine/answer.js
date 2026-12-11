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
