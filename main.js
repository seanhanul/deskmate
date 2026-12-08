'use strict';
const { app, BrowserWindow, ipcMain, shell, Tray, Menu, nativeImage, safeStorage, screen, Notification } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const crypto = require('crypto');

// ---------- 저장소 ----------
const DATA_FILE = () => path.join(app.getPath('userData'), 'deskmate-data.json');
const SECRET_FILE = () => path.join(app.getPath('userData'), 'secrets.bin');

const DEFAULT_DATA = {
  memo: '',
  ddays: [],
  settings: {
    alwaysOnTop: false,
    opacity: 1,
    accent: 'indigo',
    dark: false,
    autoLaunch: true,
    workEnd: '18:00',
    workDays: [1, 2, 3, 4, 5],
    refreshMin: 5,
    calendars: [],          // 표시할 캘린더 id (비어 있으면 기본 캘린더)
    taskListId: '',         // 기본 할 일 목록
    showUndatedTasks: true,
    weather: { name: '대구', lat: 35.8714, lon: 128.6014 },
    pomo: { focus: 25, short: 5, long: 15, longEvery: 4, autoStart: false, sound: true },
    notionViews: [
      {
        id: 'v-jobs',
        name: '채용 공고',
        notionId: '42ed3263134c81bd93d8da332b7be427',
        kind: 'database',
        statusProp: '상태',
        dateProp: '마감일',
        hideStatuses: ['새 공고', '최종 합격', '서류 탈락', '면접 탈락', '패스'],
        extraProps: ['회사', '추천']
      }
    ]
  },
  focus: { days: {} },
  bounds: null
};

function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
let data = null;
function loadData() {
  const d = readJSON(DATA_FILE(), {});
  data = { ...structuredClone(DEFAULT_DATA), ...d };
  data.settings = { ...structuredClone(DEFAULT_DATA.settings), ...(d.settings || {}) };
  data.settings.pomo = { ...DEFAULT_DATA.settings.pomo, ...(d.settings?.pomo || {}) };
  data.focus = { days: {}, ...(d.focus || {}) };
  if (!data.settings.widgetV2) { data.bounds = null; data.settings.widgetV2 = true; } // 기본 크기 변경 반영
  if (!data.settings.widgetV1) {
    data.settings.alwaysOnTop = false;
    data.settings.autoLaunch = true;
    data.settings.widgetV1 = true;
    data.bounds = null;
  }
}
let saveTimer = null;
function saveData() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DATA_FILE() + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, DATA_FILE());
  }, 300);
}

function readSecrets() {
  try {
    const buf = fs.readFileSync(SECRET_FILE());
    const txt = safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(buf) : buf.toString('utf8');
    return JSON.parse(txt);
  } catch { return {}; }
}
function writeSecrets(s) {
  const txt = JSON.stringify(s);
  const buf = safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(txt) : Buffer.from(txt, 'utf8');
  fs.writeFileSync(SECRET_FILE(), buf);
}

// ---------- 창 ----------
let win = null;
let tray = null;
let quitting = false;

const DEF_W = 360, DEF_H = 610, MARGIN = 12;
function bottomRight(w, h) {
  const { workArea: wa } = screen.getPrimaryDisplay();
  return { x: wa.x + wa.width - w - MARGIN, y: wa.y + wa.height - h - MARGIN, width: w, height: h };
}
function dockBottomRight() {
  if (!win) return;
  const cur = win.getBounds();
  win.setBounds(bottomRight(cur.width, cur.height));
}

function createWindow() {
  const b = data.bounds || {};
  const pos = bottomRight(b.width || DEF_W, b.height || DEF_H);
  win = new BrowserWindow({
    ...pos,
    minWidth: 320,
    minHeight: 480,
    frame: false,
    transparent: false,
    resizable: true,
    skipTaskbar: true,                       // 작업표시줄에 안 보임
    ...(process.platform === 'win32' ? { type: 'toolbar' } : {}), // Alt+Tab 목록에도 안 보임
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    show: false,
    backgroundColor: data.settings.dark ? '#16171d' : '#f6f7fb',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false
    }
  });
  win.setAlwaysOnTop(!!data.settings.alwaysOnTop, 'floating');
  win.setOpacity(Math.min(1, Math.max(0.3, data.settings.opacity || 1)));
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  // 실행해도 다른 창의 포커스를 뺏지 않고 조용히 표시
  win.once('ready-to-show', () => win.showInactive());

  // 크기만 기억하고 위치는 항상 오른쪽 아래
  win.on('resized', () => { if (!mini) { const { width, height } = win.getBounds(); data.bounds = { width, height }; saveData(); } });
  // 바탕화면 보기(Win+D) 등으로 최소화되면 다시 표시
  win.on('minimize', () => setTimeout(() => { win.restore(); win.showInactive(); }, 50));
  win.on('close', (e) => {
    if (!quitting) { e.preventDefault(); win.hide(); }
  });
  win.on('focus', () => win.webContents.send('app:focus'));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  screen.on('display-metrics-changed', () => { if (!mini) dockBottomRight(); });
}

let mini = false;
let normalBounds = null;
const MINI_H = 58;
function setMini(on) {
  if (!win || on === mini) return mini;
  mini = on;
  if (on) {
    normalBounds = win.getBounds();
    win.setMinimumSize(260, MINI_H);
    win.setResizable(false);
    win.setBounds({ x: normalBounds.x, y: normalBounds.y + normalBounds.height - MINI_H, width: normalBounds.width, height: MINI_H });
  } else {
    win.setResizable(true);
    win.setMinimumSize(320, 480);
    const b = normalBounds || { ...win.getBounds(), height: DEF_H };
    const cur = win.getBounds();
    win.setBounds({ x: cur.x, y: cur.y + cur.height - b.height, width: b.width, height: b.height });
  }
  return mini;
}

function createTray() {
  const img = nativeImage.createFromPath(path.join(__dirname, 'assets', 'tray.png'));
  tray = new Tray(img);
  tray.setToolTip('DeskMate');
  const menu = Menu.buildFromTemplate([
    { label: '보이기', click: () => { win.show(); win.focus(); } },
    { label: '숨기기', click: () => win.hide() },
    { label: '오른쪽 아래로 이동', click: () => { win.show(); dockBottomRight(); } },
    { type: 'separator' },
    { label: '종료', click: () => { quitting = true; app.quit(); } }
  ]);
  tray.setContextMenu(menu);
  tray.on('click', () => { if (win.isVisible()) win.hide(); else { win.show(); win.focus(); } });
}

// ---------- 공통 HTTP ----------
async function httpJSON(url, opts = {}) {
  const res = await fetch(url, opts);
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { raw: text }; }
  if (!res.ok) {
    const msg = body?.error?.message || body?.message || body?.error_description || body?.error || `HTTP ${res.status}`;
    const err = new Error(typeof msg === 'string' ? msg : JSON.stringify(msg));
    err.status = res.status;
    throw err;
  }
  return body;
}

// ---------- Google OAuth (데스크톱 앱, PKCE + 루프백) ----------
// 배포판에 내장되는 OAuth 클라이언트 (oauth.json, 저장소에는 올리지 않음)
let BUILTIN = {};
try { BUILTIN = JSON.parse(fs.readFileSync(path.join(__dirname, 'oauth.json'), 'utf8')); } catch {}
function googleClient() {
  const s = readSecrets();
  const bId = String(BUILTIN.clientId || '').trim(), bSec = String(BUILTIN.clientSecret || '').trim();
  const cId = String(s.googleClientId || '').trim(), cSec = String(s.googleClientSecret || '').trim();
  // 직접 입력한 클라이언트는 내장 클라이언트와 다른 ID일 때만 사용 (예전 버전에서 입력한 값이 남아 있어도 내장값 우선)
  if (cId && cSec && cId !== bId) return { id: cId, secret: cSec, custom: true };
  if (bId && bSec) return { id: bId, secret: bSec, custom: false };
  if (cId && cSec) return { id: cId, secret: cSec, custom: true };
  return null;
}

const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/tasks'
].join(' ');

const b64url = (buf) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function googleConnect() {
  const s = readSecrets();
  const cl = googleClient();
  if (!cl) throw new Error('설정의 고급 항목에서 Google 클라이언트 ID와 보안 비밀번호를 입력하세요.');
  const verifier = b64url(crypto.randomBytes(48));
  const challenge = b64url(crypto.createHash('sha256').update(verifier).digest());
  const state = b64url(crypto.randomBytes(16));

  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/') { res.writeHead(404); res.end(); return; }
      const done = (ok, msg) => {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<html><body style="font-family:sans-serif;text-align:center;padding-top:80px">
          <h2>${ok ? 'DeskMate 연결 완료' : '연결 실패'}</h2><p>${msg}</p><p>이 창은 닫아도 됩니다.</p></body></html>`);
        server.close();
      };
      try {
        if (u.searchParams.get('state') !== state) throw new Error('state 불일치');
        if (u.searchParams.get('error')) throw new Error(u.searchParams.get('error'));
        const code = u.searchParams.get('code');
        const port = server.address().port;
        const tok = await httpJSON('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: cl.id,
            client_secret: cl.secret,
            code,
            code_verifier: verifier,
            grant_type: 'authorization_code',
            redirect_uri: `http://127.0.0.1:${port}`
          })
        });
        const cur = readSecrets();
        cur.googleToken = {
          access_token: tok.access_token,
          refresh_token: tok.refresh_token || cur.googleToken?.refresh_token,
          expires_at: Date.now() + (tok.expires_in - 60) * 1000
        };
        writeSecrets(cur);
        done(true, 'DeskMate로 돌아가세요.');
        if (win) { win.show(); win.focus(); }
        resolve(true);
      } catch (e) {
        done(false, e.message);
        reject(e);
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      const auth = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      auth.search = new URLSearchParams({
        client_id: cl.id,
        redirect_uri: `http://127.0.0.1:${port}`,
        response_type: 'code',
        scope: GOOGLE_SCOPES,
        code_challenge: challenge,
        code_challenge_method: 'S256',
        access_type: 'offline',
        prompt: 'consent',
        state
      }).toString();
      shell.openExternal(auth.toString());
    });
    setTimeout(() => { try { server.close(); } catch {} reject(new Error('시간 초과(5분)')); }, 5 * 60 * 1000);
  });
}

async function googleToken() {
  const s = readSecrets();
  const t = s.googleToken;
  if (!t) { const e = new Error('Google 미연결'); e.code = 'NO_GOOGLE'; throw e; }
  if (t.access_token && Date.now() < t.expires_at) return t.access_token;
  if (!t.refresh_token) { const e = new Error('Google 다시 연결 필요'); e.code = 'NO_GOOGLE'; throw e; }
  try {
    const tok = await httpJSON('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: (googleClient() || {}).id,
        client_secret: (googleClient() || {}).secret,
        refresh_token: t.refresh_token,
        grant_type: 'refresh_token'
      })
    });
    s.googleToken = { ...t, access_token: tok.access_token, expires_at: Date.now() + (tok.expires_in - 60) * 1000 };
    writeSecrets(s);
    return tok.access_token;
  } catch (e) {
    if (String(e.message).includes('invalid_grant') || e.status === 400) {
      delete s.googleToken; writeSecrets(s);
      const err = new Error('Google 연결이 만료되어 다시 연결해야 합니다.'); err.code = 'NO_GOOGLE'; throw err;
    }
    throw e;
  }
}

async function gapi(url, opts = {}) {
  const token = await googleToken();
  return httpJSON(url, {
    ...opts,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(opts.headers || {}) }
  });
}

const CAL = 'https://www.googleapis.com/calendar/v3';
const TASKS = 'https://tasks.googleapis.com/tasks/v1';

const google = {
  status: () => {
    const s = readSecrets();
    const cl = googleClient();
    return { hasClient: !!cl, builtin: !!(BUILTIN.clientId && BUILTIN.clientSecret), custom: !!cl?.custom, connected: !!s.googleToken?.refresh_token, clientId: s.googleClientId || '' };
  },
  setClient: ({ clientId, clientSecret }) => {
    const s = readSecrets();
    s.googleClientId = (clientId || '').trim();
    if (clientSecret) s.googleClientSecret = clientSecret.trim();
    if (!s.googleClientId) { delete s.googleClientId; delete s.googleClientSecret; }
    delete s.googleToken; // 클라이언트가 바뀌면 다시 연결
    writeSecrets(s);
    return true;
  },
  connect: () => googleConnect(),
  disconnect: async () => {
    const s = readSecrets();
    const rt = s.googleToken?.refresh_token;
    delete s.googleToken; writeSecrets(s);
    if (rt) { try { await fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(rt), { method: 'POST' }); } catch {} }
    return true;
  },
  calendars: async () => {
    const r = await gapi(`${CAL}/users/me/calendarList?maxResults=100`);
    return (r.items || []).map(c => ({ id: c.id, name: c.summaryOverride || c.summary, color: c.backgroundColor, primary: !!c.primary, writable: ['owner', 'writer'].includes(c.accessRole) }));
  },
  events: async ({ timeMin, timeMax, calendarIds }) => {
    let ids = calendarIds && calendarIds.length ? calendarIds : ['primary'];
    const out = [];
    await Promise.all(ids.map(async (cid) => {
      let pageToken = '';
      do {
        const q = new URLSearchParams({ timeMin, timeMax, singleEvents: 'true', orderBy: 'startTime', maxResults: '250' });
        if (pageToken) q.set('pageToken', pageToken);
        const r = await gapi(`${CAL}/calendars/${encodeURIComponent(cid)}/events?${q}`);
        for (const e of r.items || []) {
          if (e.status === 'cancelled') continue;
          out.push({
            id: e.id, calendarId: cid, title: e.summary || '(제목 없음)',
            start: e.start?.dateTime || e.start?.date, end: e.end?.dateTime || e.end?.date,
            allDay: !!e.start?.date, link: e.htmlLink, location: e.location || ''
          });
        }
        pageToken = r.nextPageToken || '';
      } while (pageToken);
    }));
    out.sort((a, b) => String(a.start).localeCompare(String(b.start)));
    return out;
  },
  addEvent: async ({ calendarId, title, date, startTime, endTime, allDay }) => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    let body;
    if (allDay) {
      const d = new Date(date + 'T00:00:00'); d.setDate(d.getDate() + 1);
      const next = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      body = { summary: title, start: { date }, end: { date: next } };
    } else {
      body = { summary: title, start: { dateTime: `${date}T${startTime}:00`, timeZone: tz }, end: { dateTime: `${date}T${endTime}:00`, timeZone: tz } };
    }
    return gapi(`${CAL}/calendars/${encodeURIComponent(calendarId || 'primary')}/events`, { method: 'POST', body: JSON.stringify(body) });
  },
  deleteEvent: async ({ calendarId, eventId }) => {
    const token = await googleToken();
    const r = await fetch(`${CAL}/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok && r.status !== 410) throw new Error('삭제 실패 ' + r.status);
    return true;
  },
  taskLists: async () => {
    const r = await gapi(`${TASKS}/users/@me/lists?maxResults=100`);
    return (r.items || []).map(l => ({ id: l.id, name: l.title }));
  },
  tasks: async ({ listId }) => {
    const out = [];
    let pageToken = '';
    do {
      const q = new URLSearchParams({ showCompleted: 'true', showHidden: 'true', maxResults: '100' });
      if (pageToken) q.set('pageToken', pageToken);
      const r = await gapi(`${TASKS}/lists/${encodeURIComponent(listId)}/tasks?${q}`);
      for (const t of r.items || []) {
        if (t.deleted || !t.title) continue;
        out.push({ id: t.id, title: t.title, due: t.due ? t.due.slice(0, 10) : '', done: t.status === 'completed', notes: t.notes || '', parent: t.parent || '', position: t.position });
      }
      pageToken = r.nextPageToken || '';
    } while (pageToken);
    return out;
  },
  addTask: async ({ listId, title, due }) => {
    const body = { title };
    if (due) body.due = `${due}T00:00:00.000Z`;
    return gapi(`${TASKS}/lists/${encodeURIComponent(listId)}/tasks`, { method: 'POST', body: JSON.stringify(body) });
  },
  updateTask: async ({ listId, taskId, patch }) => {
    const body = {};
    if ('done' in patch) { body.status = patch.done ? 'completed' : 'needsAction'; if (!patch.done) body.completed = null; }
    if ('title' in patch) body.title = patch.title;
    if ('due' in patch) body.due = patch.due ? `${patch.due}T00:00:00.000Z` : null;
    return gapi(`${TASKS}/lists/${encodeURIComponent(listId)}/tasks/${encodeURIComponent(taskId)}`, { method: 'PATCH', body: JSON.stringify(body) });
  },
  deleteTask: async ({ listId, taskId }) => {
    const token = await googleToken();
    const r = await fetch(`${TASKS}/lists/${encodeURIComponent(listId)}/tasks/${encodeURIComponent(taskId)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) throw new Error('삭제 실패 ' + r.status);
    return true;
  }
};

// ---------- Notion ----------
const NOTION = 'https://api.notion.com/v1';
async function napi(pathname, opts = {}) {
  const s = readSecrets();
  if (!s.notionToken) { const e = new Error('Notion 미연결'); e.code = 'NO_NOTION'; throw e; }
  return httpJSON(NOTION + pathname, {
    ...opts,
    headers: { Authorization: `Bearer ${s.notionToken}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' }
  });
}
function notionIdFrom(input) {
  const m = String(input || '').replace(/-/g, '').match(/[0-9a-f]{32}/i);
  return m ? m[0].toLowerCase() : null;
}
const plain = (rich) => (rich || []).map(r => r.plain_text).join('');

function propValue(p) {
  if (!p) return '';
  switch (p.type) {
    case 'title': return plain(p.title);
    case 'rich_text': return plain(p.rich_text);
    case 'number': return p.number ?? '';
    case 'select': return p.select?.name || '';
    case 'status': return p.status?.name || '';
    case 'multi_select': return (p.multi_select || []).map(x => x.name).join(', ');
    case 'date': return p.date?.start || '';
    case 'checkbox': return p.checkbox ? '✓' : '';
    case 'url': return p.url || '';
    case 'email': return p.email || '';
    case 'phone_number': return p.phone_number || '';
    case 'formula': { const f = p.formula; return f?.string ?? f?.number ?? (f?.boolean != null ? (f.boolean ? '✓' : '') : f?.date?.start) ?? ''; }
    case 'people': return (p.people || []).map(x => x.name).join(', ');
    case 'created_time': return p.created_time;
    case 'last_edited_time': return p.last_edited_time;
    default: return '';
  }
}

const notion = {
  status: () => ({ connected: !!readSecrets().notionToken }),
  setToken: async ({ token }) => {
    const s = readSecrets();
    if (!token) { delete s.notionToken; writeSecrets(s); return { ok: true }; }
    s.notionToken = token.trim(); writeSecrets(s);
    const me = await napi('/users/me');
    return { ok: true, name: me.bot?.workspace_name || me.name || '' };
  },
  resolve: async ({ input }) => {
    const id = notionIdFrom(input);
    if (!id) throw new Error('노션 링크나 ID를 찾을 수 없습니다.');
    try {
      const db = await napi(`/databases/${id}`);
      const props = Object.entries(db.properties).map(([name, p]) => ({ name, type: p.type, options: (p.status?.options || p.select?.options || []).map(o => o.name) }));
      return { kind: 'database', notionId: id, title: plain(db.title) || '데이터베이스', props };
    } catch (e) {
      if (e.status && e.status !== 404 && e.status !== 400) throw e;
    }
    const page = await napi(`/pages/${id}`);
    const tp = Object.values(page.properties || {}).find(p => p.type === 'title');
    return { kind: 'page', notionId: id, title: plain(tp?.title) || '페이지', props: [] };
  },
  queryDatabase: async ({ notionId, statusProp, dateProp, hideStatuses, extraProps }) => {
    const db = await napi(`/databases/${notionId}`);
    const schema = db.properties;
    const titleProp = Object.keys(schema).find(k => schema[k].type === 'title');
    const body = { page_size: 100 };
    const filters = [];
    if (statusProp && schema[statusProp] && hideStatuses?.length) {
      const t = schema[statusProp].type;
      if (t === 'status' || t === 'select') for (const h of hideStatuses) filters.push({ property: statusProp, [t]: { does_not_equal: h } });
    }
    if (filters.length) body.filter = { and: filters };
    if (dateProp && schema[dateProp]?.type === 'date') body.sorts = [{ property: dateProp, direction: 'ascending' }];
    else body.sorts = [{ timestamp: 'last_edited_time', direction: 'descending' }];
    const r = await napi(`/databases/${notionId}/query`, { method: 'POST', body: JSON.stringify(body) });
    const statusOptions = statusProp && schema[statusProp] ? (schema[statusProp].status?.options || schema[statusProp].select?.options || []).map(o => ({ name: o.name, color: o.color })) : [];
    const rows = (r.results || []).map(pg => ({
      id: pg.id,
      url: pg.url,
      title: propValue(pg.properties[titleProp]) || '(제목 없음)',
      status: statusProp ? propValue(pg.properties[statusProp]) : '',
      date: dateProp ? propValue(pg.properties[dateProp]) : '',
      extras: (extraProps || []).filter(k => pg.properties[k]).map(k => ({ name: k, value: String(propValue(pg.properties[k]) ?? '') })).filter(x => x.value)
    }));
    // 날짜 없는 항목은 뒤로
    if (dateProp) rows.sort((a, b) => (a.date ? 0 : 1) - (b.date ? 0 : 1));
    return { title: plain(db.title), url: db.url, titleProp, statusType: statusProp ? schema[statusProp]?.type : null, statusOptions, rows };
  },
  setStatus: async ({ pageId, statusProp, statusType, value }) => {
    const v = statusType === 'status' ? { status: { name: value } } : { select: { name: value } };
    await napi(`/pages/${pageId}`, { method: 'PATCH', body: JSON.stringify({ properties: { [statusProp]: v } }) });
    return true;
  },
  addRow: async ({ notionId, titleProp, title }) => {
    return napi('/pages', { method: 'POST', body: JSON.stringify({ parent: { database_id: notionId }, properties: { [titleProp]: { title: [{ text: { content: title } }] } } }) });
  },
  pageBlocks: async ({ notionId }) => {
    const page = await napi(`/pages/${notionId}`);
    const tp = Object.values(page.properties || {}).find(p => p.type === 'title');
    const blocks = [];
    let cursor;
    do {
      const r = await napi(`/blocks/${notionId}/children?page_size=100${cursor ? '&start_cursor=' + cursor : ''}`);
      blocks.push(...r.results);
      cursor = r.has_more ? r.next_cursor : null;
    } while (cursor && blocks.length < 300);
    const simple = blocks.map(b => {
      const v = b[b.type] || {};
      return {
        id: b.id, type: b.type,
        text: v.rich_text ? plain(v.rich_text) : (b.type === 'child_page' ? v.title : b.type === 'child_database' ? v.title : ''),
        checked: b.type === 'to_do' ? !!v.checked : undefined,
        hasChildren: b.has_children
      };
    });
    return { title: plain(tp?.title), url: page.url, blocks: simple };
  },
  setTodo: async ({ blockId, checked }) => {
    await napi(`/blocks/${blockId}`, { method: 'PATCH', body: JSON.stringify({ to_do: { checked } }) });
    return true;
  },
  appendTodo: async ({ notionId, text }) => {
    await napi(`/blocks/${notionId}/children`, { method: 'PATCH', body: JSON.stringify({ children: [{ object: 'block', type: 'to_do', to_do: { rich_text: [{ type: 'text', text: { content: text } }], checked: false } }] }) });
    return true;
  },
  appendParagraph: async ({ notionId, text }) => {
    const chunks = [];
    for (const line of String(text).split('\n')) chunks.push({ object: 'block', type: 'paragraph', paragraph: { rich_text: line ? [{ type: 'text', text: { content: line.slice(0, 2000) } }] : [] } });
    await napi(`/blocks/${notionId}/children`, { method: 'PATCH', body: JSON.stringify({ children: chunks.slice(0, 100) }) });
    return true;
  }
};

// ---------- IPC ----------
function handle(name, fn) {
  ipcMain.handle(name, async (_e, arg) => {
    try { return { ok: true, data: await fn(arg || {}) }; }
    catch (e) { return { ok: false, error: e.message, code: e.code || null }; }
  });
}

function registerIpc() {
  handle('data:get', () => ({ memo: data.memo, ddays: data.ddays, settings: data.settings, focus: data.focus, version: app.getVersion() }));
  handle('data:set', ({ key, value }) => {
    if (!['memo', 'ddays', 'settings', 'focus'].includes(key)) throw new Error('bad key');
    data[key] = value; saveData();
    if (key === 'settings') applySettings();
    return true;
  });
  handle('win:minimize', () => win.hide());
  handle('win:hide', () => win.hide());
  handle('win:mini', ({ on }) => setMini(!!on));
  handle('notify', ({ title, body }) => {
    if (Notification.isSupported()) {
      const n = new Notification({ title, body, icon: path.join(__dirname, 'assets', 'icon.png') });
      n.on('click', () => { win.show(); win.focus(); });
      n.show();
    }
    return true;
  });
  handle('tray:tip', ({ text }) => { tray?.setToolTip(text || 'DeskMate'); return true; });
  handle('weather:get', async ({ lat, lon }) => {
    const base = {
      latitude: lat, longitude: lon, timezone: 'auto', forecast_days: '2',
      current: 'temperature_2m,apparent_temperature,weather_code,is_day',
      hourly: 'temperature_2m,precipitation_probability,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
    };
    const url = (extra) => 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({ ...base, ...extra });
    // 기본 예보(강수확률 포함)와 기상청 고해상도(한반도 1.5km) 예보를 함께 받아 기상청 값을 우선 사용
    const [def, kma] = await Promise.all([
      httpJSON(url({})),
      httpJSON(url({ models: 'kma_seamless' })).catch(() => null)
    ]);
    if (!kma) return def;
    const merge = (a, b) => {
      if (!a || !b) return a || b;
      const out = { ...a };
      for (const k of Object.keys(a)) {
        if (k === 'time' || k === 'interval') continue;
        if (Array.isArray(a[k]) && Array.isArray(b[k]) && b[k].length === a[k].length) out[k] = a[k].map((v, i) => (b[k][i] ?? v));
        else if (!Array.isArray(a[k]) && b[k] != null) out[k] = b[k];
      }
      return out;
    };
    const sameHours = JSON.stringify(def.hourly?.time) === JSON.stringify(kma.hourly?.time);
    return {
      ...def,
      current: merge(def.current, kma.current),
      hourly: sameHours ? merge(def.hourly, kma.hourly) : def.hourly,
      daily: merge(def.daily, kma.daily),
      source: 'kma'
    };
  });
  handle('weather:search', async ({ name }) => {
    const out = [];
    // 한국 동 단위 검색: OpenStreetMap Nominatim
    try {
      const q = new URLSearchParams({ q: name, format: 'jsonv2', addressdetails: '1', limit: '8', 'accept-language': 'ko', countrycodes: 'kr' });
      const r = await httpJSON('https://nominatim.openstreetmap.org/search?' + q, { headers: { 'User-Agent': 'DeskMate/' + app.getVersion() + ' (https://seanhanul.github.io/deskmate/)' } });
      for (const x of r || []) {
        const a = x.address || {};
        const city = a.city || a.county || a.province || a.state || '';
        const gu = a.borough || a.city_district || a.district || a.county || '';
        const dong = a.quarter || a.suburb || a.neighbourhood || a.village || a.town || a.hamlet || '';
        const parts = [gu !== city ? gu : '', dong].filter(Boolean);
        const label = parts.length ? parts.join(' ') : (x.name || name);
        if (!out.find(o => o.name === label)) out.push({ name: label, admin: city, lat: Number(x.lat), lon: Number(x.lon) });
      }
    } catch {}
    // 해외나 결과 없음: Open-Meteo 지역 검색
    if (!out.length) {
      const q = new URLSearchParams({ name, count: '8', language: 'ko', format: 'json' });
      const r = await httpJSON('https://geocoding-api.open-meteo.com/v1/search?' + q);
      for (const x of r.results || []) out.push({ name: x.name, admin: [x.admin1, x.country].filter(Boolean).join(', '), lat: x.latitude, lon: x.longitude });
    }
    return out;
  });
  handle('win:pin', ({ on }) => { data.settings.alwaysOnTop = !!on; win.setAlwaysOnTop(!!on, 'floating'); saveData(); return !!on; });
  handle('open:url', ({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return true; });

  for (const [k, fn] of Object.entries(google)) handle('google:' + k, fn);
  for (const [k, fn] of Object.entries(notion)) handle('notion:' + k, fn);
}

function applySettings() {
  if (!win) return;
  win.setAlwaysOnTop(!!data.settings.alwaysOnTop, 'floating');
  win.setOpacity(Math.min(1, Math.max(0.3, Number(data.settings.opacity) || 1)));
  if (process.platform === 'win32' && app.isPackaged) {
    app.setLoginItemSettings({ openAtLogin: !!data.settings.autoLaunch, path: process.env.PORTABLE_EXECUTABLE_FILE || process.execPath, args: ['--autostart'] });
  }
}

// ---------- 시작 ----------
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => { if (win) { win.show(); win.focus(); } });
  app.setAppUserModelId('com.hanul.deskmate');
  app.whenReady().then(() => {
    loadData();
    registerIpc();
    createWindow();
    createTray();
    applySettings();
  });
  app.on('before-quit', () => { quitting = true; });
  app.on('window-all-closed', () => {});
}
