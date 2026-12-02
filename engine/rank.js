/* Звания: «Путь слова» — от чужеземца до слагателя мифов.
   Опыт начисляю я (Claude) после каждого отчёта: me/progress.js → XP = [{date, lines: [[±N, 'за что'], …]}].
   Ориентир цен — RULES ниже, но по ситуации даю больше или меньше. Опыт можно потерять: сначала гаснет звезда, потом звание.
   Эпоха = уровень: в эпоху A2 не пустит один опыт, нужен подтверждённый уровень (LEVEL в me/progress.js, ставлю после среза).
   S.rankSeen — последняя показанная ступень: при расхождении сайт показывает посвящение или лишение. */
import { S, save, route, show, crumbs, esc, dayName, plural } from './core.js';
import { XP, LEVEL } from '../me/progress.js';

export const EPOCHS = [
  { lv: 'A1', name: 'Древний остров', sub: 'саги и руны', c: 'var(--mute)' },
  { lv: 'A2', name: 'Кентерберийский путь', sub: 'дороги Чосера, XIV век', c: 'var(--at)' },
  { lv: 'B1', name: 'Театр «Глобус»', sub: 'сцена Шекспира, 1600', c: 'var(--for)' },
  { lv: 'B2', name: 'Туманный Лондон', sub: 'наши дни', c: 'var(--the)' },
];
export const RANKS = [
  { name: 'Чужеземец', lore: 'Пришёл из-за моря, ни слова на их языке. Но пришёл.', art: 'Гюстав Доре, «Сказание о старом мореходе»' },
  { name: 'Слушающий у огня', lore: 'Сидит у очага и понимает, о чём спорят.', art: 'Иллюстрация к «Беовульфу», 1908' },
  { name: 'Нарекающий', lore: 'Знает имена вещей, а значит, может их позвать.', art: 'Уильям Блейк, «Адам и звери»' },
  { name: 'Путник', lore: 'В дороге и сам находит слова, без подсказки.', art: 'Уильям Блейк, «Кентерберийские паломники Чосера»' },
  { name: 'Рассказчик', lore: 'Рассказывает истории попутчикам, и они слушают до конца.', art: 'Форд Мэдокс Браун, «Чосер при дворе Эдуарда III»' },
  { name: 'Летописец', lore: 'Записывает увиденное так, что другие видят это сами.', art: 'Джеймс Дойл Пенроуз, «Последняя глава» (Беда Достопочтенный)' },
  { name: 'Лицедей', lore: 'Говорит чужими голосами: шутит, спорит, утешает.', art: 'Эжен Делакруа, «Гамлет и череп Йорика»' },
  { name: 'Сочинитель', lore: 'Пишет своё, а не переводит чужое.', art: 'Мартин Друсхут, портрет Шекспира, 1623' },
  { name: 'Бард', lore: 'Его слушает целый зал, и никто не смотрит в телефон.', art: 'Джон Мартин, «Бард»' },
  { name: 'Мастер слова', lore: 'Выбирает из десяти слов то единственное.', art: 'Сэмюэл Джонсон, автор первого великого словаря (по Рейнольдсу)' },
  { name: 'Сказитель', lore: 'Хранит чужие мифы и рассказывает их носителям языка.', art: 'Чарльз Диккенс на публичном чтении, 1867' },
  { name: 'Слагатель мифов', lore: 'Создаёт свои.', art: 'Джек Уордлворт по Мункачи, «Слепой Мильтон диктует „Потерянный рай“»' },
];
export const SECRET = { name: 'Миф', lore: 'Теперь рассказывают о тебе.', art: 'Гюстав Доре, «Королевские идиллии»' };
const STEPS = [0, 440, 1320, 2530, 4020, 5740, 7680, 9830, 12170, 14700, 17400, 20260, 23290, 26470, 29800, 33280, 36900, 40660, 44560, 48580, 52740, 57020, 61430, 65950];
const XP_SECRET = 80000;

/* За что и сколько. Ориентир, а не таблица: за трудное, честное и новое даю больше, за «на автомате» меньше. */
export const RULES = [
  ['Перевод: верно с первой попытки', '+4 за предложение'],
  ['Разминка и повтор своих ошибок: верно с первой попытки', '+3…+5 за предложение'],
  ['Ошибка дня исправлена с первой попытки', '+10'],
  ['Тест дня: верно с первой попытки', '+1 за вопрос'],
  ['Письмо Mr. X', '+1 за 5 слов, плюс до +30 за то, что тема дня применена верно'],
  ['Говорение (диктовка)', '+10…+25'],
  ['Повторение фраз', '+1 за карточку, +15 если вспомнил 60% и больше'],
  ['Задание блока сделано и записано в поле (чтение, shadowing, видео, монолог)', '+10…+25'],
  ['Свой вопрос по существу («после can всегда инфинитив?»)', '+10'],
  ['План дня закрыт полностью', '+20'],
  ['Ошибка «уходит» (первый чистый отчёт)', '+30'],
  ['Ошибка побеждена (три чистых отчёта)', '+100'],
  ['Цель недели взята', '+50 за каждую'],
  ['Срез подтвердил новый уровень', '+300 и открывается новая эпоха'],
  ['«Мой вариант верный» на неверном ответе', '−10'],
  ['Одна и та же ошибка три отчёта подряд', '−10 за каждую такую'],
  ['Повторение фраз пропущено, когда были карточки к повтору', '−15'],
  ['День без модуля и без минимального дня', '−40'],
];

const lvIdx = Math.max(0, EPOCHS.findIndex(e => e.lv === LEVEL));
const days = () => (XP || []).slice().sort((a, b) => a.date < b.date ? -1 : 1);
const sum = d => d.lines.reduce((s, l) => s + (+l[0] || 0), 0);
export function total() { let t = 0; for (const d of days()) t = Math.max(0, t + sum(d)); return t; }
/* ступень 0…23 (звание k>>1, звезда k&1), 24 = тайное. Выше эпохи подтверждённого уровня не поднимается. */
export function step(xp = total()) {
  let k = 0; STEPS.forEach((v, i) => { if (xp >= v) k = i; });
  if (xp >= XP_SECRET) k = 24;
  const cap = lvIdx >= 3 ? 24 : (lvIdx + 1) * 6 - 1;
  return { k: Math.min(k, cap), held: k > cap };
}
export function info(k) {
  if (k >= 24) return { k, r: SECRET, idx: 12, ep: EPOCHS[3], stars: 0, img: 'img/rank/r13.jpg' };
  const idx = k >> 1; return { k, idx, r: RANKS[idx], ep: EPOCHS[Math.floor(idx / 3)], stars: (k & 1) + 1, img: `img/rank/r${String(idx + 1).padStart(2, '0')}.jpg` };
}
const medal = (i, size, dim) => `<span class="medal${dim ? ' dim' : ''}" style="--c:${i.ep.c};--s:${size}px"><img src="${i.img}" alt=""></span>`;
const stars = n => n ? `<span class="rstars">${'✦'.repeat(n)}</span>` : '';
const signed = n => (n >= 0 ? '+' : '−') + Math.abs(n);

/* строка на главной */
export function rankLine() {
  const xp = total(), { k, held } = step(xp), i = info(k), last = days().slice(-1)[0];
  const next = k >= 24 ? null : k === 23 ? XP_SECRET : STEPS[k + 1], from = k >= 24 ? XP_SECRET : STEPS[k];
  const p = next ? Math.max(2, Math.min(100, (xp - from) / (next - from) * 100)) : 100;
  setTimeout(ceremony, 0);
  return `<a class="rankcard" href="#/rank" style="--c:${i.ep.c}">${medal(i, 68)}
    <span class="rc-mid"><span class="rc-ep">${i.ep.lv} · ${esc(i.ep.name)}</span><span class="rc-name">${esc(i.r.name)}${i.stars ? `<span class="rc-st">${'✦'.repeat(i.stars)}</span>` : ''}</span>
      <span class="rc-bar"><i style="width:${held ? 100 : p.toFixed(0)}%"></i></span>
      <span class="rc-sub">${held ? 'дальше нужен срез, подтверждающий уровень' : next ? `до следующей ступени ${(next - xp).toLocaleString('ru-RU')}` : 'вершина'}</span></span>
    <span class="rc-xp"><b>${xp.toLocaleString('ru-RU')}</b><span>опыта</span>${last ? `<span class="rc-last ${sum(last) < 0 ? 'neg' : ''}">${signed(sum(last))} за ${dayName(last.date)}</span>` : ''}</span></a>`;
}

/* посвящение и лишение */
let open = false;
function ceremony() {
  if (open || document.querySelector('.rite')) return;
  const { k } = step(), seen = S.rankSeen;
  if (seen === k) return;
  const up = seen == null || k > seen, prev = seen == null ? null : info(seen), i = info(k), newRank = !prev || prev.idx !== i.idx;
  const title = seen == null ? 'Посвящение' : up ? (newRank ? 'Новое звание' : 'Вторая звезда') : (newRank ? 'Лишение звания' : 'Звезда погасла');
  const text = seen == null ? 'Путь начинается. ' + i.r.lore : up ? (newRank ? i.r.lore : `${i.r.name}: вторая звезда зажжена.`)
    : (newRank ? `Опыт сгорел. Ты снова ${i.r.name}. Звание возвращают делом.` : `Одна звезда погасла. ${i.r.name} остаётся, но путь назад открыт.`);
  open = true;
  const el = document.createElement('div'); el.className = 'rite' + (up ? '' : ' down'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="rite-b">${medal(i, 170, !up)}<p class="rite-t">${title}</p><h2>${esc(i.r.name)} ${stars(i.stars)}</h2>
    <p class="mute">${i.ep.lv} · ${esc(i.ep.name)}, ${esc(i.ep.sub)}</p><p class="rite-l">${esc(text)}</p>
    <button class="btn" type="button">${up ? 'Принимаю' : 'Принимаю и возвращаюсь к делу'}</button><small class="mute">${esc(i.r.art)}</small></div>`;
  const close = () => { el.remove(); open = false; S.rankSeen = k; save(); removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape' || e.key === 'Enter') close(); };
  el.querySelector('button').onclick = close; addEventListener('keydown', key);
  document.body.append(el); el.querySelector('button').focus();
}

/* страница званий */
function rankPage() {
  const xp = total(), { k, held } = step(xp), cur = info(k);
  const row = r => {
    const base = r * 2, got = k >= base, isCur = (k >> 1) === r && k < 24, i = info(base), gate = Math.floor(r / 3) > lvIdx;
    return `<div class="lrow${isCur ? ' cur' : ''}${got ? '' : ' far'}">${medal(i, isCur ? 64 : 48, !got)}<span><b>${esc(RANKS[r].name)}</b> <span class="rstars2">${[0, 1].map(s => `<i class="${k >= base + s ? 'on' : ''}" style="--c:${i.ep.c}">✦</i>`).join('')}</span>
      <small class="mute">${got ? esc(RANKS[r].lore) : gate ? 'эпоха откроется, когда срез подтвердит уровень ' + i.ep.lv : esc(RANKS[r].lore)}</small></span>
      <small class="mute lxp">${STEPS[base].toLocaleString('ru-RU')}</small></div>`;
  };
  const eps = [3, 2, 1, 0].map(e => `<section class="lep" style="--c:${EPOCHS[e].c}"><h3><span class="lv">${EPOCHS[e].lv}</span> ${esc(EPOCHS[e].name)} <small class="mute">· ${esc(EPOCHS[e].sub)}</small></h3>
    ${[2, 1, 0].map(j => row(e * 3 + j)).join('')}</section>`).join('');
  const journal = days().reverse();
  show(`<h1>Путь слова</h1>
  <p class="mute">От чужеземца до слагателя мифов: четыре эпохи английского, в каждой три звания по две звезды. Эпоха = твой уровень, переход в следующую подтверждает срез. Опыт начисляю я после каждого отчёта, его можно и потерять.</p>
  <div class="rnow">${medal(cur, 120)}<div><p class="mute">${cur.ep.lv} · ${esc(cur.ep.name)}</p><h2>${esc(cur.r.name)} ${stars(cur.stars)}</h2><p>${esc(cur.r.lore)}</p>
    <p class="mute">${xp.toLocaleString('ru-RU')} опыта${held ? ' · дальше эпоха ' + EPOCHS[lvIdx + 1].lv + ': ждёт подтверждения уровня на срезе' : k < 24 ? ' · до следующей ступени ' + ((k === 23 ? XP_SECRET : STEPS[k + 1]) - xp).toLocaleString('ru-RU') : ''}</p></div></div>
  <section class="lep secret"><div class="lrow${k >= 24 ? ' cur' : ' far'}">${k >= 24 ? medal(info(24), 64) : '<span class="medal q" style="--s:48px">?</span>'}<span><b>${k >= 24 ? SECRET.name : 'Тайное звание'}</b><small class="mute">${k >= 24 ? esc(SECRET.lore) : 'откроется тому, кто дойдёт'}</small></span><small class="mute lxp">${XP_SECRET.toLocaleString('ru-RU')}</small></div></section>
  ${eps}
  <h2>Журнал опыта</h2>
  ${journal.length ? journal.map(d => `<details class="xpd"><summary><span>${dayName(d.date)}</span><b>${signed(sum(d))}</b></summary><table class="ex">${d.lines.map(l => `<tr><td>${signed(+l[0])}</td><td>${esc(l[1])}</td></tr>`).join('')}</table></details>`).join('') : '<p class="mute">Опыт появится после первого отчёта.</p>'}
  <h2>За что опыт</h2>
  <p class="mute">Ориентир. По ситуации даю больше или меньше: за трудное, честное и новое больше, за сделанное на автомате меньше.</p>
  <table class="ex">${RULES.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>`,
  crumbs(['#/', 'Главная'], 'Звания'));
}
export function register() { route(/^rank$/, rankPage); }
