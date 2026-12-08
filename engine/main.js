/* Точка входа: главная «Сегодня», настройки (бэкап), верхнее меню, запуск. */
import { S, CAT, loadCatalog, route, render, show, esc, dayName, exportState, importState, hasData, setNavHook, DAY, plural, redirect } from './core.js';
import * as grammar from './grammar.js';
import * as srs from './srs.js';
import * as days from './days.js';
import * as method from './method.js';
import * as progress from './progress.js';
import * as search from './search.js';
import * as words from './words.js';
import * as vocab from './vocab.js';
import * as rank from './rank.js';
import { cloudStart, cloudLogin, cloudLogout, cloudSyncNow, cloudAfterImport, cloudUser, cloudStatus, cloudLastSync, cloudEnabled, onCloud } from './sync.js';

const BACKUP_DAYS = 7;
const STATUS = { ok: '☁ всё сохранено', saving: '⟳ сохраняю…', offline: '⚠ нет интернета, сохраню позже', error: '⚠ ошибка синхронизации', signedout: 'не выполнен вход', off: 'выключено' };

function todayPage() {
  const last = days.latest(), due = srs.todayList().length, vdue = vocab.dueCount(), errs = progress.activeErrors();
  const every = cloudUser() ? 30 : BACKUP_DAYS; // с облаком файл — запасной вариант, раз в месяц
  const stale = hasData() && Date.now() - (S.backupAt || S.created || Date.now()) > every * DAY; // первые дни не напоминаем
  show(`${stale ? `<div class="trap warn"><b>Сделай бэкап прогресса.</b> ${S.backupAt ? 'Последний был ' + plural(Math.floor((Date.now() - S.backupAt) / DAY), 'день', 'дня', 'дней') + ' назад.' : 'Ты ещё ни разу его не делал.'} ${cloudUser() ? 'Облако сохраняет прогресс, файл — запасная копия.' : 'Прогресс хранится только в этом браузере.'} <a href="#/settings">Скачать прогресс →</a></div>` : ''}
  <h1>Сегодня</h1>${rank.rankLine()}${progress.goalsHtml()}${method.planWidget()}
  <div class="list">
  ${last ? `<a class="row" href="#/day/${last.id}"><span class="num">☀</span><span><b>${dayName(last.date)} · ${esc(last.title)}</b><small>${esc(last.focus)}</small></span>${days.badge(last.id)}</a>` : ''}
  <a class="row" href="#/review"><span class="num">↻</span><span><b>Повторение фраз</b><small>Каждый день первым делом, до ${srs.CAP} фраз ≈ 10 минут</small></span><span class="badge ${due ? '' : 'ok'}">${due ? 'на сегодня: ' + due : 'норма сделана'}</span></a>
  <a class="row" href="#/vocab"><span class="num">⇄</span><span><b>Тренажёр слов</b><small>Узнаю и пишу, ≈ 10 минут. Не угаданные можно гонять</small></span><span class="badge ${vdue ? '' : 'ok'}">${vdue ? 'на сегодня: ' + vdue : 'норма сделана'}</span></a>
  <a class="row" href="#/words"><span class="num">Aa</span><span><b>Мои слова</b><small>Счётчик словаря, свои слова, тест раз в месяц</small></span><span class="badge">${(() => { const lt = words.lastTest(); return lt ? '≈ ' + lt.est + ' слов' : 'тест не пройден'; })()}</span></a>
  <a class="row" href="#/progress"><span class="num">↗</span><span><b>Мой прогресс</b><small>Ошибки, точность перевода, фразы, срезы</small></span><span class="badge ${errs ? '' : 'ok'}">активных ошибок: ${errs}</span></a>
  </div>`, '');
  method.wirePlan();
}

function settings() {
  const n = (o) => Object.keys(o || {}).length;
  const u = cloudUser(), st = cloudStatus();
  show(`<h1>Настройки и бэкап</h1>
  <h2>Облако</h2>
  ${u ? `<div class="rule">Вход выполнен: <b>${esc(u.email || u.displayName || '')}</b>. Прогресс сохраняется в облако автоматически, через пару секунд после каждого действия. На телефоне войди тем же Google-аккаунтом, и прогресс будет общий.<br><span class="mute">Статус: ${STATUS[st] || st}${cloudLastSync() ? ' · последняя синхронизация ' + new Date(cloudLastSync()).toLocaleTimeString('ru-RU') : ''}</span></div>
  <div class="btns"><button class="btn alt" id="csync">Синхронизировать сейчас</button><button class="btn alt" id="cout">Выйти</button></div>`
  : `<div class="rule">Войди через Google, и прогресс будет храниться в облаке. Он не пропадёт при очистке браузера и будет общим на компьютере и телефоне. При первом входе весь текущий прогресс этого браузера загрузится в облако.</div>${cloudEnabled() && st !== 'signedout' ? '<p class="mute">Подключаюсь…</p>' : '<div class="btns"><button class="btn" id="cin">Войти через Google</button></div>'}`}
  <p class="mute" id="cmsg" aria-live="polite"></p>
  <h2>Файл-бэкап</h2>
  <div class="rule">Запасная копия на случай, если что-то случится с облаком или аккаунтом. ${u ? 'Раз в месяц' : 'Раз в неделю'} сохраняй файл и клади его в папку <code>backups</code> проекта или в своё облако (Google Drive и т.п.).</div>
  <table class="ex"><tr><td>Последний бэкап</td><td><b>${S.backupAt ? new Date(S.backupAt).toLocaleString('ru-RU') : 'не было'}</b></td></tr>
  <tr><td>Ответов в тестах</td><td>${n(S.tests.q)}</td></tr><tr><td>Модулей дня начато</td><td>${n(S.days)}</td></tr><tr><td>Карточек</td><td>${n(S.srs)}</td></tr></table>
  <div class="btns"><button class="btn" id="exp">⬇ Скачать прогресс</button><label class="btn alt" for="imp">Восстановить из файла</label><input type="file" id="imp" accept=".json,application/json" hidden></div>
  <p class="mute" id="msg" aria-live="polite"></p>
  <h2>Перенос на другое устройство</h2><p class="mute">На старом: «Скачать прогресс» (или ⬇ в шапке). Перекинь файл на новое устройство (телефон, другой ПК). На новом: открой сайт и нажми «Восстановить из файла». Восстановление заменяет весь прогресс на этом устройстве.</p>`, '');
  const cm = document.getElementById('cmsg'), b = id => document.getElementById(id);
  if (b('cin')) b('cin').onclick = () => { cm.textContent = 'Открываю окно входа Google…'; cloudLogin().then(() => settings()).catch(e => { cm.textContent = 'Вход не удался: ' + (e.code || e.message); }); };
  if (b('csync')) b('csync').onclick = () => { cm.textContent = 'Синхронизирую…'; cloudSyncNow().then(() => { cm.textContent = 'Готово.'; }); };
  if (b('cout')) b('cout').onclick = () => { if (confirm('Выйти из облака на этом устройстве? Прогресс в браузере останется, но перестанет синхронизироваться.')) cloudLogout().then(() => settings()); };
  document.getElementById('exp').onclick = () => { exportState(); document.getElementById('msg').textContent = 'Файл сохранён в «Загрузки».'; };
  document.getElementById('imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    if (hasData() && !confirm('Заменить весь текущий прогресс на этом устройстве данными из файла?')) return;
    f.text().then(t => { importState(JSON.parse(t)); if (cloudUser()) cloudAfterImport(); document.getElementById('msg').textContent = 'Прогресс восстановлен.'; setTimeout(() => location.hash = '#/', 800); })
      .catch(err => { document.getElementById('msg').textContent = 'Не получилось: ' + err.message; });
  };
}

/* ---------- меню ---------- */
const NAV = [['', 'Сегодня'], ['days', 'Дни'], ['grammar', 'Грамматика'], ['review', 'Повторение'], ['progress', 'Прогресс'], ['method', 'Методика'], ['search', '🔍', 'Поиск'], ['settings', '⚙', 'Настройки и бэкап']];
function nav(path) {
  const top = path.split('/')[0], sect = top === 'g' ? 'grammar' : top === 'day' ? 'days' : top;
  const due = srs.todayList().length;
  document.getElementById('nav').innerHTML = NAV.map(([h, t, title]) => `<a href="#/${h}" class="${sect === h ? 'on' : ''}" ${title ? `title="${title}" aria-label="${title}"` : ''}>${t}${h === 'review' && due ? `<span class="dot">${due}</span>` : ''}</a>`).join('');
}

/* офлайн и установка на телефон: манифест + service worker (sw.js в корне сайта) */
function offlineSetup() {
  /* манифест и иконки подключены в index.html */
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || local)) navigator.serviceWorker.register('sw.js').catch(e => console.warn('офлайн недоступен', e));
}
offlineSetup();

(async function start() {
  try { await loadCatalog(); } catch (e) {
    document.getElementById('app').innerHTML = `<h1>Сайт не загрузился</h1><p>Не удалось прочитать <code>content/catalog.json</code>. Если открываешь файл с диска, открой сайт по ссылке GitHub Pages: модули работают только через сервер.</p>`; return;
  }
  srs.enrollDecks();
  [grammar, srs, days, method, progress, search, words, vocab, rank].forEach(m => m.register());
  route(/^$/, todayPage);
  route(/^settings$/, settings);
  // старые ссылки вида #/to-be/need/test → #/g/to-be/need/test
  route(/^([\w-]+)(\/.*)?$/, (id, rest) => { if (CAT.grammar.some(t => t.id === id && t.ready)) redirect('#/g/' + id + (rest || '')); else redirect('#/'); });
  setNavHook(nav);
  // значок облака в шапке
  const dl = document.createElement('button'); dl.className = 'dlbtn'; dl.innerHTML = '⬇<span> Скачать прогресс</span>'; dl.title = 'Скачать прогресс в файл'; dl.setAttribute('aria-label', 'Скачать прогресс в файл');
  dl.onclick = () => { exportState(); dl.innerHTML = '✓<span> Скачано</span>'; setTimeout(() => dl.innerHTML = '⬇<span> Скачать прогресс</span>', 1500); };
  const ci = document.createElement('a'); ci.id = 'cloud'; ci.href = '#/settings'; document.querySelector('.bar1').append(dl, ci);
  const paint = s => { ci.textContent = { ok: '☁', saving: '⟳', offline: '⚠', error: '⚠', signedout: '☁?' }[s] || ''; ci.title = STATUS[s] || ''; ci.className = 'cloud ' + s; };
  onCloud(s => { paint(s); if (location.hash === '#/settings' && !document.activeElement.matches('input,textarea')) settings(); });
  cloudStart(() => { if (!document.activeElement.matches('input,textarea')) render(true); });
  addEventListener('hashchange', render);
  /* таймер блока идёт, а ты на другой странице: плашка внизу с временем и кнопкой «стоп» */
  const pill = document.createElement('div'); pill.className = 'tpill'; pill.hidden = true; document.body.append(pill);
  const paintPill = () => { const r = method.runningTimer(), home = !location.hash || location.hash === '#/';
    if (!r || home) { pill.hidden = true; return; }
    if (pill.hidden || pill.dataset.k !== r.k + r.i) { pill.innerHTML = `<a href="#/">⏱ <span class="tpn"></span> <b class="tpv"></b></a><button type="button" title="Остановить и записать минуты">■ стоп</button>`; pill.dataset.k = r.k + r.i;
      pill.querySelector('button').onclick = () => { const add = method.stopTimer(r.k); pill.hidden = true; pill.dataset.k = ''; const n = document.createElement('div'); n.className = 'tpill'; n.textContent = add ? `Записано: +${add} мин в «${r.name}»` : 'Таймер остановлен'; document.body.append(n); setTimeout(() => n.remove(), 2500); }; }
    pill.querySelector('.tpn').textContent = r.name; pill.querySelector('.tpv').textContent = r.label; pill.hidden = false; };
  setInterval(paintPill, 1000); addEventListener('hashchange', paintPill);
  render();
})();
