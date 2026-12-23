/* Облачная синхронизация прогресса через Firebase (Firestore + вход через Google).
   Данные: users/{uid}/parts/{часть} = { data: JSON-строка, updated: ms }.
   Части: tests, srs, plan, retro, books, meta, days-2026 и дальше days-ГГГГ-ММ (дни по месяцам, чтобы документ не упёрся в предел 1 МиБ).
   Как решаются конфликты:
     sent[часть]  — отпечаток того, что последним было синхронизировано (хранится в браузере);
     dirty[часть] — когда часть локально изменилась после синхронизации.
     Пришло из облака, а локально изменений нет → берём облачную версию целиком.
     Изменилось и там, и там → объединяем ключи; при совпадении ключа побеждает более свежая сторона.
   Библиотека Firebase грузится только при включённом облаке, обычная загрузка сайта не замедляется. */
import { S, save, setSaveHook, isStale } from './core.js';
import { mark, marksOnly, splitDays, merge, mergeDepth, applyDays } from './sync-core.js';
import CONFIG from './firebase-config.js';

const V = '13.4.0', CDN = `https://www.gstatic.com/firebasejs/${V}/`;
const FLAG = 'eng-cloud', SENT = 'eng-cloud-sent', DIRTY = 'eng-cloud-dirty', DEBOUNCE = 2000;
const rd = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
let sent = marksOnly(rd(SENT)), dirty = rd(DIRTY);
const put = (k, v) => { if (isStale()) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.error(e); } }; // нет места: про это скажет save()
const persist = () => { put(SENT, sent); put(DIRTY, dirty); };
if (localStorage.getItem(SENT)) put(SENT, sent); // старая полная копия заменяется отпечатками и освобождает место
let ready = false, connecting = null; // ready: облако прочитано и слито. До этого писать в облако нельзя — затрём чужие ответы
let fb = null, user = null, timer = null, status = 'off', lastSync = 0, unsub = null, onChange = () => {};
const listeners = [];

export const cloudUser = () => user;
export const cloudStatus = () => status;
export const cloudLastSync = () => lastSync;
export const cloudEnabled = () => localStorage.getItem(FLAG) === '1';
export const onCloud = f => listeners.push(f);
const set = s => { status = s; listeners.forEach(f => { try { f(s); } catch (e) {} }); };

/* ---------- части состояния ---------- */
function parts() {
  const p = { tests: S.tests, srs: S.srs, srslog: S.srsLog || {}, words: S.words || {}, vocab: S.vocab || {}, vlog: S.vlog || {}, vmonth: S.vmonth || {}, vtest: S.vtest || {}, whist: S.whist || {}, games: S.games || {}, plan: S.plan, retro: S.retro, books: S.books || {}, meta: { backupAt: S.backupAt || 0, created: S.created || 0, rankSeen: S.rankSeen ?? null } };
  return Object.assign(p, splitDays(S.days));
}
function setPart(name, data) {
  if (name === 'meta') { S.backupAt = data.backupAt || 0; S.created = data.created || S.created; if (data.rankSeen != null) S.rankSeen = data.rankSeen; return; }
  if (name.startsWith('days-')) { applyDays(S.days, name, data); return; } // дни обновляются на месте: открытая страница модуля держит на них ссылку
  if (name === 'srslog') { S.srsLog = data; return; }
  S[name] = data;
}
function receive(name, r) { // r = {data, updated} из облака
  if (isStale() || mark(r.data || '{}') === sent[name]) return false;
  const remote = JSON.parse(r.data || '{}'), localJson = JSON.stringify(parts()[name] || {});
  if (!dirty[name] && sent[name] !== undefined && mark(localJson) === sent[name]) setPart(name, remote); // локально не трогали
  else {
    const local = parts()[name] || {}, d = mergeDepth(name), remoteWins = (r.updated || 0) >= (dirty[name] || 0);
    if (name === 'meta') setPart(name, { backupAt: Math.max(local.backupAt || 0, remote.backupAt || 0), created: Math.min(local.created || Infinity, remote.created || Infinity), rankSeen: (remoteWins ? remote.rankSeen : local.rankSeen) ?? local.rankSeen ?? remote.rankSeen ?? null });
    else setPart(name, remoteWins ? merge(local, remote, d) : merge(remote, local, d));
  }
  sent[name] = mark(r.data || '{}');
  const now = JSON.stringify(parts()[name] || {});
  if (now === r.data) delete dirty[name]; else dirty[name] = dirty[name] || Date.now();
  return true;
}
function markDirty() {
  const p = parts(), t = Date.now(); let ch = false;
  /* до первого чтения облака часть без отпечатка не помечаем: на новом устройстве пустое состояние стало бы «свежее» облачного */
  for (const name in p) if (!dirty[name] && (ready || sent[name] !== undefined) && mark(JSON.stringify(p[name])) !== sent[name]) { dirty[name] = t; ch = true; }
  if (ch) put(DIRTY, dirty);
}

/* ---------- Firebase ---------- */
async function load() {
  if (fb) return fb;
  const [app, auth, fs] = await Promise.all(['app', 'auth', 'firestore'].map(m => import(CDN + `firebase-${m}.js`)));
  const a = app.initializeApp(CONFIG);
  const db = fs.initializeFirestore(a, { localCache: fs.persistentLocalCache() });
  fb = { auth, fs, A: auth.getAuth(a), db };
  return fb;
}
const col = () => fb.fs.collection(fb.db, 'users', user.uid, 'parts');

async function push() {
  if (!user || isStale()) return;
  if (!ready) return connect();
  markDirty();
  const p = parts(), names = Object.keys(dirty).filter(n => n in p);
  if (!names.length) { set(navigator.onLine ? 'ok' : 'offline'); return; }
  set('saving');
  const now = Date.now(), json = {};
  names.forEach(n => json[n] = JSON.stringify(p[n]));
  try {
    await Promise.all(names.map(n => fb.fs.setDoc(fb.fs.doc(col(), n), { data: json[n], updated: now })));
    names.forEach(n => { sent[n] = mark(json[n]); if (JSON.stringify(parts()[n]) === json[n]) delete dirty[n]; });
    persist(); lastSync = Date.now(); set(navigator.onLine ? 'ok' : 'offline');
  } catch (e) { console.error(e); set(navigator.onLine ? 'error' : 'offline'); }
}
function schedule() { if (!cloudEnabled()) return; markDirty(); if (!user) return; // вход ещё не готов или нет сети: время правки уже отмечено
  clearTimeout(timer); set('saving'); timer = setTimeout(push, DEBOUNCE); }

/* одно подключение за раз; не вышло (нет сети) — повторится при следующем сохранении или когда сеть вернётся */
function connect() {
  if (!connecting) connecting = readCloud().catch(e => { console.error(e); set(navigator.onLine ? 'error' : 'offline'); }).finally(() => { connecting = null; });
  return connecting;
}
async function readCloud() {
  set('saving');
  const snap = await fb.fs.getDocsFromServer(col()); // именно с сервера: пустой кэш выглядел бы как пустое облако
  lastSync = Date.now();
  let changed = false;
  snap.forEach(doc => { if (receive(doc.id, doc.data())) changed = true; });
  for (const n in parts()) if (sent[n] === undefined) dirty[n] = dirty[n] || 1; // в облаке такой части ещё нет
  ready = true; persist(); if (changed) { save(); onChange(); }
  await push();
  if (unsub) unsub();
  unsub = fb.fs.onSnapshot(col(), s => {
    let ch = false;
    s.docChanges().forEach(c => { if (!c.doc.metadata.hasPendingWrites && receive(c.doc.id, c.doc.data())) ch = true; });
    if (ch) { persist(); save(); lastSync = Date.now(); set('ok'); onChange(); }
  }, e => { console.error(e); set(navigator.onLine ? 'error' : 'offline'); });
}

/* ---------- действия ---------- */
export async function cloudStart(cb) {
  if (cb) onChange = cb;
  if (!cloudEnabled()) return;
  set('saving');
  try {
    await load();
    fb.auth.onAuthStateChanged(fb.A, async u => {
      const was = user && user.uid; user = u;
      if (!u) { if (unsub) unsub(); unsub = null; ready = false; set('signedout'); return; }
      if (was !== u.uid) await connect();
    });
  } catch (e) { console.error(e); set(navigator.onLine ? 'error' : 'offline'); }
}
export async function cloudLogin() {
  await load();
  localStorage.setItem(FLAG, '1');
  const prov = new fb.auth.GoogleAuthProvider();
  try { await fb.auth.signInWithPopup(fb.A, prov); }
  catch (e) { if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return fb.auth.signInWithRedirect(fb.A, prov); localStorage.removeItem(FLAG); throw e; }
  if (!user || user.uid !== fb.A.currentUser.uid) { user = fb.A.currentUser; await connect(); }
  fb.auth.onAuthStateChanged(fb.A, u => { if (!u) { user = null; ready = false; set('signedout'); } });
}
export async function cloudLogout() {
  if (unsub) unsub(); unsub = null;
  if (fb) await fb.auth.signOut(fb.A);
  localStorage.removeItem(FLAG); user = null; ready = false; sent = {}; dirty = {}; persist(); set('off');
}
export const cloudSyncNow = () => push();
export const cloudAfterImport = () => { const p = parts(); for (const n in p) dirty[n] = Date.now(); persist(); return push(); };

setSaveHook(schedule);
addEventListener('online', () => user && push());
addEventListener('offline', () => user && set('offline'));
