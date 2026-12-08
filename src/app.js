'use strict';
/* DeskMate 화면 로직 */

// ---------- 아이콘 ----------
const I = {
  todo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/></svg>',
  agenda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
  notion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 4.5l10-1 4 3V20l-11 1-3-3z"/><path d="M9 9v8M9 9l6 8V8.5"/></svg>',
  memo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  dday: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
  set: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5M9 10.8V4h6v6.8l3 3.2v2H6v-2z"/></svg>',
  min: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  later: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  starO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  focus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 13V9M9 2h6M12 5V2M19 6l1.5-1.5"/></svg>',
  shrink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
};

const TABS = [
  { id: 'todo', label: '오늘', icon: I.todo },
  { id: 'cal', label: '달력', icon: I.cal },
  { id: 'focus', label: '집중', icon: I.focus },
  { id: 'notion', label: '노션', icon: I.notion },
  { id: 'memo', label: '메모', icon: I.memo },
  { id: 'dday', label: 'D-day', icon: I.dday },
  { id: 'set', label: '설정', icon: I.set }
];

const ACCENTS = {
  navy: '#24406e', slate: '#4a5568', charcoal: '#2f3237', indigo: '#454c9c',
  teal: '#1f6670', green: '#2e6a4b', wine: '#7a2e3d', brown: '#6f5133'
};
const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const NOTION_COLORS = { default: '#8b8f9c', gray: '#8b8f9c', brown: '#9a6b4f', orange: '#d9730d', yellow: '#cb912f', green: '#448361', blue: '#337ea9', purple: '#9065b0', pink: '#c14c8a', red: '#d44c47' };

// ---------- 유틸 ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = (s) => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
const todayStr = () => ymd(new Date());
const uid = () => Math.random().toString(36).slice(2, 10);

function diffDays(target) {
  const t = parseYmd(target); const n = parseYmd(todayStr());
  return Math.round((t - n) / 86400000);
}
function ddayText(target) {
  const d = diffDays(target);
  return d === 0 ? 'D-DAY' : d > 0 ? `D-${d}` : `D+${-d}`;
}
function dayLabel(s) {
  const d = parseYmd(s);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`;
}
function relLabel(s) {
  const t = todayStr();
  if (s === t) return '오늘';
  if (s === addDays(t, 1)) return '내일';
  if (s === addDays(t, -1)) return '어제';
  return null;
}
function timeOf(iso) {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function eventDays(ev) {
  // 이벤트가 걸친 날짜 목록 (종일 이벤트 end는 다음날 0시라 제외)
  const s = ev.allDay ? ev.start.slice(0, 10) : ymd(new Date(ev.start));
  let e = ev.allDay ? addDays(ev.end.slice(0, 10), -1) : ymd(new Date(new Date(ev.end).getTime() - 1));
  if (e < s) e = s;
  const out = []; let c = s; let guard = 0;
  while (c <= e && guard++ < 60) { out.push(c); c = addDays(c, 1); }
  return out;
}

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

async function call(ch, arg) {
  const r = await window.dm.call(ch, arg);
  if (!r.ok) { const e = new Error(r.error); e.code = r.code; throw e; }
  return r.data;
}

// ---------- 상태 ----------
const S = {
  tab: 'todo',
  settings: {}, memo: '', ddays: [], focus: { days: {} }, version: '',
  wx: null, wxErr: '', wxResults: null,
  g: { hasClient: false, connected: false, clientId: '' },
  n: { connected: false },
  calendars: [], taskLists: [], listId: '',
  tasks: [], events: [], evRange: null,
  todoDate: todayStr(),
  calMonth: todayStr().slice(0, 7), calSel: todayStr(),
  calPopup: null, calAdd: false,
  notionViewId: null, notionStack: [], notionData: null, notionLoading: false, notionErr: '',
  syncing: 0, syncErr: '', lastSync: null,
  editing: null
};

async function saveKey(key) { await call('data:set', { key, value: S[key] }); }
const saveSettings = () => call('data:set', { key: 'settings', value: S.settings });

function applyTheme() {
  const c = ACCENTS[S.settings.accent] || ACCENTS.navy;
  document.documentElement.style.setProperty('--accent', c);
  document.documentElement.style.setProperty('--accent-soft', `color-mix(in srgb, ${c} 8%, white)`);
  document.body.classList.toggle('dark', !!S.settings.dark);
  if (S.settings.dark) {
    const cd = `color-mix(in srgb, ${c} 45%, #c9d3e6)`;
    document.documentElement.style.setProperty('--accent', cd);
    document.documentElement.style.setProperty('--accent-soft', `color-mix(in srgb, ${c} 25%, #1c1d21)`);
  }
  $('#btn-pin').classList.toggle('on', !!S.settings.alwaysOnTop);
}

// ---------- 동기화 ----------
function setSync(state, text) {
  const dot = $('#sync-dot');
  dot.className = 'dot' + (state === 'busy' ? ' busy' : state === 'err' ? ' err' : '');
  $('#sync-text').textContent = text;
}
async function busy(fn) {
  S.syncing++; setSync('busy', '동기화 중…');
  try { await fn(); S.syncErr = ''; }
  catch (e) { S.syncErr = e.message; if (e.code === 'NO_GOOGLE') { S.g.connected = false; } toast(e.message); }
  finally {
    S.syncing--;
    if (!S.syncing) {
      S.lastSync = new Date();
      if (S.syncErr) setSync('err', '오류: ' + S.syncErr);
      else setSync('ok', `${pad(S.lastSync.getHours())}:${pad(S.lastSync.getMinutes())} 저장됨`);
    }
  }
}

function neededRange() {
  // 달력 표시 달 앞뒤 + 오늘부터 3주
  const m = parseYmd(S.calMonth + '-01');
  const start = new Date(m.getFullYear(), m.getMonth(), 1 - 7);
  const end = new Date(m.getFullYear(), m.getMonth() + 1, 7);
  const t = parseYmd(todayStr());
  const tMin = new Date(Math.min(start, new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1)));
  const tMax = new Date(Math.max(end, new Date(t.getFullYear(), t.getMonth(), t.getDate() + 22)));
  return { min: ymd(tMin), max: ymd(tMax) };
}

async function loadGoogle(force = false) {
  if (!S.g.connected) return;
  await busy(async () => {
    if (force || !S.taskLists.length) {
      const [lists, cals] = await Promise.all([call('google:taskLists'), call('google:calendars')]);
      S.taskLists = lists; S.calendars = cals;
    }
    if (!S.listId || !S.taskLists.find(l => l.id === S.listId)) {
      S.listId = (S.taskLists.find(l => l.id === S.settings.taskListId) || S.taskLists[0] || {}).id || '';
    }
    const r = neededRange();
    const calIds = (S.settings.calendars || []).filter(id => S.calendars.find(c => c.id === id));
    const [tasks, events] = await Promise.all([
      S.listId ? call('google:tasks', { listId: S.listId }) : [],
      call('google:events', {
        timeMin: new Date(r.min + 'T00:00:00').toISOString(),
        timeMax: new Date(r.max + 'T23:59:59').toISOString(),
        calendarIds: calIds.length ? calIds : [(S.calendars.find(c => c.primary) || {}).id || 'primary']
      })
    ]);
    S.tasks = tasks; S.events = events; S.evRange = r;
  });
  render();
}

async function refreshAll(force = false) {
  await loadGoogle(force);
  if (S.tab === 'notion') await loadNotion();
}

// ---------- 렌더 ----------
function renderTabs() {
  $('#tabs').innerHTML = TABS.map(t => `<button class="tab ${S.tab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.icon}<span>${t.label}</span></button>`).join('');
}

function renderHeader() {
  const now = new Date();
  $('#today-line').textContent = `${now.getMonth() + 1}월 ${now.getDate()}일 ${DOW[now.getDay()]}요일`;
  const left = S.tasks.filter(t => !t.done && t.due === todayStr()).length;
  const evs = S.events.filter(e => eventDays(e).includes(todayStr())).length;
  let line = 'DeskMate';
  if (S.g.connected) line = left || evs ? `오늘 할 일 ${left}개, 일정 ${evs}개` : '오늘 남은 할 일 없음';
  if (P.running) line = `${P.mode === 'focus' ? '집중' : '휴식'} 중 ${pomoFmt(pomoRemain())}`;
  $('#greet-line').textContent = line;
}

function render() {
  renderTabs();
  renderHeader();
  const v = $('#view');
  const st = v.scrollTop;
  const mst = $('.modal-body')?.scrollTop || 0;
  const fn = { todo: vTodo, cal: vCal, focus: vFocus, notion: vNotion, memo: vMemo, dday: vDday, set: vSet }[S.tab];
  v.classList.toggle('fit', S.tab === 'todo');
  v.innerHTML = fn();
  if (S.tab === S._lastTab) v.scrollTop = st;
  S._lastTab = S.tab;
  const mb = $('.modal-body'); if (mb) mb.scrollTop = mst;
  afterRender();
  renderMini();
}

function afterRender() {
  if (S.tab === 'memo') {
    const ta = $('#memo');
    if (ta) {
      ta.value = S.memo;
      ta.addEventListener('input', () => {
        S.memo = ta.value; $('#memo-count').textContent = `${S.memo.length}자`;
        clearTimeout(S._memoT); S._memoT = setTimeout(async () => { await saveKey('memo'); setSync('ok', `${timeOf(new Date().toISOString())} 저장됨`); }, 500);
      });
    }
  }
  if (S.editing) {
    const el = $('#edit-input'); if (el) { el.focus(); el.select(); }
  }
}

function needGoogle() {
  if (!S.g.hasClient) return `<div class="notice"><b>Google 연동이 필요합니다.</b><br>설정 탭의 고급 항목에서 Google 클라이언트를 입력한 뒤 연결해 주세요.<br><br><button class="btn" data-a="goto" data-tab="set">설정으로 이동</button></div>`;
  return `<div class="notice"><b>Google 계정이 연결되지 않았습니다.</b><br>버튼을 누르면 브라우저에서 로그인 화면이 열립니다.<br><br><button class="btn" data-a="g-connect">Google 연결</button></div>`;
}

function leaveText() {
  const now = new Date();
  const days = S.settings.workDays || [1, 2, 3, 4, 5];
  if (!days.includes(now.getDay())) return '쉬는 날';
  const [h, m] = (S.settings.workEnd || '18:00').split(':').map(Number);
  const end = new Date(now); end.setHours(h, m, 0, 0);
  const diff = end - now;
  if (diff <= 0) return '퇴근 완료';
  const hh = Math.floor(diff / 3600000), mm = Math.floor((diff % 3600000) / 60000);
  return hh ? `${hh}시간 ${mm}분` : `${mm}분`;
}

function taskRow(t) {
  if (S.editing === 'task:' + t.id) {
    return `<div class="item"><input id="edit-input" class="input grow" value="${esc(t.title)}" data-enter="task-edit-save" data-id="${t.id}"><button class="btn" data-a="task-edit-save" data-id="${t.id}">저장</button></div>`;
  }
  return `<div class="item ${t.done ? 'done' : ''}">
    <button class="check ${t.done ? 'on' : ''}" data-a="task-toggle" data-id="${t.id}"></button>
    <div class="title" data-dbl="task-edit" data-id="${t.id}" title="더블클릭해서 수정">${esc(t.title)}</div>
    <div class="acts">
      ${!t.done ? `<button class="act" title="다음 날로 미루기" data-a="task-later" data-id="${t.id}">${I.later}</button>` : ''}
      <button class="act del" title="삭제" data-a="task-del" data-id="${t.id}">${I.trash}</button>
    </div></div>`;
}

function topTiles() {
  const pinned = S.ddays.find(d => d.pinned) || [...S.ddays].filter(d => diffDays(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
  let wx = `<div class="tile"><div class="label">날씨</div><div class="value faint" style="font-size:12px">${S.wxErr ? '불러오기 실패' : '불러오는 중'}</div></div>`;
  if (S.wx) {
    const c = S.wx.current, dl = S.wx.daily, info = wxInfo(c.weather_code, c.is_day);
    wx = `<button class="tile click" data-a="wx-open" title="날씨 자세히"><div class="label">${esc((S.settings.weather || {}).name || '날씨')} ${info.text}</div>
      <div class="value">${info.icon} ${Math.round(c.temperature_2m)}°</div><div class="sub">${Math.round(dl.temperature_2m_min[0])}° / ${Math.round(dl.temperature_2m_max[0])}° 강수 ${dl.precipitation_probability_max[0] ?? 0}%</div></button>`;
  }
  const dd = pinned
    ? `<button class="tile click" data-a="goto" data-tab="dday"><div class="label">${esc(pinned.name)}</div><div class="value">${ddayText(pinned.date)}</div><div class="sub">${dayLabel(pinned.date)}</div></button>`
    : `<button class="tile click" data-a="goto" data-tab="dday"><div class="label">D-day</div><div class="value" style="font-size:13px">추가하기</div></button>`;
  const [eh, em] = (S.settings.workEnd || '18:00').split(':');
  const lv = `<div class="tile"><div class="label">퇴근까지</div><div class="value" id="leave-left">${leaveText().replace(/(\d+)시간 (\d+)분/, (_, h, m) => `${h}:${pad(m)}`)}</div><div class="sub">${eh}:${em} 퇴근</div></div>`;
  return `<div class="tiles">${wx}${dd}${lv}</div>`;
}

function todayEvents() {
  const t = todayStr(), now = new Date();
  const evs = S.events.filter(e => eventDays(e).includes(t) && (e.allDay || new Date(e.end) > now));
  const shown = evs.slice(0, 3);
  let h = `<div class="card compact"><div class="row between"><span class="bold">오늘 일정 <span class="muted">${evs.length}</span></span><button class="chip" data-a="cal-today">달력</button></div>`;
  if (shown.length) {
    h += shown.map(e => `<div class="ev-c" data-a="open" data-url="${esc(e.link)}" title="${esc(e.title)}">
      <span class="t">${e.allDay ? '종일' : timeOf(e.start)}</span><i style="background:${esc((S.calendars.find(c => c.id === e.calendarId) || {}).color || 'var(--accent)')}"></i><span class="ellipsis grow">${esc(e.title)}</span></div>`).join('');
    if (evs.length > 3) h += `<button class="link-btn small" data-a="cal-today" style="margin-top:2px">+${evs.length - 3}개 더 보기</button>`;
  } else {
    const tm = addDays(t, 1);
    const next = S.events.filter(e => eventDays(e).includes(tm))[0];
    h += `<div class="small faint" style="padding:6px 0 2px">남은 일정 없음${next ? `, 내일 ${next.allDay ? '종일' : timeOf(next.start)} ${esc(next.title)}` : ''}</div>`;
  }
  return h + '</div>';
}

function vTodo() {
  let h = `<div class="today">${topTiles()}`;
  if (!S.g.connected) return h + needGoogle() + '</div>' + (S.wxPopup ? wxPopup() : '');
  const d = S.todoDate, rel = relLabel(d), t = todayStr();
  if (d === t) h += todayEvents();
  const list = S.tasks.filter(x => x.due === d && !x.parent).sort((a, b) => a.done - b.done);
  const done = list.filter(x => x.done).length;
  const pct = list.length ? Math.round(done / list.length * 100) : 0;
  h += `<div class="card tasks">
    <div class="date-nav" style="margin-bottom:4px">
      <div class="row"><span class="bold">할 일</span><span class="muted small">${dayLabel(d)}</span>${rel ? '' : `<button class="chip" data-a="todo-today">오늘로</button>`}</div>
      <div class="row" style="gap:2px">
        ${S.taskLists.length > 1 ? `<select class="input small" data-change="list-change" style="padding:2px 4px;max-width:92px">${S.taskLists.map(l => `<option value="${esc(l.id)}" ${l.id === S.listId ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select>` : ''}
        <button class="act" data-a="todo-prev">${I.prev}</button><button class="act" data-a="todo-next">${I.next}</button>
      </div>
    </div>
    <div class="row" style="gap:8px"><div class="progress grow" style="margin:0"><div style="width:${pct}%"></div></div><span class="small muted">${done}/${list.length}</span></div>
    <div class="list-scroll">`;
  h += list.length ? list.map(taskRow).join('') : '<div class="small faint" style="padding:10px 4px">이 날의 할 일이 없습니다</div>';
  if (d === t) {
    const overdue = S.tasks.filter(x => !x.done && x.due && x.due < t && !x.parent);
    if (overdue.length) h += `<div class="section-label">지난 할 일 ${overdue.length}</div>` + overdue.map(taskRow).join('');
    if (S.settings.showUndatedTasks) {
      const und = S.tasks.filter(x => !x.done && !x.due && !x.parent);
      if (und.length) h += `<div class="section-label">날짜 없음 ${und.length}</div>` + und.map(taskRow).join('');
    }
  }
  h += `</div><div class="add-bar"><input class="input grow" id="task-new" placeholder="할 일 추가 (${rel || dayLabel(d)})" data-enter="task-add"><button class="btn" data-a="task-add">추가</button></div></div></div>`;
  if (S.wxPopup) h += wxPopup();
  return h;
}

function wxPopup() {
  return `<div class="modal-bg" data-a="wx-close" data-self="1"><div class="modal">
    <div class="modal-head"><div class="bold" style="font-size:15px">날씨</div><button class="icon-btn" data-a="wx-close">${I.close}</button></div>
    <div class="modal-body" style="min-height:0">${weatherCard().replace('<div class="card">', '<div>')}</div>
    <div class="modal-foot"><button class="btn line" style="width:100%" data-a="wx-close">닫기</button></div></div></div>`;
}

function evRow(e, showDel = true) {
  const cal = S.calendars.find(c => c.id === e.calendarId);
  const color = cal?.color || 'var(--accent)';
  const time = e.allDay ? '종일' : `${timeOf(e.start)}–${timeOf(e.end)}`;
  return `<div class="ev"><div class="time">${time}</div><div class="bar" style="background:${esc(color)}"></div>
    <div class="title"><div class="ellipsis" title="${esc(e.title)}">${esc(e.title)}</div>${e.location ? `<div class="small faint ellipsis">${esc(e.location)}</div>` : ''}</div>
    <div class="acts"><button class="act" title="구글 캘린더에서 열기" data-a="open" data-url="${esc(e.link)}">${I.open}</button>${showDel && cal?.writable !== false ? `<button class="act del" title="삭제" data-a="ev-del" data-id="${esc(e.id)}" data-cal="${esc(e.calendarId)}">${I.trash}</button>` : ''}</div></div>`;
}

function vCal() {
  if (!S.g.connected) return needGoogle();
  const [y, m] = S.calMonth.split('-').map(Number);
  const first = new Date(y, m - 1, 1);
  const start = new Date(y, m - 1, 1 - first.getDay());
  const t = todayStr();
  let h = `<div class="card"><div class="date-nav"><span class="title">${y}년 ${m}월</span>
    <div class="row">${S.calMonth !== t.slice(0, 7) ? `<button class="chip" data-a="cal-this">이번 달</button>` : ''}
    <button class="act" data-a="cal-prev">${I.prev}</button><button class="act" data-a="cal-next">${I.next}</button></div></div>
    <div class="cal-grid">${DOW.map((d, i) => `<div class="cal-dow ${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${d}</div>`).join('')}`;
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const s = ymd(d);
    if (i === 35 && d.getMonth() !== m - 1) break;
    const evs = S.events.filter(e => eventDays(e).includes(s));
    const tk = S.tasks.filter(x => x.due === s && !x.parent);
    const left = tk.filter(x => !x.done).length;
    const dots = evs.slice(0, 3).map(e => `<i style="background:${esc((S.calendars.find(c => c.id === e.calendarId) || {}).color || 'var(--accent)')}"></i>`).join('');
    const star = tk.length ? (left ? `<span>☆${left}</span>` : `<span>★</span>`) : '';
    h += `<button class="cal-cell ${d.getMonth() !== m - 1 ? 'other' : ''} ${s === t ? 'today' : ''} ${s === S.calPopup ? 'sel' : ''} ${d.getDay() === 0 ? 'sun' : d.getDay() === 6 ? 'sat' : ''}" data-a="cal-pick" data-d="${s}">
      <span class="num">${d.getDate()}</span><span class="marks">${dots}${star}</span></button>`;
  }
  h += `</div><div class="legend"><span>● 일정</span><span>☆ 남은 할 일</span><span>★ 모두 완료</span></div>
    <div class="small faint" style="text-align:center;margin-top:4px">날짜를 누르면 일정과 할 일이 열립니다</div></div>`;
  if (S.calPopup) h += calPopup(S.calPopup);
  return h;
}

function calPopup(s) {
  const evs = S.events.filter(e => eventDays(e).includes(s));
  const tk = S.tasks.filter(x => x.due === s && !x.parent);
  const writable = S.calendars.filter(c => c.writable);
  const rel = relLabel(s);
  let h = `<div class="modal-bg" data-a="pop-close" data-self="1"><div class="modal">
    <div class="modal-head"><div><div class="bold" style="font-size:15px">${dayLabel(s)}</div>${rel ? `<div class="small muted">${rel}</div>` : ''}</div>
      <button class="icon-btn" data-a="pop-close" title="닫기">${I.close}</button></div>
    <div class="modal-body">
      <div class="row between"><span class="section-label" style="margin:0">일정 ${evs.length}</span>${S.calAdd ? '' : `<button class="btn ghost" data-a="pop-add-toggle" style="padding:4px 10px">+ 일정</button>`}</div>`;
  if (S.calAdd) {
    h += `<div class="addbox">
      <input class="input" id="ev-title" placeholder="일정 제목" data-enter="ev-add">
      <div class="row" style="margin-top:6px"><label class="row small muted" style="gap:4px"><input type="checkbox" id="ev-allday" data-change="ev-allday"> 종일</label>
        <div class="row grow" id="ev-times"><input class="input grow" type="time" id="ev-start" value="09:00"><span class="muted">~</span><input class="input grow" type="time" id="ev-end" value="10:00"></div></div>
      ${writable.length > 1 ? `<select class="input" id="ev-cal" style="margin-top:6px;width:100%">${writable.map(c => `<option value="${esc(c.id)}" ${c.primary ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>` : ''}
      <div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn line" data-a="pop-add-toggle">취소</button><button class="btn" data-a="ev-add">추가</button></div></div>`;
  }
  h += evs.length ? evs.map(e => evRow(e)).join('') : '<div class="small faint" style="padding:6px 4px">일정 없음</div>';
  h += `<div class="section-label" style="margin-top:14px">할 일 ${tk.length}</div><div class="list">${tk.length ? tk.sort((a, b) => a.done - b.done).map(taskRow).join('') : '<div class="small faint" style="padding:6px 4px">할 일 없음</div>'}</div>
      <div class="add-bar"><input class="input grow" id="cal-task-new" placeholder="이 날 할 일 추가" data-enter="cal-task-add"><button class="btn ghost" data-a="cal-task-add">추가</button></div>
    </div>
    <div class="modal-foot"><button class="btn line" style="width:100%" data-a="pop-close">닫기</button></div>
  </div></div>`;
  return h;
}

// ---------- 날씨 ----------
const WI = (d) => `<svg class="wi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const WICON = {
  sun: WI('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  moon: WI('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
  partly: WI('<path d="M8 3.5v1.2M3.5 8h1.2M4.8 4.8l.9.9M11.2 4.8l-.9.9"/><path d="M5.6 10.2A3 3 0 0 1 10.6 7"/><path d="M8 19h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6 1.2A3 3 0 0 0 8 19z"/>'),
  cloud: WI('<path d="M7 18.5h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18.5z"/>'),
  fog: WI('<path d="M7 13.5h10a4 4 0 0 0 .4-7.9A6 6 0 0 0 6.2 7.2 3.2 3.2 0 0 0 7 13.5z"/><path d="M4 17h16M6 20.5h12"/>'),
  rain: WI('<path d="M7 14h10a4 4 0 0 0 .4-7.9A6 6 0 0 0 6.2 7.7 3.2 3.2 0 0 0 7 14z"/><path d="M8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3"/>'),
  snow: WI('<path d="M7 14h10a4 4 0 0 0 .4-7.9A6 6 0 0 0 6.2 7.7 3.2 3.2 0 0 0 7 14z"/><path d="M8 18h.01M12 17h.01M16 18h.01M10 21h.01M14 21h.01" stroke-width="2.4"/>'),
  storm: WI('<path d="M7 14h10a4 4 0 0 0 .4-7.9A6 6 0 0 0 6.2 7.7 3.2 3.2 0 0 0 7 14z"/><path d="M12.5 15l-2 3.5h3l-2 3.5"/>')
};
const WX = {
  0: ['맑음', 'sun', 'moon'], 1: ['대체로 맑음', 'partly', 'moon'], 2: ['구름 조금', 'partly', 'cloud'], 3: ['흐림', 'cloud'],
  45: ['안개', 'fog'], 48: ['안개', 'fog'], 51: ['이슬비', 'rain'], 53: ['이슬비', 'rain'], 55: ['이슬비', 'rain'],
  56: ['어는 비', 'rain'], 57: ['어는 비', 'rain'], 61: ['비', 'rain'], 63: ['비', 'rain'], 65: ['강한 비', 'rain'],
  66: ['어는 비', 'rain'], 67: ['어는 비', 'rain'], 71: ['눈', 'snow'], 73: ['눈', 'snow'], 75: ['많은 눈', 'snow'], 77: ['싸락눈', 'snow'],
  80: ['소나기', 'rain'], 81: ['소나기', 'rain'], 82: ['강한 소나기', 'storm'], 85: ['눈 소나기', 'snow'], 86: ['눈 소나기', 'snow'],
  95: ['뇌우', 'storm'], 96: ['우박 뇌우', 'storm'], 99: ['우박 뇌우', 'storm']
};
function wxInfo(code, isDay = 1) { const w = WX[code] || ['알 수 없음', 'cloud']; return { text: w[0], icon: WICON[!isDay && w[2] ? w[2] : w[1]] }; }
async function loadWeather() {
  const w = S.settings.weather; if (!w) return;
  try { S.wx = await call('weather:get', { lat: w.lat, lon: w.lon }); S.wxErr = ''; }
  catch (e) { S.wxErr = e.message; }
  if (!document.body.classList.contains('mini-mode')) render(); else renderMini();
}
function weatherCard() {
  const w = S.settings.weather || {};
  if (!S.wx) return `<div class="card"><div class="row between"><span class="muted">${S.wxErr ? '날씨를 불러오지 못했습니다' : '날씨 불러오는 중…'}</span><span class="small faint">${esc(w.name)}</span></div></div>`;
  const c = S.wx.current, dl = S.wx.daily, hr = S.wx.hourly;
  const info = wxInfo(c.weather_code, c.is_day);
  let idx = hr.time.findIndex(t => t > c.time); if (idx < 0) idx = 0;
  const hours = [];
  for (let k = 0; k < 6; k++) {
    const i = idx + k * 2; if (i >= hr.time.length) break;
    const hh = Number(hr.time[i].slice(11, 13));
    hours.push(`<div>${hh}시<span class="e">${wxInfo(hr.weather_code[i], hh >= 7 && hh < 18 ? 1 : 0).icon}</span><b>${Math.round(hr.temperature_2m[i])}°</b>${hr.precipitation_probability[i] >= 30 ? `<span class="rainp">${hr.precipitation_probability[i]}%</span>` : ''}</div>`);
  }
  return `<div class="card"><div class="wx"><div class="ico">${info.icon}</div>
    <div class="grow"><div class="row" style="gap:6px;align-items:baseline"><span class="temp">${Math.round(c.temperature_2m)}°</span><span>${info.text}</span></div>
      <div class="small muted">체감 ${Math.round(c.apparent_temperature)}° 최고 ${Math.round(dl.temperature_2m_max[0])}° 최저 ${Math.round(dl.temperature_2m_min[0])}° 강수 ${dl.precipitation_probability_max[0] ?? 0}%</div></div>
    <div class="small faint" style="align-self:flex-start">${esc(w.name)}</div></div>
    <div class="wx-hours">${hours.join('')}</div>
    <div class="small faint" style="margin-top:6px">내일 ${wxInfo(dl.weather_code[1]).icon} ${wxInfo(dl.weather_code[1]).text}, ${Math.round(dl.temperature_2m_min[1])}° / ${Math.round(dl.temperature_2m_max[1])}°, 강수 ${dl.precipitation_probability_max[1] ?? 0}%</div></div>`;
}

// ---------- 집중 타이머 ----------
const P = { mode: 'focus', running: false, endAt: 0, remain: 0, round: 0, taskId: '' };
const pomoCfg = () => S.settings.pomo || { focus: 25, short: 5, long: 15, longEvery: 4, autoStart: false, sound: true };
function pomoLen(m) { const p = pomoCfg(); return (m === 'focus' ? p.focus : m === 'short' ? p.short : p.long) * 60000; }
function pomoRemain() { return P.running ? Math.max(0, P.endAt - Date.now()) : (P.remain || pomoLen(P.mode)); }
function pomoFmt(ms) { const s = Math.ceil(ms / 1000); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }
const modeName = (m) => m === 'focus' ? '집중' : m === 'short' ? '짧은 휴식' : '긴 휴식';

function pomoStart() {
  if (P.running) return;
  P.endAt = Date.now() + pomoRemain(); P.running = true; pomoRefresh(true);
}
function pomoPause() { if (!P.running) return; P.remain = pomoRemain(); P.running = false; pomoRefresh(true); }
function pomoToggle() { P.running ? pomoPause() : pomoStart(); }
function pomoReset() { P.running = false; P.remain = pomoLen(P.mode); pomoRefresh(true); }
function pomoSetMode(m) { P.mode = m; P.running = false; P.remain = pomoLen(m); pomoRefresh(true); }

function beep() {
  if (!pomoCfg().sound) return;
  try {
    const ctx = new AudioContext();
    [0, 0.25, 0.5].forEach((t, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = i === 2 ? 1046 : 880; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.2);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.22);
    });
    setTimeout(() => ctx.close(), 1200);
  } catch {}
}

async function pomoDone(skipped) {
  const cfg = pomoCfg();
  const wasFocus = P.mode === 'focus';
  if (wasFocus && !skipped) {
    const t = todayStr(); const d = S.focus.days[t] || { min: 0, sessions: 0 };
    d.min += cfg.focus; d.sessions += 1; S.focus.days[t] = d;
    // 오래된 기록 정리 (90일)
    const cut = addDays(t, -90); for (const k of Object.keys(S.focus.days)) if (k < cut) delete S.focus.days[k];
    saveKey('focus');
    P.round += 1;
  }
  const next = wasFocus ? (P.round > 0 && P.round % cfg.longEvery === 0 ? 'long' : 'short') : 'focus';
  if (!skipped) {
    const task = P.taskId && S.tasks.find(x => x.id === P.taskId);
    call('notify', wasFocus
      ? { title: '집중 끝', body: `${task ? task.title + ' ' : ''}${cfg.focus}분 집중했습니다. ${modeName(next)} ${next === 'long' ? cfg.long : cfg.short}분` }
      : { title: '휴식 끝', body: `다시 ${cfg.focus}분 집중해 볼까요?` });
    beep();
  }
  P.mode = next; P.running = false; P.remain = pomoLen(next);
  if (cfg.autoStart && !skipped) pomoStart(); else pomoRefresh(true);
}

function pomoTick() {
  if (!P.running) return;
  if (pomoRemain() <= 0) { pomoDone(false); return; }
  pomoRefresh(false);
}

function pomoRefresh(full) {
  const rem = pomoRemain(), len = pomoLen(P.mode);
  const txt = pomoFmt(rem);
  call('tray:tip', { text: P.running ? `DeskMate ${modeName(P.mode)} ${txt}` : 'DeskMate' });
  if (document.body.classList.contains('mini-mode')) { renderMini(); return; }
  if (full) { render(); return; }
  renderHeader();
  const t = $('#pomo-time'); if (t) t.textContent = txt;
  const ring = $('#pomo-arc'); if (ring) ring.style.strokeDashoffset = String(ring.dataset.c * (rem / len));
}

function vFocus() {
  const cfg = pomoCfg();
  const len = pomoLen(P.mode), rem = pomoRemain();
  const R = 92, C = 2 * Math.PI * R;
  const color = P.mode === 'focus' ? 'var(--accent)' : 'var(--ok)';
  const label = P.mode === 'focus' ? `집중 ${(P.round % cfg.longEvery) + 1}/${cfg.longEvery}` : modeName(P.mode);
  const t = todayStr();
  const todayLog = S.focus.days[t] || { min: 0, sessions: 0 };
  const cand = S.tasks.filter(x => !x.done && !x.parent && (x.due === t || !x.due || x.due < t));
  let h = `<div class="card">
    <div class="mode-chips">${['focus', 'short', 'long'].map(m => `<button class="chip ${P.mode === m ? 'active' : ''}" data-a="pomo-mode" data-m="${m}">${modeName(m)}</button>`).join('')}</div>
    <div class="pomo-ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${R}" fill="none" stroke="var(--line)" stroke-width="9"/>
      <circle id="pomo-arc" data-c="${C}" cx="100" cy="100" r="${R}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" style="stroke-dashoffset:${C * (rem / len)};transition:stroke-dashoffset 1s linear"/></svg>
      <div class="center"><div class="pomo-time" id="pomo-time">${pomoFmt(rem)}</div><div class="pomo-label">${label}</div></div></div>
    <div class="pomo-btns"><button class="btn line" data-a="pomo-reset">초기화</button><button class="btn" data-a="pomo-toggle">${P.running ? '일시정지' : rem < len ? '계속' : '시작'}</button><button class="btn line" data-a="pomo-skip">건너뛰기</button></div>
    ${cand.length ? `<div class="field" style="margin-top:10px"><label>집중할 할 일 (선택)</label><select class="input" data-change="pomo-task"><option value="">선택 안 함</option>${cand.map(x => `<option value="${esc(x.id)}" ${x.id === P.taskId ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></div>` : ''}
    ${P.taskId && S.tasks.find(x => x.id === P.taskId && !x.done) ? `<div class="row" style="justify-content:flex-end;margin-top:6px"><button class="btn ghost" data-a="pomo-task-done">이 할 일 완료 처리</button></div>` : ''}
  </div>`;
  const days = [...Array(7)].map((_, i) => addDays(t, i - 6));
  const max = Math.max(cfg.focus, ...days.map(d => (S.focus.days[d] || {}).min || 0));
  const week = days.reduce((a, d) => a + ((S.focus.days[d] || {}).min || 0), 0);
  h += `<div class="card"><div class="row between"><h3 style="margin:0">집중 기록</h3><span class="small muted">이번 7일 ${Math.floor(week / 60)}시간 ${week % 60}분</span></div>
    <div class="mini-cards" style="margin:10px 0 0"><div class="mini"><div class="label">오늘 집중</div><div class="value">${todayLog.sessions}회</div></div><div class="mini"><div class="label">오늘 시간</div><div class="value">${Math.floor(todayLog.min / 60) ? Math.floor(todayLog.min / 60) + '시간 ' : ''}${todayLog.min % 60}분</div></div></div>
    <div class="bars">${days.map(d => { const m = (S.focus.days[d] || {}).min || 0; return `<div class="b ${d === t ? 'today' : ''}" title="${m}분"><span>${m ? m : ''}</span><i style="height:${Math.round(m / max * 60)}px"></i><span>${DOW[parseYmd(d).getDay()]}</span></div>`; }).join('')}</div>
    <div class="small faint" style="text-align:center;margin-top:8px">집중 ${cfg.focus}분, 휴식 ${cfg.short}분, ${cfg.longEvery}회마다 ${cfg.long}분 긴 휴식 (설정에서 변경)</div></div>`;
  return h;
}

// ---------- 미니 모드 ----------
function renderMini() {
  if (!document.body.classList.contains('mini-mode')) return;
  const items = [];
  const len = pomoLen(P.mode), rem = pomoRemain();
  if (P.running || rem < len) {
    items.push(`<div class="mi pomo">${P.mode === 'focus' ? '집중' : '휴식'} <b>${pomoFmt(rem)}</b>${P.running ? '' : ' <span class="faint">일시정지</span>'}</div>`);
  } else if (S.g.connected) {
    const now = new Date();
    const next = S.events.filter(e => !e.allDay && eventDays(e).includes(todayStr()) && new Date(e.end) > now)[0];
    items.push(next ? `<div class="mi"><b>${timeOf(next.start)}</b><span class="ellipsis">${esc(next.title)}</span></div>` : `<div class="mi faint">남은 일정 없음</div>`);
  }
  if (S.wx) { const c = S.wx.current; items.push(`<div class="mi">${wxInfo(c.weather_code, c.is_day).icon}<b>${Math.round(c.temperature_2m)}°</b></div>`); }
  const lv = leaveText().replace(/(\d+)시간 (\d+)분/, (_, h, m) => `${h}:${pad(m)}`);
  items.push(`<div class="mi">퇴근 <b>${lv}</b></div>`);
  if (S.g.connected) { const left = S.tasks.filter(x => !x.done && x.due === todayStr()).length; items.push(`<div class="mi">할 일 <b>${left}</b></div>`); }
  $('#mini-items').innerHTML = items.join('<span class="sep"></span>');
  $('#btn-mini-pomo').innerHTML = P.running ? I.pause : I.play;
}
async function setMiniMode(on) {
  await call('win:mini', { on });
  document.body.classList.toggle('mini-mode', on);
  if (on) renderMini(); else render();
}

// ---------- 노션 ----------
function currentView() {
  const views = S.settings.notionViews || [];
  return views.find(v => v.id === S.notionViewId) || views[0];
}
async function loadNotion() {
  if (!S.n.connected) return;
  const top = S.notionStack[S.notionStack.length - 1];
  const v = top || currentView();
  if (!v) return;
  S.notionLoading = true; S.notionErr = ''; render();
  try {
    await busy(async () => {
      if (v.kind === 'database') {
        S.notionData = { kind: 'database', view: v, ...(await call('notion:queryDatabase', v)) };
      } else {
        S.notionData = { kind: 'page', view: v, ...(await call('notion:pageBlocks', { notionId: v.notionId })) };
      }
    });
  } catch (e) { S.notionErr = e.message; }
  S.notionLoading = false;
  if (S.syncErr) S.notionErr = S.syncErr;
  render();
}

function vNotion() {
  if (!S.n.connected) return `<div class="notice"><b>노션이 연결되지 않았습니다.</b><br>설정 탭에서 노션 통합 토큰을 입력하고 보고 싶은 페이지나 데이터베이스를 추가해 주세요.<br><br><button class="btn" data-a="goto" data-tab="set">설정으로 이동</button></div>`;
  const views = S.settings.notionViews || [];
  if (!views.length) return `<div class="notice">설정 탭의 노션 항목에서 페이지나 데이터베이스 링크를 추가해 주세요.<br><br><button class="btn" data-a="goto" data-tab="set">설정으로 이동</button></div>`;
  const cv = currentView();
  let h = `<div class="nview-chips">${views.map(v => `<button class="chip ${v.id === cv.id && !S.notionStack.length ? 'active' : ''}" data-a="nview" data-id="${v.id}">${esc(v.name)}</button>`).join('')}</div>`;
  const top = S.notionStack[S.notionStack.length - 1];
  h += '<div class="card">';
  if (top) h += `<button class="link-btn small row" data-a="n-back" style="margin-bottom:6px">${I.back.replace('<svg', '<svg width="13" height="13"')} 뒤로</button>`;
  if (S.notionLoading && !S.notionData) return h + '<div class="empty">불러오는 중…</div></div>';
  if (S.notionErr) return h + `<div class="empty" style="color:var(--danger)">${esc(S.notionErr)}<br><span class="small faint">페이지가 통합에 연결되어 있는지 확인해 주세요 (노션 페이지 ⋯ 메뉴 → 연결)</span></div></div>`;
  const D = S.notionData;
  if (!D) return h + '<div class="empty">불러오는 중…</div></div>';
  h += `<div class="row between" style="margin-bottom:4px"><h3 style="margin:0" class="ellipsis">${esc(D.title || D.view.name)}</h3><button class="act" title="노션에서 열기" data-a="open" data-url="${esc(D.url)}">${I.open}</button></div>`;

  if (D.kind === 'database') {
    if (!D.rows.length) h += '<div class="empty">표시할 항목이 없습니다</div>';
    for (const r of D.rows) {
      let dd = '';
      if (r.date) {
        const n = diffDays(r.date.slice(0, 10));
        dd = `<span class="badge ${n >= 0 && n <= 3 ? 'urgent' : 'dday'}">${ddayText(r.date.slice(0, 10))}</span><span class="badge">${r.date.slice(5, 10).replace('-', '/')}</span>`;
      }
      let st = '';
      if (D.view.statusProp && D.statusOptions.length) {
        const col = NOTION_COLORS[(D.statusOptions.find(o => o.name === r.status) || {}).color] || 'var(--sub)';
        st = `<select class="status-sel" style="color:${col}" data-change="n-status" data-id="${r.id}">${r.status ? '' : '<option value="">상태 없음</option>'}${D.statusOptions.map(o => `<option ${o.name === r.status ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select>`;
      }
      const ex = r.extras.map(x => `<span class="badge" title="${esc(x.name)}">${esc(x.value.length > 24 ? x.value.slice(0, 24) + '…' : x.value)}</span>`).join('');
      h += `<div class="nrow"><div class="ntitle" data-a="open" data-url="${esc(r.url)}">${esc(r.title)}</div><div class="meta">${dd}${st}${ex}</div></div>`;
    }
    h += `<div class="add-bar"><input class="input grow" id="n-new" placeholder="새 항목 제목" data-enter="n-add-row"><button class="btn ghost" data-a="n-add-row">추가</button></div>`;
  } else {
    let n = 0;
    for (const b of D.blocks) {
      const tx = esc(b.text);
      switch (b.type) {
        case 'heading_1': h += `<div class="nb h1">${tx}</div>`; break;
        case 'heading_2': h += `<div class="nb h2">${tx}</div>`; break;
        case 'heading_3': h += `<div class="nb h3">${tx}</div>`; break;
        case 'to_do': h += `<div class="nb todo ${b.checked ? 'done' : ''}"><button class="check ${b.checked ? 'on' : ''}" data-a="n-todo" data-id="${b.id}" data-on="${b.checked ? 1 : 0}"></button><span>${tx}</span></div>`; break;
        case 'bulleted_list_item': h += `<div class="nb li">${tx}</div>`; break;
        case 'numbered_list_item': h += `<div class="nb">${++n}. ${tx}</div>`; break;
        case 'quote': h += `<div class="nb quote">${tx}</div>`; break;
        case 'callout': h += `<div class="nb callout">${tx}</div>`; break;
        case 'toggle': h += `<div class="nb">▸ ${tx}</div>`; break;
        case 'divider': h += '<hr class="nb">'; break;
        case 'child_page': h += `<div class="nb link" data-a="n-sub" data-kind="page" data-id="${b.id}" data-name="${tx}">${tx}</div>`; break;
        case 'child_database': h += `<div class="nb link" data-a="n-sub" data-kind="database" data-id="${b.id}" data-name="${tx}">${tx || '데이터베이스'} <span class="faint small">DB</span></div>`; break;
        case 'paragraph': h += tx ? `<div class="nb">${tx}</div>` : '<div class="nb" style="height:8px"></div>'; break;
        default: if (tx) h += `<div class="nb">${tx}</div>`;
      }
      if (b.type !== 'numbered_list_item') n = 0;
    }
    if (!D.blocks.length) h += '<div class="empty">빈 페이지입니다</div>';
    h += `<div class="add-bar"><input class="input grow" id="n-todo-new" placeholder="체크리스트 항목 추가" data-enter="n-add-todo"><button class="btn ghost" data-a="n-add-todo">추가</button></div>`;
  }
  return h + '</div>';
}

// ---------- 메모 / D-day ----------
function vMemo() {
  const pages = (S.settings.notionViews || []).filter(v => v.kind === 'page');
  return `<div class="card"><div class="row between" style="margin-bottom:6px"><h3 style="margin:0">메모장</h3><span class="small faint" id="memo-count">${S.memo.length}자</span></div>
    <textarea class="input memo" id="memo" placeholder="떠오르는 생각을 적어 두세요. 자동 저장됩니다."></textarea>
    ${S.n.connected && pages.length ? `<div class="row" style="margin-top:8px"><select class="input grow" id="memo-target">${pages.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select><button class="btn ghost" data-a="memo-to-notion">노션으로 보내기</button></div>` : ''}
  </div>`;
}

function vDday() {
  const list = [...S.ddays].sort((a, b) => a.date.localeCompare(b.date));
  const main = S.ddays.find(d => d.pinned) || list.find(d => diffDays(d.date) >= 0);
  let h = '';
  if (main) h += `<div class="card dday-big"><div class="name">${esc(main.name)}</div><div class="num">${ddayText(main.date)}</div><div class="small faint">${dayLabel(main.date)}</div></div>`;
  h += `<div class="card"><h3>D-day 목록</h3><div class="list">`;
  h += list.length ? list.map(d => `<div class="item"><button class="act" title="할 일 탭 상단에 고정" data-a="dd-pin" data-id="${d.id}" style="color:${d.pinned ? 'var(--accent)' : 'var(--faint)'}">${d.pinned ? I.star : I.starO}</button>
      <div class="title">${esc(d.name)}<div class="small faint">${dayLabel(d.date)}</div></div><span class="badge dday">${ddayText(d.date)}</span>
      <div class="acts"><button class="act del" data-a="dd-del" data-id="${d.id}">${I.trash}</button></div></div>`).join('') : '<div class="empty">기다리는 날을 추가해 보세요</div>';
  h += `</div><div class="field" style="margin-top:10px"><input class="input" id="dd-name" placeholder="무슨 날인가요?" data-enter="dd-add"></div>
    <div class="row"><input class="input grow" type="date" id="dd-date" value="${todayStr()}"><button class="btn" data-a="dd-add">추가</button></div></div>`;
  return h;
}

// ---------- 설정 ----------
function sw(on, a, extra = '') { return `<button class="switch ${on ? 'on' : ''}" data-a="${a}" ${extra}></button>`; }

function vSet() {
  const s = S.settings;
  let h = `<div class="card"><h3>화면</h3>
    <div class="set-row"><span>항상 위에 고정</span>${sw(s.alwaysOnTop, 'set-toggle', 'data-k="alwaysOnTop"')}</div>
    <div class="set-row"><span>창 투명도</span><div class="row"><input type="range" min="40" max="100" value="${Math.round((s.opacity || 1) * 100)}" data-input="set-opacity"><span class="small muted" id="op-val" style="width:34px;text-align:right">${Math.round((s.opacity || 1) * 100)}%</span></div></div>
    <div class="set-row"><span>다크 모드</span>${sw(s.dark, 'set-toggle', 'data-k="dark"')}</div>
    <div class="set-row"><span>테마 색</span><div class="swatches">${Object.entries(ACCENTS).map(([k, c]) => `<button class="swatch ${s.accent === k ? 'on' : ''}" style="background:${c}" data-a="set-accent" data-k="${k}"></button>`).join('')}</div></div>
    <div class="set-row"><span>윈도우 시작 시 자동 실행</span>${sw(s.autoLaunch, 'set-toggle', 'data-k="autoLaunch"')}</div>
  </div>
  <div class="card"><h3>퇴근 카운트다운</h3>
    <div class="set-row"><span>퇴근 시간</span><input class="input" type="time" value="${esc(s.workEnd)}" data-change="set-workend" style="width:130px"></div>
    <div class="set-row"><span>근무 요일</span><div class="dow-toggle">${DOW.map((d, i) => `<button class="${(s.workDays || []).includes(i) ? 'on' : ''}" data-a="set-dow" data-i="${i}">${d}</button>`).join('')}</div></div>
  </div>`;

  const pc = pomoCfg();
  h += `<div class="card"><h3>집중 타이머</h3>
    <div class="set-row"><span>집중 시간(분)</span><input class="input num-in" type="number" min="1" max="180" value="${pc.focus}" data-change="pomo-num" data-k="focus"></div>
    <div class="set-row"><span>짧은 휴식(분)</span><input class="input num-in" type="number" min="1" max="60" value="${pc.short}" data-change="pomo-num" data-k="short"></div>
    <div class="set-row"><span>긴 휴식(분)</span><input class="input num-in" type="number" min="1" max="90" value="${pc.long}" data-change="pomo-num" data-k="long"></div>
    <div class="set-row"><span>긴 휴식 간격(집중 횟수)</span><input class="input num-in" type="number" min="2" max="10" value="${pc.longEvery}" data-change="pomo-num" data-k="longEvery"></div>
    <div class="set-row"><span>다음 단계 자동 시작</span>${sw(pc.autoStart, 'pomo-opt', 'data-k="autoStart"')}</div>
    <div class="set-row"><span>끝날 때 소리</span>${sw(pc.sound, 'pomo-opt', 'data-k="sound"')}</div>
  </div>
  <div class="card"><h3>날씨</h3>
    <div class="set-row"><span>지역</span><span class="bold">${esc((s.weather || {}).name || '없음')}</span></div>
    <div class="add-bar"><input class="input grow" id="wx-q" placeholder="도시나 구 이름 (예: 수원, 강남구)" data-enter="wx-search"><button class="btn line" data-a="wx-search">검색</button></div>
    ${S.wxResults ? `<div class="checks" style="margin-top:8px">${S.wxResults.length ? S.wxResults.map((r, i) => `<button class="chip" data-a="wx-pick" data-i="${i}">${esc(r.name)} <span class="faint">${esc(r.admin)}</span></button>`).join('') : '<span class="small faint">검색 결과가 없습니다</span>'}</div>` : ''}
  </div>`;

  // Google
  h += `<div class="card"><h3>Google 캘린더와 Tasks</h3>
    <div class="set-row"><span>상태</span><span class="${S.g.connected ? '' : 'muted'}" style="color:${S.g.connected ? 'var(--ok)' : ''}">${S.g.connected ? '연결됨' : '미연결'}</span></div>
    <div class="row" style="justify-content:flex-end;gap:6px">
      ${S.g.connected ? `<button class="btn danger" data-a="g-disconnect">연결 해제</button>` : `<button class="btn" data-a="g-connect" ${S.g.hasClient ? '' : 'disabled'}>Google 계정 연결</button>`}
    </div>
    ${!S.g.connected ? `<div class="small faint" style="margin-top:6px;line-height:1.6">브라우저에서 Google 로그인 후 권한을 허용하면 연결됩니다. "Google에서 확인하지 않은 앱" 화면이 나오면 고급 → 이동을 누르세요. 일정과 할 일은 이 PC에서만 처리됩니다.</div>` : ''}`;
  if (S.g.connected && S.calendars.length) {
    const sel = s.calendars || [];
    h += `<div class="section-label">표시할 캘린더</div><div class="checks">${S.calendars.map(c => {
      const on = sel.length ? sel.includes(c.id) : c.primary;
      return `<button class="chip ${on ? 'active' : ''}" data-a="set-cal" data-id="${esc(c.id)}" style="${on ? `background:${esc(c.color)};border-color:${esc(c.color)}` : ''}">${esc(c.name)}</button>`;
    }).join('')}</div>`;
    if (S.taskLists.length) h += `<div class="set-row" style="margin-top:6px"><span>기본 할 일 목록</span><select class="input" data-change="set-tasklist" style="max-width:150px">${S.taskLists.map(l => `<option value="${esc(l.id)}" ${l.id === (s.taskListId || S.listId) ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select></div>`;
    h += `<div class="set-row"><span>오늘 화면에 날짜 없는 할 일 표시</span>${sw(s.showUndatedTasks, 'set-toggle', 'data-k="showUndatedTasks"')}</div>`;
  }
  h += `<details ${S.g.builtin ? '' : 'open'}><summary class="small muted" style="cursor:pointer;margin-top:8px">고급: 내 OAuth 클라이언트 사용</summary><div class="guide">
    ${S.g.builtin ? '기본 내장 클라이언트 대신 직접 만든 클라이언트를 쓰고 싶을 때만 입력하세요. 비우고 저장하면 내장 클라이언트로 돌아갑니다.' : 'Google Cloud에서 데스크톱 앱 유형 OAuth 클라이언트를 만들고 Calendar API와 Tasks API를 켠 뒤 입력하세요.'}
    <div class="field"><label>클라이언트 ID ${S.g.custom ? '(사용 중)' : ''}</label><input class="input" id="g-id" value="${esc(S.g.clientId)}" placeholder="xxxx.apps.googleusercontent.com"></div>
    <div class="field"><label>클라이언트 보안 비밀번호</label><input class="input" id="g-secret" type="password" placeholder="GOCSPX-..."></div>
    <div class="row" style="justify-content:flex-end"><button class="btn line" data-a="g-save">저장</button></div></div></details></div>`;

  // Notion
  h += `<div class="card"><h3>노션</h3>
    <div class="set-row"><span>상태</span><span style="color:${S.n.connected ? 'var(--ok)' : ''}" class="${S.n.connected ? '' : 'muted'}">${S.n.connected ? '연결됨' : '미연결'}</span></div>
    <div class="field"><label>통합 토큰 ${S.n.connected ? '(변경할 때만 입력)' : ''}</label><input class="input" id="n-token" type="password" placeholder="ntn_..."></div>
    <div class="row" style="justify-content:flex-end;gap:6px">${S.n.connected ? `<button class="btn danger" data-a="n-disconnect">연결 해제</button>` : ''}<button class="btn" data-a="n-save">토큰 저장</button></div>
    <details><summary class="small muted" style="cursor:pointer;margin-top:8px">노션 연동 설정 방법</summary><div class="guide"><ol>
    <li>노션 개발자 포털(<b>app.notion.com/developers/connections</b>)에서 새 내부 연결을 만들고 인증 방식은 API 토큰을 고릅니다.</li>
    <li>구성(Configuration) 탭의 API 토큰을 복사해 위에 붙여넣습니다.</li>
    <li>DeskMate에서 볼 노션 페이지마다 오른쪽 위 ⋯ → <b>연결</b>에서 방금 만든 통합을 추가합니다. 상위 페이지에 연결하면 하위 페이지도 함께 연결됩니다.</li>
    <li>아래 보기 추가에 페이지 링크를 붙여넣으면 페이지인지 데이터베이스인지 자동으로 판별합니다.</li></ol></div></details>`;

  h += `<div class="section-label" style="margin-top:12px">노션 탭에 표시할 페이지</div>`;
  for (const [i, v] of (s.notionViews || []).entries()) {
    h += `<div class="vcard"><div class="row between"><input class="input grow" value="${esc(v.name)}" data-change="v-name" data-id="${v.id}" style="font-weight:600">
      <span class="badge">${v.kind === 'database' ? 'DB' : '페이지'}</span>
      <button class="act" data-a="v-up" data-i="${i}">${I.up}</button><button class="act" data-a="v-down" data-i="${i}">${I.down}</button><button class="act del" data-a="v-del" data-id="${v.id}">${I.trash}</button></div>`;
    if (v.kind === 'database') {
      if (!v.props) {
        h += `<div class="small muted" style="margin-top:6px">상태와 날짜 속성을 고르려면 속성을 불러오세요. 현재 상태 속성: ${esc(v.statusProp || '없음')}, 날짜 속성: ${esc(v.dateProp || '없음')}</div>
          <button class="btn line" style="margin-top:6px" data-a="v-props" data-id="${v.id}" ${S.n.connected ? '' : 'disabled'}>속성 불러오기</button>`;
      } else {
        const stProps = v.props.filter(p => p.type === 'status' || p.type === 'select');
        const dtProps = v.props.filter(p => p.type === 'date');
        const stOpts = (v.props.find(p => p.name === v.statusProp) || {}).options || [];
        h += `<div class="set-row"><span class="small">상태 속성</span><select class="input" data-change="v-status" data-id="${v.id}"><option value="">없음</option>${stProps.map(p => `<option ${p.name === v.statusProp ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
          <div class="set-row"><span class="small">날짜(정렬, D-day)</span><select class="input" data-change="v-date" data-id="${v.id}"><option value="">없음</option>${dtProps.map(p => `<option ${p.name === v.dateProp ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>`;
        if (stOpts.length) h += `<div class="small muted" style="margin:4px 0">숨길 상태 (누르면 전환)</div><div class="checks">${stOpts.map(o => `<button class="chip ${(v.hideStatuses || []).includes(o) ? '' : 'active'}" data-a="v-hide" data-id="${v.id}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
        const extraCand = v.props.filter(p => !['title', 'relation', 'rollup', 'files'].includes(p.type) && p.name !== v.statusProp && p.name !== v.dateProp);
        h += `<div class="small muted" style="margin:8px 0 4px">함께 표시할 속성</div><div class="checks">${extraCand.map(p => `<button class="chip ${(v.extraProps || []).includes(p.name) ? 'active' : ''}" data-a="v-extra" data-id="${v.id}" data-o="${esc(p.name)}">${esc(p.name)}</button>`).join('')}</div>`;
      }
    }
    h += '</div>';
  }
  h += `<div class="add-bar"><input class="input grow" id="v-new" placeholder="노션 페이지나 DB 링크 붙여넣기" data-enter="v-add"><button class="btn" data-a="v-add" ${S.n.connected ? '' : 'disabled'}>추가</button></div></div>`;

  h += `<div class="card"><div class="set-row"><span>자동 새로고침</span><select class="input" data-change="set-refresh">${[1, 5, 10, 30].map(n => `<option value="${n}" ${s.refreshMin == n ? 'selected' : ''}>${n}분마다</option>`).join('')}</select></div>
    <div class="small faint" style="text-align:center;margin-top:6px">DeskMate ${esc(S.version)}</div></div>`;
  return h;
}

// ---------- 동작 ----------
const task = (id) => S.tasks.find(t => t.id === id);
const viewById = (id) => S.settings.notionViews.find(v => v.id === id);

const actions = {
  goto: (el) => { S.tab = el.dataset.tab; render(); if (S.tab === 'notion') loadNotion(); },
  open: (el) => el.dataset.url && call('open:url', { url: el.dataset.url }),

  // Google 연결
  'g-save': async () => {
    const clientId = $('#g-id').value.trim(), clientSecret = $('#g-secret').value.trim();
    if (!clientId && !S.g.builtin) return toast('클라이언트 ID를 입력하세요');
    if (clientId && !clientSecret && !S.g.custom) return toast('보안 비밀번호를 입력하세요');
    await call('google:setClient', { clientId, clientSecret });
    S.g = await call('google:status'); toast('저장했습니다'); render();
  },
  'g-connect': async () => {
    toast('브라우저에서 Google 로그인을 진행하세요');
    try {
      await call('google:connect');
      S.g = await call('google:status'); toast('Google 연결 완료');
      await loadGoogle(true);
    } catch (e) { toast('연결 실패: ' + e.message); }
  },
  'g-disconnect': async () => {
    if (!confirm('Google 연결을 해제할까요?')) return;
    await call('google:disconnect'); S.g = await call('google:status');
    S.tasks = []; S.events = []; S.taskLists = []; S.calendars = []; render();
  },

  // 할 일
  'todo-prev': () => { S.todoDate = addDays(S.todoDate, -1); render(); },
  'todo-next': () => { S.todoDate = addDays(S.todoDate, 1); render(); },
  'todo-today': () => { S.todoDate = todayStr(); render(); },
  'task-add': async () => addTask($('#task-new'), S.todoDate),
  'cal-task-add': async () => addTask($('#cal-task-new'), S.calPopup),
  'task-toggle': async (el) => {
    const t = task(el.dataset.id); if (!t) return;
    t.done = !t.done; render();
    await busy(() => call('google:updateTask', { listId: S.listId, taskId: t.id, patch: { done: t.done } }));
  },
  'task-later': async (el) => {
    const t = task(el.dataset.id); if (!t) return;
    const base = t.due && t.due >= todayStr() ? t.due : todayStr();
    t.due = addDays(base, 1); render(); toast(`${dayLabel(t.due)}로 미뤘습니다`);
    await busy(() => call('google:updateTask', { listId: S.listId, taskId: t.id, patch: { due: t.due } }));
  },
  'task-del': async (el) => {
    const t = task(el.dataset.id); if (!t) return;
    S.tasks = S.tasks.filter(x => x !== t); render();
    await busy(() => call('google:deleteTask', { listId: S.listId, taskId: t.id }));
  },
  'task-edit-save': async (el) => {
    const t = task(el.dataset.id); const v = $('#edit-input')?.value.trim();
    S.editing = null;
    if (t && v && v !== t.title) { t.title = v; render(); await busy(() => call('google:updateTask', { listId: S.listId, taskId: t.id, patch: { title: v } })); }
    else render();
  },

  // 일정
  'pop-add-toggle': () => { S.calAdd = !S.calAdd; render(); if (S.calAdd) $('#ev-title')?.focus(); },
  'pop-close': (el, e) => {
    if (el.dataset.self && e.target !== el) return;
    S.calPopup = null; S.calAdd = false; render();
  },
  'ev-add': async () => {
    const title = $('#ev-title').value.trim(); if (!title) return toast('제목을 입력하세요');
    const date = S.calPopup, allDay = $('#ev-allday').checked;
    const startTime = $('#ev-start').value, endTime = $('#ev-end').value;
    if (!allDay && endTime <= startTime) return toast('종료 시간이 시작보다 늦어야 합니다');
    const calendarId = $('#ev-cal')?.value || (S.calendars.find(c => c.primary) || {}).id || 'primary';
    await busy(() => call('google:addEvent', { calendarId, title, date, startTime, endTime, allDay }));
    S.calAdd = false; toast('일정을 추가했습니다'); await loadGoogle();
  },
  'ev-del': async (el) => {
    const ev = S.events.find(e => e.id === el.dataset.id);
    if (!confirm(`"${ev?.title || '일정'}" 일정을 삭제할까요?`)) return;
    S.events = S.events.filter(e => e.id !== el.dataset.id); render();
    await busy(() => call('google:deleteEvent', { calendarId: el.dataset.cal, eventId: el.dataset.id }));
  },

  // 달력
  'cal-prev': () => shiftMonth(-1),
  'cal-next': () => shiftMonth(1),
  'cal-this': () => { S.calMonth = todayStr().slice(0, 7); S.calSel = todayStr(); render(); },
  'cal-pick': (el) => {
    const d = el.dataset.d;
    S.calSel = d; S.calPopup = d; S.calAdd = false;
    if (d.slice(0, 7) !== S.calMonth) { S.calMonth = d.slice(0, 7); ensureRange(); }
    render();
  },

  // 집중
  'pomo-toggle': () => pomoToggle(),
  'pomo-reset': () => pomoReset(),
  'pomo-skip': () => pomoDone(true),
  'pomo-mode': (el) => pomoSetMode(el.dataset.m),
  'pomo-task-done': async () => {
    const t = task(P.taskId); if (!t) return;
    t.done = true; P.taskId = ''; render(); toast('완료 처리했습니다');
    await busy(() => call('google:updateTask', { listId: S.listId, taskId: t.id, patch: { done: true } }));
  },

  // 날씨
  'wx-open': () => { S.wxPopup = true; render(); },
  'wx-close': (el, e) => { if (el.dataset.self && e.target !== el) return; S.wxPopup = false; render(); },
  'cal-today': () => { S.tab = 'cal'; S.calMonth = todayStr().slice(0, 7); S.calSel = todayStr(); S.calPopup = todayStr(); S.calAdd = false; render(); },
  'wx-search': async () => {
    const name = $('#wx-q').value.trim(); if (!name) return;
    try { S.wxResults = await call('weather:search', { name }); } catch (e) { toast('검색 실패: ' + e.message); S.wxResults = []; }
    render();
  },
  'wx-pick': async (el) => {
    const r = S.wxResults[Number(el.dataset.i)];
    S.settings.weather = { name: r.name, lat: r.lat, lon: r.lon };
    S.wxResults = null; S.wx = null; await saveSettings(); render(); loadWeather();
  },

  // 노션
  nview: (el) => { S.notionViewId = el.dataset.id; S.notionStack = []; S.notionData = null; loadNotion(); },
  'n-back': () => { S.notionStack.pop(); S.notionData = null; loadNotion(); },
  'n-sub': (el) => {
    const kind = el.dataset.kind;
    const v = { id: 'sub-' + el.dataset.id, name: el.dataset.name, notionId: el.dataset.id.replace(/-/g, ''), kind };
    if (kind === 'database') Object.assign(v, { statusProp: '', dateProp: '', hideStatuses: [], extraProps: [] });
    S.notionStack.push(v); S.notionData = null; S.notionErr = ''; render();
    if (kind === 'database') {
      // 하위 DB는 상태와 날짜 속성을 자동 추정
      call('notion:resolve', { input: v.notionId }).then(r => {
        v.statusProp = (r.props.find(p => p.type === 'status') || r.props.find(p => p.type === 'select') || {}).name || '';
        v.dateProp = (r.props.find(p => p.type === 'date') || {}).name || '';
        loadNotion();
      }).catch(e => { S.notionErr = e.message; render(); });
    } else loadNotion();
  },
  'n-todo': async (el) => {
    const on = el.dataset.on !== '1';
    const b = S.notionData?.blocks?.find(x => x.id === el.dataset.id); if (b) b.checked = on; render();
    await busy(() => call('notion:setTodo', { blockId: el.dataset.id, checked: on }));
  },
  'n-add-todo': async () => {
    const inp = $('#n-todo-new'); const text = inp.value.trim(); if (!text) return;
    const D = S.notionData; inp.value = '';
    await busy(() => call('notion:appendTodo', { notionId: D.view.notionId, text }));
    await loadNotion();
  },
  'n-add-row': async () => {
    const inp = $('#n-new'); const title = inp.value.trim(); if (!title) return;
    const D = S.notionData; inp.value = '';
    await busy(() => call('notion:addRow', { notionId: D.view.notionId, titleProp: D.titleProp, title }));
    toast('노션에 추가했습니다. 숨김 상태이면 목록에 안 보일 수 있습니다');
    await loadNotion();
  },
  'n-save': async () => {
    const token = $('#n-token').value.trim(); if (!token) return toast('토큰을 입력하세요');
    try {
      const r = await call('notion:setToken', { token });
      S.n = await call('notion:status'); toast(`노션 연결 완료${r.name ? ' (' + r.name + ')' : ''}`); render();
    } catch (e) { await call('notion:setToken', { token: '' }); S.n = await call('notion:status'); toast('토큰 확인 실패: ' + e.message); render(); }
  },
  'n-disconnect': async () => { await call('notion:setToken', { token: '' }); S.n = await call('notion:status'); S.notionData = null; render(); },

  // 메모
  'memo-to-notion': async () => {
    const v = viewById($('#memo-target').value); if (!v || !S.memo.trim()) return toast('보낼 메모가 없습니다');
    await busy(() => call('notion:appendParagraph', { notionId: v.notionId, text: S.memo }));
    toast(`"${v.name}" 페이지 끝에 추가했습니다`);
  },

  // D-day
  'dd-add': async () => {
    const name = $('#dd-name').value.trim(), date = $('#dd-date').value;
    if (!name || !date) return toast('이름과 날짜를 입력하세요');
    S.ddays.push({ id: uid(), name, date, pinned: false }); await saveKey('ddays'); render();
  },
  'dd-del': async (el) => { S.ddays = S.ddays.filter(d => d.id !== el.dataset.id); await saveKey('ddays'); render(); },
  'dd-pin': async (el) => {
    S.ddays.forEach(d => { d.pinned = d.id === el.dataset.id ? !d.pinned : false; });
    await saveKey('ddays'); render();
  },

  // 설정
  'set-toggle': async (el) => {
    const k = el.dataset.k; S.settings[k] = !S.settings[k]; await saveSettings(); applyTheme(); render();
    if (k === 'showUndatedTasks') render();
  },
  'pomo-opt': async (el) => {
    const k = el.dataset.k; S.settings.pomo = { ...pomoCfg(), [k]: !pomoCfg()[k] }; await saveSettings(); render();
  },
  'set-accent': async (el) => { S.settings.accent = el.dataset.k; await saveSettings(); applyTheme(); render(); },
  'set-dow': async (el) => {
    const i = Number(el.dataset.i); const s = new Set(S.settings.workDays || []);
    s.has(i) ? s.delete(i) : s.add(i); S.settings.workDays = [...s].sort(); await saveSettings(); render();
  },
  'set-cal': async (el) => {
    let sel = [...(S.settings.calendars || [])];
    if (!sel.length) sel = S.calendars.filter(c => c.primary).map(c => c.id);
    sel = sel.includes(el.dataset.id) ? sel.filter(x => x !== el.dataset.id) : [...sel, el.dataset.id];
    S.settings.calendars = sel; await saveSettings(); render(); loadGoogle();
  },
  'v-add': async () => {
    const inp = $('#v-new'); const input = inp.value.trim(); if (!input) return;
    try {
      const r = await call('notion:resolve', { input });
      const v = { id: 'v-' + uid(), name: r.title, notionId: r.notionId, kind: r.kind };
      if (r.kind === 'database') {
        v.props = r.props;
        v.statusProp = (r.props.find(p => p.type === 'status') || r.props.find(p => p.type === 'select') || {}).name || '';
        v.dateProp = (r.props.find(p => p.type === 'date') || {}).name || '';
        v.hideStatuses = []; v.extraProps = [];
      }
      S.settings.notionViews.push(v); await saveSettings(); inp.value = ''; toast(`"${v.name}" 추가`); render();
    } catch (e) { toast('추가 실패: ' + e.message); }
  },
  'v-del': async (el) => {
    if (!confirm('이 보기를 목록에서 뺄까요? 노션 원본은 그대로입니다.')) return;
    S.settings.notionViews = S.settings.notionViews.filter(v => v.id !== el.dataset.id); await saveSettings(); render();
  },
  'v-up': async (el) => moveView(Number(el.dataset.i), -1),
  'v-down': async (el) => moveView(Number(el.dataset.i), 1),
  'v-props': async (el) => {
    const v = viewById(el.dataset.id);
    try { const r = await call('notion:resolve', { input: v.notionId }); v.props = r.props; await saveSettings(); render(); }
    catch (e) { toast('불러오기 실패: ' + e.message); }
  },
  'v-hide': async (el) => {
    const v = viewById(el.dataset.id); const o = el.dataset.o; const s = new Set(v.hideStatuses || []);
    s.has(o) ? s.delete(o) : s.add(o); v.hideStatuses = [...s]; await saveSettings(); render();
  },
  'v-extra': async (el) => {
    const v = viewById(el.dataset.id); const o = el.dataset.o; const s = new Set(v.extraProps || []);
    s.has(o) ? s.delete(o) : s.add(o); v.extraProps = [...s]; await saveSettings(); render();
  }
};

const changes = {
  'pomo-task': (el) => { P.taskId = el.value; render(); },
  'pomo-num': async (el) => {
    const k = el.dataset.k; const v = Math.max(Number(el.min) || 1, Math.min(Number(el.max) || 180, Math.round(Number(el.value) || 0)));
    const cfg = { ...pomoCfg(), [k]: v }; S.settings.pomo = cfg; el.value = v; await saveSettings();
    if (!P.running) P.remain = pomoLen(P.mode);
  },
  'list-change': (el) => { S.listId = el.value; loadGoogle(); },
  'ev-allday': (el) => { $('#ev-times').style.display = el.checked ? 'none' : 'flex'; },
  'n-status': async (el) => {
    const D = S.notionData; const r = D.rows.find(x => x.id === el.dataset.id); if (r) r.status = el.value;
    await busy(() => call('notion:setStatus', { pageId: el.dataset.id, statusProp: D.view.statusProp, statusType: D.statusType, value: el.value }));
    render();
  },
  'set-workend': async (el) => { S.settings.workEnd = el.value; await saveSettings(); },
  'set-tasklist': async (el) => { S.settings.taskListId = el.value; S.listId = el.value; await saveSettings(); loadGoogle(); },
  'set-refresh': async (el) => { S.settings.refreshMin = Number(el.value); await saveSettings(); startTimers(); },
  'v-name': async (el) => { viewById(el.dataset.id).name = el.value.trim() || '이름 없음'; await saveSettings(); },
  'v-status': async (el) => { viewById(el.dataset.id).statusProp = el.value; viewById(el.dataset.id).hideStatuses = []; await saveSettings(); render(); },
  'v-date': async (el) => { viewById(el.dataset.id).dateProp = el.value; await saveSettings(); }
};

async function addTask(inp, due) {
  const title = inp.value.trim(); if (!title) return;
  if (!S.listId) return toast('할 일 목록이 없습니다');
  inp.value = '';
  const temp = { id: 'tmp-' + uid(), title, due, done: false, parent: '' };
  S.tasks.push(temp); render();
  await busy(async () => {
    const r = await call('google:addTask', { listId: S.listId, title, due });
    temp.id = r.id;
  });
  render();
  const again = S.tab === 'todo' ? $('#task-new') : $('#cal-task-new'); again?.focus();
}

function shiftMonth(n) {
  const [y, m] = S.calMonth.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  S.calMonth = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
  S.calSel = S.calMonth === todayStr().slice(0, 7) ? todayStr() : S.calMonth + '-01';
  ensureRange(); render();
}
function ensureRange() {
  const r = neededRange();
  if (!S.evRange || r.min < S.evRange.min || r.max > S.evRange.max) loadGoogle();
}
async function moveView(i, d) {
  const arr = S.settings.notionViews; const j = i + d;
  if (j < 0 || j >= arr.length) return;
  [arr[i], arr[j]] = [arr[j], arr[i]]; await saveSettings(); render();
}

// ---------- 이벤트 연결 ----------
function wire() {
  $('#btn-mini').innerHTML = I.shrink; $('#btn-expand').innerHTML = I.expand;
  $('#btn-mini').onclick = () => setMiniMode(true);
  $('#btn-expand').onclick = () => setMiniMode(false);
  $('#btn-mini-pomo').onclick = () => pomoToggle();
  $('#mini').addEventListener('dblclick', (e) => { if (!e.target.closest('button')) setMiniMode(false); });
  $('#btn-pin').innerHTML = I.pin; $('#btn-close').innerHTML = I.close;
  $('#btn-pin').onclick = async () => { S.settings.alwaysOnTop = await call('win:pin', { on: !S.settings.alwaysOnTop }); applyTheme(); toast(S.settings.alwaysOnTop ? '항상 위에 고정' : '고정 해제'); };
  $('#btn-close').onclick = () => call('win:hide');
  $('#btn-refresh').onclick = () => refreshAll(true);

  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    S.tab = b.dataset.tab; S.editing = null; S.calPopup = null; S.calAdd = false; render();
    if (S.tab === 'notion' && !S.notionData) loadNotion();
  });
  const view = $('#view');
  view.addEventListener('click', (e) => {
    const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
    const fn = actions[el.dataset.a]; if (fn) fn(el, e);
  });
  view.addEventListener('dblclick', (e) => {
    const el = e.target.closest('[data-dbl]'); if (!el) return;
    if (el.dataset.dbl === 'task-edit') { S.editing = 'task:' + el.dataset.id; render(); }
  });
  view.addEventListener('change', (e) => {
    const el = e.target.closest('[data-change]'); if (!el) return;
    changes[el.dataset.change]?.(el, e);
  });
  view.addEventListener('input', (e) => {
    const el = e.target.closest('[data-input]'); if (!el) return;
    if (el.dataset.input === 'set-opacity') {
      S.settings.opacity = Number(el.value) / 100; $('#op-val').textContent = el.value + '%';
      clearTimeout(S._opT); S._opT = setTimeout(saveSettings, 80);
    }
  });
  view.addEventListener('keydown', (e) => {
    const el = e.target.closest('[data-enter]');
    if (e.key === 'Escape' && S.editing) { S.editing = null; render(); return; }
    if (e.key === 'Escape' && S.wxPopup) { S.wxPopup = false; render(); return; }
    if (e.key === 'Escape' && S.calPopup) { S.calPopup = null; S.calAdd = false; render(); return; }
    if (!el || e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    actions[el.dataset.enter]?.(el, e);
  });
  view.addEventListener('focusout', (e) => {
    if (e.target.id === 'edit-input' && S.editing) setTimeout(() => { if (S.editing) actions['task-edit-save'](e.target); }, 120);
  });
  window.dm.onFocus(() => { if (S.lastSync && Date.now() - S.lastSync > 60000) refreshAll(); });
}

let timers = [];
function startTimers() {
  timers.forEach(clearInterval); timers = [];
  timers.push(setInterval(() => {
    const el = $('#leave-left'); if (el) el.textContent = leaveText().replace(/(\d+)시간 (\d+)분/, (_, h, m) => `${h}:${pad(m)}`);
    renderHeader();
    // 날짜가 바뀌면 오늘로 이동
    if (S._day !== todayStr()) { if (S.todoDate === S._day) S.todoDate = todayStr(); S._day = todayStr(); render(); }
  }, 30000));
  timers.push(setInterval(() => refreshAll(), Math.max(1, S.settings.refreshMin || 5) * 60000));
  timers.push(setInterval(pomoTick, 1000));
  timers.push(setInterval(renderMini, 30000));
  timers.push(setInterval(loadWeather, 30 * 60000));
}

async function init() {
  const d = await call('data:get');
  Object.assign(S, { settings: d.settings, memo: d.memo || '', ddays: d.ddays || [], focus: d.focus || { days: {} }, version: d.version });
  P.remain = pomoLen('focus');
  if (!S.settings.formalV1) { S.settings.accent = 'navy'; S.settings.formalV1 = true; saveSettings(); }
  S._day = todayStr();
  [S.g, S.n] = await Promise.all([call('google:status'), call('notion:status')]);
  applyTheme(); wire(); render(); startTimers();
  loadWeather();
  await loadGoogle(true);
}
init();
