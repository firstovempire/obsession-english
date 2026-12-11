/* Игры со словами: чистая логика без DOM и без хранилища, её проверяют тесты tests/games.test.js.
   Слово: {en, ru, ex?, ph?}. ph = фраза дня (у неё ex — русская заметка, а не пример). rnd — генератор [0, 1). */
import { shuffle } from './vocab-core.js';

const lower = s => String(s).toLowerCase().replace(/[’`]/g, "'");
const bare = s => lower(s).replace(/[^a-z']+/g, '');           // слово без знаков: «tricks.» → tricks
export const isPhrase = w => !!w.ph;

/* ---------- 1. Пары: n английских слева, их переводы справа в другом порядке ---------- */
export const PAIRS = 5, PAIR_ROUNDS = 3, MISS_PENALTY = 3000;
/* слова раньше фраз (фраза длинная, в колонку влезает плохо); одинаковые переводы в одном раунде не берём */
export function pairsRound(words, rnd = Math.random, n = PAIRS) {
  const pool = [...shuffle(words.filter(w => !isPhrase(w)), rnd), ...shuffle(words.filter(isPhrase), rnd)], out = [], ru = new Set();
  for (const w of pool) { if (out.length >= n) break; const k = lower(w.ru); if (!ru.has(k)) { ru.add(k); out.push(w.en); } }
  return { left: out, right: shuffle(out, rnd) };
}
/* итог пар: время плюс штраф за каждую ошибку, меньше — лучше */
export const pairsScore = (ms, misses) => ms + misses * MISS_PENALTY;

/* ---------- 2. Пропуск в примере ---------- */
/* стем: decide → decid, чтобы найти decides / decided; короткие слова сравниваются целиком */
const stem = w => (w.length > 3 && w.endsWith('e') ? w.slice(0, -1) : w);
/* {before, answer, tail, after, size}: пропущены слова en в примере ex (последнее — в любой форме), answer — как в примере,
   tail — знаки сразу после пропуска (точка, запятая), size — букв в ответе.
   null, если у слова нет примера или слово в нём не найдено (fall for a trick ≠ fall for this trick) */
export function cloze(w) {
  if (!w || isPhrase(w) || !w.ex) return null;
  const parts = w.en.trim().split(/\s+/).map(bare), toks = w.ex.trim().split(/\s+/), n = parts.length;
  for (let i = 0; i + n <= toks.length; i++) {
    const t = toks.slice(i, i + n).map(bare);
    if (!t.slice(0, -1).every((x, j) => x === parts[j])) continue;
    const last = t[n - 1], want = parts[n - 1];
    if (last !== want && !(want.length > 3 && last.startsWith(stem(want)) && last.length - want.length <= 3)) continue;
    const tail = toks[i + n - 1].match(/[^A-Za-z']*$/)[0], answer = [...toks.slice(i, i + n - 1), toks[i + n - 1].slice(0, toks[i + n - 1].length - tail.length)].join(' ');
    return { before: toks.slice(0, i).join(' '), answer, tail, after: toks.slice(i + n).join(' '), size: answer.replace(/\s/g, '').length };
  }
  return null;
}
const words = s => lower(s).split(/\s+/).map(bare).filter(Boolean).join(' ');
/* ok — как в примере; form — слово верное, форма другая (trick вместо tricks); no — другое слово */
export function clozeCheck(input, c, w) {
  const v = words(input); if (!v) return 'no';
  if (v === words(c.answer)) return 'ok';
  return v === words(w.en) ? 'form' : 'no';
}

/* ---------- 4. Собери слово из букв ---------- */
export const lettersOk = w => !isPhrase(w) && /^[a-z]{3,}$/i.test(w.en.trim());
/* буквы вперемешку; если вышло само слово, мешаем ещё (у слова из одинаковых букв так и останется) */
export function scramble(en, rnd = Math.random) {
  const a = en.trim().toLowerCase().split('');
  for (let i = 0; i < 8; i++) { const s = shuffle(a, rnd); if (s.join('') !== a.join('')) return s; }
  return a.length > 1 ? [...a.slice(1), a[0]] : a;
}
export const lettersCheck = (picked, en) => picked.join('') === en.trim().toLowerCase();

/* ---------- 5. Собери фразу ---------- */
export const PHRASE_MAX = 10;
/* задания: фразы дня (с переводом) и примеры слов (подсказка — само слово). Длинные и из одного слова не берём */
export function phraseTasks(ws) {
  const out = [];
  for (const w of ws) {
    const text = isPhrase(w) ? w.en : w.ex; if (!text) continue;
    const n = text.trim().split(/\s+/).length; if (n < 3 || n > PHRASE_MAX) continue;
    out.push({ en: w.en, text: text.trim(), hint: isPhrase(w) ? w.ru : `пример со словом ${w.en} (${w.ru})` });
  }
  return out;
}
/* куски фразы вперемешку. Сверяем текст кусков, а не их номера: два одинаковых слова можно поставить в любом порядке */
export function phrasePieces(text, rnd = Math.random) {
  const t = text.trim().split(/\s+/);
  for (let i = 0; i < 8; i++) { const s = shuffle(t, rnd); if (s.join(' ') !== t.join(' ')) return s; }
  return t.length > 1 ? [...t.slice(1), t[0]] : t;
}
export const phraseCheck = (picked, text) => picked.join(' ') === text.trim().split(/\s+/).join(' ');

/* ---------- 6. Спринт: верно ли «слово — перевод» ---------- */
export const SPRINT_MS = 60000, SPRINT_STEP = 4, SPRINT_MAX = 4, SPRINT_PTS = 10;
/* половина карточек с чужим переводом. Чужой перевод — от слова с другим ru */
export function sprintCard(ws, rnd = Math.random) {
  const w = ws[Math.floor(rnd() * ws.length)], others = ws.filter(x => lower(x.ru) !== lower(w.ru));
  if (!others.length || rnd() < 0.5) return { en: w.en, ru: w.ru, truth: true };
  return { en: w.en, ru: others[Math.floor(rnd() * others.length)].ru, truth: false };
}
/* очки: SPRINT_PTS × множитель; множитель растёт на 1 после каждых SPRINT_STEP верных подряд, до SPRINT_MAX; ошибка сбрасывает */
export const sprintStart = () => ({ score: 0, streak: 0, mult: 1, ok: 0, no: 0 });
export function sprintAnswer(st, correct) {
  if (!correct) return { ...st, streak: 0, mult: 1, no: st.no + 1 };
  const streak = st.streak + 1;
  return { score: st.score + SPRINT_PTS * st.mult, streak, mult: Math.min(SPRINT_MAX, 1 + Math.floor(streak / SPRINT_STEP)), ok: st.ok + 1, no: st.no };
}
export const timeLeft = (start, now, total = SPRINT_MS) => Math.max(0, total - (now - start));

/* ---------- общие ---------- */
/* сколько слов нужно, чтобы режим имел смысл */
export const MIN_WORDS = { pairs: 3, cloze: 1, letters: 1, phrase: 1, sprint: 4 };
/* рекорд: для пар меньше — лучше, для спринта больше — лучше. Возвращает true, если value — новый рекорд */
export function isRecord(mode, value, best) { if (best == null) return true; return mode === 'pairs' ? value < best : value > best; }
