// ChatWave — vanilla JS chat app
// Single-file architecture: state in localStorage, render functions per view.

// ============ Icons (inline SVG) ============
const icons = {
  message: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  x: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  pencil: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',
  users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
  logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
  arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  video: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>',
  more: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>',
  smile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
  paperclip: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.234 20.252 21 12.3"/><path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486"/></svg>',
  send: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>',
  reply: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>',
  trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  pencilSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',
  check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  checkCheck: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>',
  info: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  camera: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
  sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
  userX: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/></svg>',
  key: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
};

// ============ Storage ============
const STORAGE_KEY = 'chatwave-vanilla-v1';

const seedUsers = () => {
  const now = Date.now();
  return [
    { id: 'u1', username: 'you', name: 'You', avatar: avatarUrl('you'), bio: 'Hey there! I am using ChatWave.', online: true },
    { id: 'u2', username: 'shushank', name: 'Shushank Saxena', avatar: avatarUrl('shushank'), bio: 'Designer & coffee lover ☕', online: true },
    { id: 'u3', username: 'vansh', name: 'Vansh', avatar: avatarUrl('vansh'), bio: 'Building cool stuff.', online: false, lastSeen: now - 1000 * 60 * 30 },
    { id: 'u4', username: 'aman', name: 'Aman', avatar: avatarUrl('aman'), bio: 'Photographer 📸', online: true },
    { id: 'u5', username: 'akansha', name: 'Akansha', avatar: avatarUrl('akansha'), bio: 'On a road trip 🚗', online: false, lastSeen: now - 1000 * 60 * 60 * 3 },
  ];
};

const seedChats = () => {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  return [
    { id: 'c1', type: 'dm', memberIds: ['u1', 'u2'], createdAt: now - 5 * day },
    { id: 'c2', type: 'dm', memberIds: ['u1', 'u3'], createdAt: now - 3 * day },
    { id: 'c3', type: 'dm', memberIds: ['u1', 'u4'], createdAt: now - 2 * day },
    { id: 'c4', type: 'dm', memberIds: ['u1', 'u5'], createdAt: now - 1 * day },
    { id: 'g1', type: 'group', name: 'Design Team', avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=design', memberIds: ['u1', 'u2', 'u4'], createdAt: now - 7 * day },
    { id: 'g2', type: 'group', name: 'Weekend Trip 🏔️', avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=trip', memberIds: ['u1', 'u3', 'u5'], createdAt: now - 4 * day },
  ];
};

const seedMessages = () => {
  const now = Date.now();
  const min = 60 * 1000, hr = 60 * min, day = 24 * hr;
  return [
    { id: 'm1', chatId: 'c1', senderId: 'u2', text: 'Hey! Did you see the new mockups?', createdAt: now - day - 2 * hr, status: 'seen' },
    { id: 'm2', chatId: 'c1', senderId: 'u1', text: 'Yes, they look amazing 🔥', createdAt: now - day - 110 * min, status: 'seen' },
    { id: 'm3', chatId: 'c1', senderId: 'u2', text: "Glad you like them! Let's ship Friday.", createdAt: now - day - 100 * min, status: 'seen' },
    { id: 'm4', chatId: 'c1', senderId: 'u2', text: 'Coffee tomorrow? ☕', createdAt: now - 30 * min, status: 'delivered' },
    { id: 'm5', chatId: 'c2', senderId: 'u3', text: 'Pushed the fix to staging.', createdAt: now - 4 * hr, status: 'seen' },
    { id: 'm6', chatId: 'c2', senderId: 'u1', text: 'Reviewing now 👀', createdAt: now - 3 * hr - 50 * min, status: 'seen' },
    { id: 'm7', chatId: 'c3', senderId: 'u4', text: 'Photos from yesterday 📸', createdAt: now - 6 * hr, status: 'seen' },
    { id: 'm9', chatId: 'c4', senderId: 'u5', text: 'On my way back tonight 🚗', createdAt: now - 15 * min, status: 'delivered' },
    { id: 'm10', chatId: 'g1', senderId: 'u4', text: 'Standup in 10!', createdAt: now - 2 * hr, status: 'seen' },
    { id: 'm11', chatId: 'g1', senderId: 'u2', text: 'On my way 🏃', createdAt: now - 2 * hr + min, status: 'seen' },
    { id: 'm12', chatId: 'g1', senderId: 'u1', text: 'Joining now.', createdAt: now - 119 * min, status: 'seen' },
    { id: 'm13', chatId: 'g2', senderId: 'u5', text: 'Booked the cabin ✅', createdAt: now - day, status: 'seen' },
    { id: 'm14', chatId: 'g2', senderId: 'u5', text: "Can't wait!", createdAt: now - day + 5 * min, status: 'seen' },
    { id: 'm15', chatId: 'g2', senderId: 'u3', text: "Who's driving?", createdAt: now - 45 * min, status: 'delivered' },
  ];
};

function avatarUrl(seed) {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;
}

const defaultSettings = {
  theme: 'light',
  notifications: true,
  sounds: true,
  readReceipts: true,
  lastSeenVisible: true,
};

let state;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = JSON.parse(raw);
      // ensure shape
      state.users ||= seedUsers();
      state.chats ||= seedChats();
      state.messages ||= seedMessages();
      state.accounts ||= [];
      state.blocked ||= [];
      state.settings = { ...defaultSettings, ...(state.settings || {}) };
      state.activeChatId ||= null;
      state.currentUserId ||= null;
      return;
    }
  } catch (e) { console.error(e); }
  state = {
    accounts: [],
    currentUserId: null,
    users: seedUsers(),
    chats: seedChats(),
    messages: seedMessages(),
    blocked: [],
    activeChatId: null,
    settings: { ...defaultSettings },
  };
}

function saveState() {
  // strip transient typing flags before save
  const clone = { ...state, chats: state.chats.map(c => { const { typing, ...rest } = c; return rest; }) };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clone)); } catch (e) { console.error(e); }
}

// ============ Helpers ============
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function uid() { return 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
function nl2br(s) { return escapeHtml(s).replace(/\n/g, '<br>'); }

function userById(id) { return state.users.find(u => u.id === id); }
function currentUser() { return userById(state.currentUserId); }
function chatById(id) { return state.chats.find(c => c.id === id); }
function messagesForChat(id) {
  return state.messages.filter(m => m.chatId === id).sort((a, b) => a.createdAt - b.createdAt);
}
function lastMessage(chatId) {
  const arr = messagesForChat(chatId);
  return arr[arr.length - 1];
}
function unreadCount(chatId) {
  return state.messages.filter(m => m.chatId === chatId && m.senderId !== state.currentUserId && m.status !== 'seen').length;
}
function chatDisplay(chat) {
  if (chat.type === 'group') {
    return {
      name: chat.name || 'Group',
      avatar: chat.avatar || `https://api.dicebear.com/7.x/shapes/svg?seed=${chat.id}`,
      subtitle: `${chat.memberIds.length} members`,
    };
  }
  const otherId = chat.memberIds.find(id => id !== state.currentUserId);
  const other = userById(otherId);
  return {
    name: other?.name || 'Unknown',
    avatar: other?.avatar || '',
    subtitle: other?.online ? 'online' : `last seen ${formatLastSeen(other?.lastSeen)}`,
    isOnline: other?.online,
    other,
  };
}

// ============ Time formatting ============
function pad(n) { return n < 10 ? '0' + n : n; }
function formatTime(ts) {
  const d = new Date(ts);
  return pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function isToday(ts) {
  const d = new Date(ts), n = new Date();
  return d.toDateString() === n.toDateString();
}
function isYesterday(ts) {
  const d = new Date(ts), n = new Date(); n.setDate(n.getDate() - 1);
  return d.toDateString() === n.toDateString();
}
function formatChatListTime(ts) {
  const d = new Date(ts);
  if (isToday(ts)) return formatTime(ts);
  if (isYesterday(ts)) return 'Yesterday';
  const diff = (Date.now() - ts) / (24 * 3600 * 1000);
  if (diff < 7) return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + String(d.getFullYear()).slice(2);
}
function formatDateSeparator(ts) {
  if (isToday(ts)) return 'Today';
  if (isYesterday(ts)) return 'Yesterday';
  const d = new Date(ts);
  return ['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
}
function formatLastSeen(ts) {
  if (!ts) return 'offline';
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return m + 'm ago';
  if (m < 1440) return Math.floor(m / 60) + 'h ago';
  return Math.floor(m / 1440) + 'd ago';
}
function shouldShowDateSep(prev, current) {
  if (!prev) return true;
  return new Date(prev).toDateString() !== new Date(current).toDateString();
}

// ============ Toast ============
function toast(msg, type = 'info') {
  const c = $('#toast-container');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2400);
  setTimeout(() => el.remove(), 2800);
}

// ============ Avatar ============
function avatarHTML(src, name, size = 40, online = false) {
  const initials = (name || '?').split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  const dot = online ? `<span class="dot"></span>` : '';
  if (src) {
    return `<div class="avatar" style="width:${size}px;height:${size}px"><img src="${escapeHtml(src)}" alt="${escapeHtml(name||'')}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'initials',textContent:'${initials}'}))" />${dot}</div>`;
  }
  return `<div class="avatar" style="width:${size}px;height:${size}px"><div class="initials">${initials}</div>${dot}</div>`;
}

// ============ Apply theme ============
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.settings.theme);
}

// ============ Router / Render ============
let currentView = null;
function navigate(view) {
  currentView = view;
  if (view === 'login') return renderLogin();
  if (view === 'signup') return renderSignup();
  if (view === 'settings') return renderSettings();
  return renderApp();
}

function rerender() {
  navigate(currentView || 'app');
}

// ============ Auth views ============
function renderLogin() {
  const root = $('#app');
  root.innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-logo">
          <div class="logo lg"><div class="badge">${icons.message}</div><span>ChatWave</span></div>
        </div>
        <h1>Welcome back</h1>
        <p class="sub">Sign in to continue chatting</p>
        <form id="login-form">
          <div class="field">
            <label for="username">Username</label>
            <input class="input" id="username" placeholder="alice" autocomplete="username" required />
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input class="input" id="password" type="password" placeholder="••••••••" autocomplete="current-password" required />
          </div>
          <button type="submit" class="btn glow full">Sign in</button>
        </form>
        <p class="muted center-text mt-6" style="font-size:13px">
          New here? <a href="#" id="to-signup">Create an account</a>
        </p>
        ${state.accounts.length === 0 ? '<p class="muted center-text mt-4" style="font-size:12px">No accounts yet — sign up to get started.</p>' : ''}
      </div>
    </div>`;
  $('#login-form').addEventListener('submit', e => {
    e.preventDefault();
    const u = $('#username').value.trim().toLowerCase();
    const p = $('#password').value;
    const acc = state.accounts.find(a => a.username === u);
    if (!acc) return toast('Account not found', 'error');
    if (acc.password !== p) return toast('Incorrect password', 'error');
    state.currentUserId = acc.userId;
    saveState();
    toast('Welcome back!', 'success');
    navigate('app');
  });
  $('#to-signup').addEventListener('click', e => { e.preventDefault(); navigate('signup'); });
}

function renderSignup() {
  const root = $('#app');
  root.innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-logo">
          <div class="logo lg"><div class="badge">${icons.message}</div><span>ChatWave</span></div>
        </div>
        <h1>Create your account</h1>
        <p class="sub">Join ChatWave in seconds</p>
        <form id="signup-form">
          <div class="field">
            <label for="name">Display name</label>
            <input class="input" id="name" placeholder="Alice Carter" required />
          </div>
          <div class="field">
            <label for="username">Username</label>
            <input class="input" id="username" placeholder="alice" required />
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input class="input" id="password" type="password" placeholder="At least 4 characters" required />
          </div>
          <button type="submit" class="btn glow full">Create account</button>
        </form>
        <p class="muted center-text mt-6" style="font-size:13px">
          Already have an account? <a href="#" id="to-login">Sign in</a>
        </p>
      </div>
    </div>`;
  $('#signup-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const u = $('#username').value.trim().toLowerCase();
    const p = $('#password').value;
    if (u.length < 3) return toast('Username must be at least 3 chars', 'error');
    if (p.length < 4) return toast('Password must be at least 4 chars', 'error');
    if (state.accounts.some(a => a.username === u)) return toast('Username taken', 'error');
    // Update u1 (You) with the signed-up identity
    const id = 'u1';
    const userIdx = state.users.findIndex(x => x.id === id);
    if (userIdx >= 0) {
      state.users[userIdx] = { ...state.users[userIdx], username: u, name: name || u, avatar: avatarUrl(u) };
    }
    state.accounts.push({ username: u, password: p, userId: id });
    state.currentUserId = id;
    saveState();
    toast('Account created!', 'success');
    navigate('app');
  });
  $('#to-login').addEventListener('click', e => { e.preventDefault(); navigate('login'); });
}

// ============ Main app ============
function renderApp() {
  if (!state.currentUserId) return navigate('login');
  const root = $('#app');
  const me = currentUser();
  const myChats = state.chats
    .filter(c => c.memberIds.includes(state.currentUserId))
    .sort((a, b) => (lastMessage(b.id)?.createdAt || b.createdAt) - (lastMessage(a.id)?.createdAt || a.createdAt));

  const onlineUsers = state.users.filter(u => u.id !== state.currentUserId && u.online);

  root.innerHTML = `
    <div class="app-shell ${state.activeChatId ? 'has-active' : ''}" id="app-shell">
      <aside class="sidebar">
        <div class="sb-header">
          <div class="logo sm"><div class="badge">${icons.message}</div><span>ChatWave</span></div>
          <div class="actions">
            <button class="btn icon" id="open-settings" title="Settings">${icons.settings}</button>
            <button class="btn icon" id="logout-btn" title="Log out">${icons.logout}</button>
          </div>
        </div>
        <div class="sb-search ${'' /* search-state */}">
          <div class="wrap">
            <span class="ico">${icons.search}</span>
            <input id="chat-search" placeholder="Search chats..." />
            <button class="clear" id="clear-search">${icons.x}</button>
          </div>
        </div>
        ${onlineUsers.length ? `
          <div class="sb-section-label">Online now</div>
          <div class="online-strip scroll-thin">
            ${onlineUsers.map(u => `
              <button class="online-bubble" data-user-id="${u.id}" title="Chat with ${escapeHtml(u.name)}">
                ${avatarHTML(u.avatar, u.name, 44, true)}
                <span>${escapeHtml(u.name.split(' ')[0])}</span>
              </button>`).join('')}
          </div>` : ''}
        <div class="chat-list scroll-thin" id="chat-list">
          ${myChats.length === 0 ? '<div class="empty">No chats yet. Start one below.</div>' :
            myChats.map(c => renderChatItem(c)).join('')}
        </div>
        <div class="sb-footer">
          <button class="me" id="open-settings-2">
            ${avatarHTML(me?.avatar, me?.name, 36)}
            <div class="info">
              <div class="name">${escapeHtml(me?.name || '')}</div>
              <div class="uname">@${escapeHtml(me?.username || '')}</div>
            </div>
          </button>
          <button class="btn icon" id="new-group-btn" title="New group">${icons.users}</button>
          <button class="btn icon primary" id="new-chat-btn" title="New chat">${icons.pencil}</button>
        </div>
      </aside>
      <section class="chat-area" id="chat-area">${renderChatArea()}</section>
    </div>
  `;
  attachAppHandlers();
  // Auto scroll
  scrollMessagesToBottom();
}

function renderChatItem(c) {
  const d = chatDisplay(c);
  const last = lastMessage(c.id);
  const unread = unreadCount(c.id);
  const active = c.id === state.activeChatId;
  const typing = (c.typing || []).length > 0;
  let preview = 'No messages yet';
  if (typing) preview = 'typing...';
  else if (last?.deleted) preview = 'Message deleted';
  else if (last?.attachment) preview = '📎 ' + last.attachment.name;
  else if (last?.text) preview = last.text;
  return `
    <button class="chat-item ${active ? 'active' : ''}" data-chat-id="${c.id}">
      ${avatarHTML(d.avatar, d.name, 48, d.isOnline)}
      <div class="info">
        <div class="top">
          <span class="name">${escapeHtml(d.name)}</span>
          ${last ? `<span class="meta">${formatChatListTime(last.createdAt)}</span>` : ''}
        </div>
        <div class="bottom">
          <span class="last">${escapeHtml(preview)}</span>
          ${unread > 0 && !active ? `<span class="unread-badge">${unread}</span>` : ''}
        </div>
      </div>
    </button>`;
}

function renderChatArea() {
  const chat = state.activeChatId ? chatById(state.activeChatId) : null;
  if (!chat) {
    return `
      <div class="empty-state">
        <div class="inner">
          <div class="icon-circle">${icons.info}</div>
          <h2>Select a chat</h2>
          <p>Choose a conversation from the sidebar to start messaging.</p>
        </div>
      </div>`;
  }
  const d = chatDisplay(chat);
  const isTyping = (chat.typing || []).length > 0;
  const msgs = messagesForChat(chat.id);

  let messagesHtml = '';
  if (msgs.length === 0) {
    messagesHtml = '<div class="empty" style="text-align:center;color:var(--muted-fg);margin-top:48px;font-size:13px">No messages yet. Say hi 👋</div>';
  } else {
    let prevTs;
    let prevSenderId;
    for (const m of msgs) {
      if (shouldShowDateSep(prevTs, m.createdAt)) {
        messagesHtml += `<div class="date-sep"><span>${formatDateSeparator(m.createdAt)}</span></div>`;
        prevSenderId = null;
      }
      const showSender = chat.type === 'group' && m.senderId !== prevSenderId;
      messagesHtml += renderMessage(m, showSender);
      prevTs = m.createdAt;
      prevSenderId = m.senderId;
    }
  }
  if (isTyping) {
    messagesHtml += `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
  }

  return `
    <header class="chat-header">
      <button class="btn icon back-btn" id="back-btn">${icons.arrowLeft}</button>
      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;cursor:${chat.type==='group'?'pointer':'default'}" id="chat-header-info">
        ${avatarHTML(d.avatar, d.name, 42, d.isOnline)}
        <div class="info">
          <div class="name">${escapeHtml(d.name)}</div>
          <div class="status ${isTyping ? 'typing' : ''}">${escapeHtml(isTyping ? 'typing...' : d.subtitle)}</div>
        </div>
      </div>
      <div class="actions">
        <button class="btn icon" id="call-voice" title="Voice call">${icons.phone}</button>
        <button class="btn icon" id="call-video" title="Video call">${icons.video}</button>
        <button class="btn icon" id="chat-more" title="More">${icons.more}</button>
      </div>
    </header>
    <div class="messages scroll-thin" id="messages">${messagesHtml}</div>
    <div class="composer" id="composer">
      <div id="reply-preview-slot"></div>
      <div id="attachment-preview-slot"></div>
      <div class="row" style="position:relative">
        <button class="btn icon" id="emoji-btn" title="Emoji">${icons.smile}</button>
        <button class="btn icon" id="attach-btn" title="Attach">${icons.paperclip}</button>
        <input type="file" id="attach-input" accept="*/*" hidden />
        <textarea id="msg-input" placeholder="Message" rows="1"></textarea>
        <button class="btn icon primary" id="send-btn" title="Send">${icons.send}</button>
      </div>
    </div>
  `;
}

function renderMessage(m, showSender) {
  const isMine = m.senderId === state.currentUserId;
  const sender = userById(m.senderId);
  const replied = m.replyTo ? state.messages.find(x => x.id === m.replyTo) : null;
  const repliedSender = replied ? userById(replied.senderId) : null;

  let bubbleInner = '';
  if (replied) {
    const what = replied.deleted ? 'Message deleted' : (replied.text || (replied.attachment ? '📎 attachment' : ''));
    bubbleInner += `<div class="reply-quote"><div class="who">${escapeHtml(repliedSender?.name || '')}</div><div class="what">${escapeHtml(what)}</div></div>`;
  }
  if (m.deleted) {
    bubbleInner += `<em>This message was deleted</em>`;
  } else {
    if (m.attachment?.type === 'image') {
      bubbleInner += `<img class="attachment" src="${escapeHtml(m.attachment.url)}" alt="${escapeHtml(m.attachment.name)}" />`;
    } else if (m.attachment?.type === 'file') {
      bubbleInner += `<a class="file-att" href="${escapeHtml(m.attachment.url)}" download="${escapeHtml(m.attachment.name)}">${icons.download}<span>${escapeHtml(m.attachment.name)}</span></a>`;
    }
    if (m.text) bubbleInner += `<div>${nl2br(m.text)}</div>`;
  }

  let ticks = '';
  if (isMine && !m.deleted) {
    if (m.status === 'sent') ticks = `<span class="ticks">${icons.check}</span>`;
    else if (m.status === 'delivered') ticks = `<span class="ticks">${icons.checkCheck}</span>`;
    else if (m.status === 'seen') ticks = `<span class="ticks seen">${icons.checkCheck}</span>`;
  }
  const editedTag = (m.editedAt && !m.deleted) ? '<span>edited</span>' : '';

  bubbleInner += `<div class="meta">${editedTag}<span>${formatTime(m.createdAt)}</span>${ticks}</div>`;

  const senderHTML = showSender && !isMine ? `<div class="sender-name">${escapeHtml(sender?.name || '')}</div>` : '';
  const gutter = !isMine && showSender
    ? avatarHTML(sender?.avatar, sender?.name, 28)
    : (!isMine ? '<div class="gutter"></div>' : '');

  const actionsBtn = !m.deleted ? `<button class="msg-action-btn" data-msg-action="${m.id}">${icons.more}</button>` : '';

  return `
    <div class="msg-row ${isMine ? 'sent' : 'recv'}" data-msg-id="${m.id}">
      ${!isMine ? gutter : ''}
      <div class="msg-content">
        ${senderHTML}
        <div class="msg-actions-wrap">
          ${isMine ? actionsBtn : ''}
          <div class="bubble ${m.deleted ? 'deleted' : ''}">${bubbleInner}</div>
          ${!isMine ? actionsBtn : ''}
        </div>
      </div>
    </div>
  `;
}

// ============ App handlers ============
let replyToId = null;
let pendingAttachment = null; // { type, url, name, size }
let editingId = null;

function attachAppHandlers() {
  // Sidebar
  $('#open-settings').addEventListener('click', () => navigate('settings'));
  $('#open-settings-2').addEventListener('click', () => navigate('settings'));
  $('#logout-btn').addEventListener('click', () => {
    state.currentUserId = null; state.activeChatId = null; saveState();
    toast('Logged out', 'success'); navigate('login');
  });
  $('#new-chat-btn').addEventListener('click', openNewChatModal);
  $('#new-group-btn').addEventListener('click', openNewGroupModal);

  const search = $('#chat-search');
  const clear = $('#clear-search');
  search.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    e.target.parentElement.parentElement.classList.toggle('has-text', !!q);
    $$('#chat-list .chat-item').forEach(el => {
      const name = el.querySelector('.name').textContent.toLowerCase();
      el.style.display = name.includes(q) ? '' : 'none';
    });
  });
  clear.addEventListener('click', () => { search.value = ''; search.dispatchEvent(new Event('input')); search.focus(); });

  $$('.chat-item').forEach(el => {
    el.addEventListener('click', () => {
      state.activeChatId = el.dataset.chatId;
      // Mark messages as seen
      state.messages.forEach(m => {
        if (m.chatId === state.activeChatId && m.senderId !== state.currentUserId) m.status = 'seen';
      });
      replyToId = null; pendingAttachment = null; editingId = null;
      saveState(); rerender();
    });
  });

  $$('.online-bubble').forEach(b => {
    b.addEventListener('click', () => {
      const otherId = b.dataset.userId;
      const existing = state.chats.find(c => c.type === 'dm' && c.memberIds.includes(state.currentUserId) && c.memberIds.includes(otherId));
      if (existing) state.activeChatId = existing.id;
      else {
        const id = 'c_' + Date.now();
        state.chats.unshift({ id, type: 'dm', memberIds: [state.currentUserId, otherId], createdAt: Date.now() });
        state.activeChatId = id;
      }
      saveState(); rerender();
    });
  });

  // Chat area
  if (state.activeChatId) {
    const back = $('#back-btn'); back && back.addEventListener('click', () => { state.activeChatId = null; saveState(); rerender(); });
    $('#call-voice').addEventListener('click', () => toast('Voice calls coming soon', 'info'));
    $('#call-video').addEventListener('click', () => toast('Video calls coming soon', 'info'));
    $('#chat-more').addEventListener('click', e => {
      const chat = chatById(state.activeChatId);
      const items = [];
      if (chat.type === 'group') items.push({ label: 'Group info', onClick: () => openGroupInfoModal(chat.id) });
      items.push({ label: 'Mute notifications', onClick: () => toast('Mute coming soon', 'info') });
      items.push({ label: 'Search in chat', onClick: () => toast('Search coming soon', 'info') });
      showMenu(e.currentTarget, items, 'right');
    });
    const headerInfo = $('#chat-header-info');
    headerInfo.addEventListener('click', () => {
      const chat = chatById(state.activeChatId);
      if (chat?.type === 'group') openGroupInfoModal(chat.id);
    });

    // Composer
    const input = $('#msg-input');
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
    $('#send-btn').addEventListener('click', sendMessage);
    $('#attach-btn').addEventListener('click', () => $('#attach-input').click());
    $('#attach-input').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { toast('File too large (max 5MB)', 'error'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        pendingAttachment = {
          type: file.type.startsWith('image/') ? 'image' : 'file',
          url: reader.result, name: file.name, size: file.size,
        };
        renderAttachmentPreview();
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });
    $('#emoji-btn').addEventListener('click', e => { e.stopPropagation(); toggleEmojiPicker(); });

    // Message actions
    $$('.msg-action-btn').forEach(b => {
      b.addEventListener('click', e => {
        e.stopPropagation();
        const id = b.dataset.msgAction;
        const m = state.messages.find(x => x.id === id);
        if (!m) return;
        const isMine = m.senderId === state.currentUserId;
        const items = [{ label: 'Reply', icon: icons.reply, onClick: () => { replyToId = id; renderReplyPreview(); $('#msg-input').focus(); } }];
        if (isMine && m.text) items.push({ label: 'Edit', icon: icons.pencilSm, onClick: () => startEditing(id) });
        if (isMine) items.push({ label: 'Delete', icon: icons.trash, danger: true, onClick: () => { m.deleted = true; m.text = undefined; m.attachment = undefined; saveState(); rerender(); } });
        showMenu(b, items, isMine ? 'left' : 'right');
      });
    });

    renderReplyPreview();
    renderAttachmentPreview();
  }
}

function scrollMessagesToBottom() {
  const c = $('#messages'); if (c) c.scrollTop = c.scrollHeight;
}

function renderReplyPreview() {
  const slot = $('#reply-preview-slot'); if (!slot) return;
  if (!replyToId) { slot.innerHTML = ''; return; }
  const m = state.messages.find(x => x.id === replyToId);
  if (!m) { slot.innerHTML = ''; return; }
  const sender = userById(m.senderId);
  const what = m.text || (m.attachment ? '📎 attachment' : '');
  slot.innerHTML = `
    <div class="reply-preview">
      <div class="bar"></div>
      <div class="info">
        <div class="who">Reply to ${escapeHtml(sender?.name || '')}</div>
        <div class="what">${escapeHtml(what)}</div>
      </div>
      <button class="btn icon" id="cancel-reply">${icons.x}</button>
    </div>`;
  $('#cancel-reply').addEventListener('click', () => { replyToId = null; renderReplyPreview(); });
}

function renderAttachmentPreview() {
  const slot = $('#attachment-preview-slot'); if (!slot) return;
  if (!pendingAttachment) { slot.innerHTML = ''; return; }
  slot.innerHTML = `
    <div class="attachment-preview">
      ${pendingAttachment.type === 'image' ? `<img src="${escapeHtml(pendingAttachment.url)}" alt="" />` : `<span style="padding:0 4px">${icons.paperclip}</span>`}
      <div class="info"><div class="name">${escapeHtml(pendingAttachment.name)}</div></div>
      <button class="btn icon" id="cancel-att">${icons.x}</button>
    </div>`;
  $('#cancel-att').addEventListener('click', () => { pendingAttachment = null; renderAttachmentPreview(); });
}

function sendMessage() {
  const input = $('#msg-input');
  const text = input.value.trim();
  if (editingId) {
    const m = state.messages.find(x => x.id === editingId);
    if (m && text) { m.text = text; m.editedAt = Date.now(); }
    editingId = null;
    input.value = ''; input.placeholder = 'Message';
    saveState(); rerender(); return;
  }
  if (!text && !pendingAttachment) return;
  const msg = {
    id: uid(),
    chatId: state.activeChatId,
    senderId: state.currentUserId,
    text: text || undefined,
    attachment: pendingAttachment || undefined,
    replyTo: replyToId || undefined,
    createdAt: Date.now(),
    status: 'sent',
  };
  state.messages.push(msg);
  input.value = ''; input.style.height = 'auto';
  pendingAttachment = null; replyToId = null;
  saveState(); rerender();

  // simulate delivery + seen
  setTimeout(() => {
    const m = state.messages.find(x => x.id === msg.id);
    if (m) { m.status = 'delivered'; saveState(); if (state.activeChatId === msg.chatId) rerender(); }
  }, 600);
  setTimeout(() => {
    const m = state.messages.find(x => x.id === msg.id);
    if (m) { m.status = 'seen'; saveState(); if (state.activeChatId === msg.chatId) rerender(); }
  }, 1800);

  // auto-reply for DMs
  const chat = chatById(msg.chatId);
  if (chat && chat.type === 'dm') {
    const otherId = chat.memberIds.find(id => id !== state.currentUserId);
    if (otherId) {
      setTimeout(() => {
        const c = chatById(msg.chatId); if (!c) return;
        c.typing = [otherId];
        if (state.activeChatId === c.id) rerender();
      }, 1100);
      setTimeout(() => {
        const c = chatById(msg.chatId); if (!c) return;
        c.typing = [];
        const replies = ['Got it 👍', 'Sounds good!', 'Haha nice 😄', 'Let me check.', 'On it!', 'Thanks!'];
        const reply = {
          id: uid(),
          chatId: msg.chatId,
          senderId: otherId,
          text: replies[Math.floor(Math.random() * replies.length)],
          createdAt: Date.now(),
          status: 'delivered',
        };
        state.messages.push(reply);
        saveState();
        if (state.activeChatId === c.id) rerender();
      }, 2800);
    }
  }
}

function startEditing(id) {
  const m = state.messages.find(x => x.id === id); if (!m) return;
  editingId = id;
  const input = $('#msg-input');
  input.value = m.text || '';
  input.placeholder = 'Editing message... (Enter to save)';
  input.focus();
}

// ============ Emoji picker ============
const emojiList = ['😀','😃','😄','😁','😆','🥹','😅','😂','🤣','😊','😇','🙂','😉','😌','😍','🥰','😘','😗','😙','😚','😋','😛','😝','😜','🤪','🤨','🧐','🤓','😎','🥸','🤩','🥳','😏','😒','😞','😔','😟','😕','🙁','☹️','😣','😖','😫','😩','🥺','😢','😭','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤗','🤔','🤭','🫢','🤫','🤥','😶','😐','😑','😬','🙄','😯','😦','😧','😮','😲','🥱','😴','🤤','😪','😵','🤐','🥴','🤢','🤮','🤧','😷','🤒','🤕','🤑','🤠','😈','👍','👎','👏','🙌','🙏','🫶','👋','🤝','💪','🔥','✨','🎉','🎊','❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','💯','💢','💥','💫','💦','💨','🕳️','💣','💬'];
let emojiPickerEl = null;

function toggleEmojiPicker() {
  if (emojiPickerEl) { emojiPickerEl.remove(); emojiPickerEl = null; return; }
  emojiPickerEl = document.createElement('div');
  emojiPickerEl.className = 'emoji-picker scroll-thin';
  emojiPickerEl.innerHTML = emojiList.map(e => `<button data-emoji="${e}">${e}</button>`).join('');
  $('#composer .row').appendChild(emojiPickerEl);
  emojiPickerEl.addEventListener('click', e => {
    if (e.target.dataset.emoji) {
      const input = $('#msg-input');
      input.value += e.target.dataset.emoji;
      input.focus();
    }
  });
  setTimeout(() => {
    document.addEventListener('click', closePickerOnce);
  }, 0);
}
function closePickerOnce(e) {
  if (emojiPickerEl && !emojiPickerEl.contains(e.target) && e.target.closest('#emoji-btn') == null) {
    emojiPickerEl.remove(); emojiPickerEl = null;
    document.removeEventListener('click', closePickerOnce);
  }
}

// ============ Menus ============
let openMenu = null;
function showMenu(anchor, items, side = 'right') {
  if (openMenu) { openMenu.remove(); openMenu = null; }
  const menu = document.createElement('div');
  menu.className = 'menu';
  menu.innerHTML = items.map((it, i) => `<button data-i="${i}" class="${it.danger ? 'danger' : ''}">${it.icon || ''}<span>${escapeHtml(it.label)}</span></button>`).join('');
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  const mw = menu.offsetWidth;
  let left = side === 'right' ? r.right - mw : r.left;
  left = Math.max(8, Math.min(left, window.innerWidth - mw - 8));
  let top = r.bottom + 4;
  if (top + menu.offsetHeight > window.innerHeight - 8) top = r.top - menu.offsetHeight - 4;
  menu.style.left = left + 'px';
  menu.style.top = top + 'px';
  menu.addEventListener('click', e => {
    const idx = e.target.closest('button')?.dataset.i;
    if (idx != null) { items[idx].onClick(); menu.remove(); openMenu = null; }
  });
  openMenu = menu;
  setTimeout(() => document.addEventListener('click', closeMenuOnce), 0);
}
function closeMenuOnce(e) {
  if (openMenu && !openMenu.contains(e.target)) {
    openMenu.remove(); openMenu = null;
    document.removeEventListener('click', closeMenuOnce);
  }
}

// ============ Modals ============
function openModal(html) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal scroll-thin">${html}</div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  return overlay;
}

function openNewChatModal() {
  const others = state.users.filter(u => u.id !== state.currentUserId);
  const overlay = openModal(`
    <h2>Start a new chat</h2>
    <div class="field" style="position:relative">
      <span style="position:absolute;left:12px;top:34px;color:var(--muted-fg)">${icons.search}</span>
      <input class="input" id="m-search" placeholder="Search people..." style="padding-left:36px" />
    </div>
    <div id="m-list" class="scroll-thin" style="max-height:340px;overflow-y:auto">
      ${others.map(u => `
        <div class="user-row" data-uid="${u.id}">
          ${avatarHTML(u.avatar, u.name, 40, u.online)}
          <div class="info">
            <div class="name" style="font-size:14px;font-weight:500">${escapeHtml(u.name)}</div>
            <div class="uname">@${escapeHtml(u.username)}</div>
          </div>
        </div>`).join('')}
    </div>
  `);
  const search = overlay.querySelector('#m-search');
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    overlay.querySelectorAll('.user-row').forEach(r => {
      const t = r.textContent.toLowerCase();
      r.style.display = t.includes(q) ? '' : 'none';
    });
  });
  overlay.querySelectorAll('.user-row').forEach(r => {
    r.addEventListener('click', () => {
      const otherId = r.dataset.uid;
      const existing = state.chats.find(c => c.type === 'dm' && c.memberIds.includes(state.currentUserId) && c.memberIds.includes(otherId));
      if (existing) state.activeChatId = existing.id;
      else {
        const id = 'c_' + Date.now();
        state.chats.unshift({ id, type: 'dm', memberIds: [state.currentUserId, otherId], createdAt: Date.now() });
        state.activeChatId = id;
      }
      overlay.remove();
      saveState(); rerender();
    });
  });
}

function openNewGroupModal() {
  const others = state.users.filter(u => u.id !== state.currentUserId);
  const selected = new Set();
  const overlay = openModal(`
    <h2>New group</h2>
    <div class="field"><input class="input" id="g-name" placeholder="Group name" /></div>
    <div id="g-list" class="scroll-thin" style="max-height:280px;overflow-y:auto">
      ${others.map(u => `
        <div class="user-row" data-uid="${u.id}">
          <div class="checkbox" data-cb="${u.id}"></div>
          ${avatarHTML(u.avatar, u.name, 36, u.online)}
          <div class="info">
            <div class="name" style="font-size:14px;font-weight:500">${escapeHtml(u.name)}</div>
            <div class="uname">@${escapeHtml(u.username)}</div>
          </div>
        </div>`).join('')}
    </div>
    <div class="actions">
      <button class="btn ghost" id="g-cancel">Cancel</button>
      <button class="btn glow" id="g-create">Create group</button>
    </div>
  `);
  overlay.querySelectorAll('.user-row').forEach(r => {
    r.addEventListener('click', () => {
      const id = r.dataset.uid;
      const cb = r.querySelector('.checkbox');
      if (selected.has(id)) { selected.delete(id); cb.classList.remove('checked'); cb.innerHTML = ''; }
      else { selected.add(id); cb.classList.add('checked'); cb.innerHTML = icons.check; }
    });
  });
  overlay.querySelector('#g-cancel').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#g-create').addEventListener('click', () => {
    const name = overlay.querySelector('#g-name').value.trim();
    if (!name) return toast('Give your group a name', 'error');
    if (selected.size === 0) return toast('Add at least one member', 'error');
    const id = 'g_' + Date.now();
    state.chats.unshift({
      id, type: 'group', name,
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(name)}`,
      memberIds: [state.currentUserId, ...selected],
      createdAt: Date.now(),
    });
    state.activeChatId = id;
    overlay.remove();
    saveState(); rerender();
    toast('Group created', 'success');
  });
}

function openGroupInfoModal(chatId) {
  const chat = chatById(chatId); if (!chat) return;
  const renderInner = () => {
    const members = chat.memberIds.map(userById).filter(Boolean);
    const candidates = state.users.filter(u => !chat.memberIds.includes(u.id));
    return `
      <h2 style="display:flex;align-items:center;gap:12px">
        ${avatarHTML(chat.avatar, chat.name, 48)}
        <div>
          <div>${escapeHtml(chat.name)}</div>
          <div style="font-size:12px;font-weight:400;color:var(--muted-fg)">${chat.memberIds.length} members</div>
        </div>
      </h2>
      <div style="margin-top:12px">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-fg);font-weight:600;margin-bottom:6px">Members</div>
        <div class="scroll-thin" style="max-height:180px;overflow-y:auto">
          ${members.map(m => `
            <div class="user-row">
              ${avatarHTML(m.avatar, m.name, 36, m.online)}
              <div class="info">
                <div style="font-size:14px;font-weight:500">${escapeHtml(m.name)} ${m.id === state.currentUserId ? '<span class="muted" style="font-size:12px">(you)</span>' : ''}</div>
                <div class="uname">@${escapeHtml(m.username)}</div>
              </div>
              ${m.id !== state.currentUserId ? `<button class="btn icon" data-remove="${m.id}" title="Remove" style="color:var(--danger)">${icons.x}</button>` : ''}
            </div>`).join('')}
        </div>
      </div>
      <div style="margin-top:16px">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-fg);font-weight:600;margin-bottom:6px">Add member</div>
        <div class="scroll-thin" style="max-height:160px;overflow-y:auto">
          ${candidates.length === 0 ? '<p class="muted center-text" style="font-size:12px;padding:8px 0">No users to add</p>' :
            candidates.map(u => `
              <div class="user-row">
                ${avatarHTML(u.avatar, u.name, 36, u.online)}
                <div class="info">
                  <div style="font-size:14px;font-weight:500">${escapeHtml(u.name)}</div>
                  <div class="uname">@${escapeHtml(u.username)}</div>
                </div>
                <button class="btn ghost" data-add="${u.id}">Add</button>
              </div>`).join('')}
        </div>
      </div>
    `;
  };

  const overlay = openModal(renderInner());
  const wireEvents = () => {
    overlay.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
      const uid = b.dataset.remove;
      chat.memberIds = chat.memberIds.filter(x => x !== uid);
      saveState();
      overlay.querySelector('.modal').innerHTML = renderInner();
      wireEvents();
      rerender();
    }));
    overlay.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
      const uid = b.dataset.add;
      if (!chat.memberIds.includes(uid)) chat.memberIds.push(uid);
      saveState();
      overlay.querySelector('.modal').innerHTML = renderInner();
      wireEvents();
      rerender();
    }));
  };
  wireEvents();
}

// ============ Settings ============
function renderSettings() {
  if (!state.currentUserId) return navigate('login');
  const me = currentUser();
  const blocked = state.blocked.map(userById).filter(Boolean);
  const blockable = state.users.filter(u => u.id !== state.currentUserId && !state.blocked.includes(u.id));

  $('#app').innerHTML = `
    <div class="settings-page">
      <div class="settings-container">
        <div class="settings-header">
          <button class="btn icon" id="back-home">${icons.arrowLeft}</button>
          <h1>Settings</h1>
        </div>

        <section class="settings-card">
          <h2>Profile</h2>
          <div class="profile-top">
            <div class="avatar-wrap">
              ${avatarHTML(me.avatar, me.name, 72)}
              <button class="change-photo" id="change-photo">${icons.camera}</button>
              <input type="file" id="avatar-input" accept="image/*" hidden />
            </div>
            <div>
              <div style="font-weight:600">${escapeHtml(me.name)}</div>
              <div class="muted" style="font-size:13px">@${escapeHtml(me.username)}</div>
            </div>
          </div>
          <div class="fields-grid">
            <div class="field"><label>Display name</label><input class="input" id="p-name" value="${escapeHtml(me.name)}" /></div>
            <div class="field"><label>Username</label><input class="input" id="p-username" value="${escapeHtml(me.username)}" /></div>
            <div class="field full"><label>Bio</label><textarea class="textarea" id="p-bio" rows="3" placeholder="Tell people about yourself">${escapeHtml(me.bio || '')}</textarea></div>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:16px">
            <button class="btn glow" id="save-profile">Save changes</button>
          </div>
        </section>

        <section class="settings-card">
          <h2>Appearance</h2>
          ${settingRow(state.settings.theme === 'dark' ? icons.moon : icons.sun, 'Dark mode', 'Switch between light and dark themes', toggleSwitchHTML('theme', state.settings.theme === 'dark'))}
        </section>

        <section class="settings-card">
          <h2>Notifications</h2>
          ${settingRow(icons.bell, 'Push notifications', 'Get notified for new messages', toggleSwitchHTML('notifications', state.settings.notifications))}
          ${settingRow(icons.bell, 'In-app sounds', 'Play sound on new messages', toggleSwitchHTML('sounds', state.settings.sounds))}
        </section>

        <section class="settings-card">
          <h2>Privacy</h2>
          ${settingRow(icons.shield, 'Read receipts', 'Let others see when you have read their messages', toggleSwitchHTML('readReceipts', state.settings.readReceipts))}
          ${settingRow(icons.shield, 'Show last seen', 'Let others see your last active time', toggleSwitchHTML('lastSeenVisible', state.settings.lastSeenVisible))}
        </section>

        <section class="settings-card">
          <h2 style="display:flex;align-items:center;gap:8px">${icons.userX} Blocked users</h2>
          ${blocked.length === 0 ? '<p class="muted" style="font-size:13px;margin:0">No blocked users.</p>' :
            blocked.map(u => `
              <div class="user-row">
                ${avatarHTML(u.avatar, u.name, 36)}
                <div class="info"><div style="font-size:14px;font-weight:500">${escapeHtml(u.name)}</div><div class="uname">@${escapeHtml(u.username)}</div></div>
                <button class="btn ghost" data-unblock="${u.id}">Unblock</button>
              </div>`).join('')}
          <details style="margin-top:12px">
            <summary style="cursor:pointer;color:var(--primary);font-size:13px">Block someone</summary>
            <div style="margin-top:8px;max-height:180px;overflow-y:auto" class="scroll-thin">
              ${blockable.map(u => `
                <div class="user-row">
                  ${avatarHTML(u.avatar, u.name, 32)}
                  <div class="info" style="font-size:13px">${escapeHtml(u.name)}</div>
                  <button class="btn ghost" data-block="${u.id}">Block</button>
                </div>`).join('')}
            </div>
          </details>
        </section>

        <section class="settings-card">
          <h2 style="display:flex;align-items:center;gap:8px">${icons.key} Change password</h2>
          <div class="fields-grid">
            <div class="field"><label>Current password</label><input class="input" type="password" id="old-pw" /></div>
            <div class="field"><label>New password</label><input class="input" type="password" id="new-pw" /></div>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn" id="change-pw">Update password</button></div>
        </section>

        <section class="settings-card">
          <button class="btn danger" id="logout-2">${icons.logout}<span>Log out</span></button>
        </section>
      </div>
    </div>
  `;

  $('#back-home').addEventListener('click', () => navigate('app'));
  $('#change-photo').addEventListener('click', () => $('#avatar-input').click());
  $('#avatar-input').addEventListener('change', e => {
    const f = e.target.files?.[0]; if (!f) return;
    if (f.size > 2 * 1024 * 1024) return toast('Image too large (max 2MB)', 'error');
    const reader = new FileReader();
    reader.onload = () => {
      const me = currentUser(); if (me) me.avatar = reader.result;
      saveState(); renderSettings();
      toast('Photo updated', 'success');
    };
    reader.readAsDataURL(f);
  });
  $('#save-profile').addEventListener('click', () => {
    const me = currentUser(); if (!me) return;
    const name = $('#p-name').value.trim();
    const u = $('#p-username').value.trim().toLowerCase();
    const bio = $('#p-bio').value.trim();
    if (u.length < 3) return toast('Username too short', 'error');
    if (state.accounts.some(a => a.username === u && a.userId !== me.id)) return toast('Username taken', 'error');
    me.name = name || me.name; me.username = u; me.bio = bio;
    state.accounts.forEach(a => { if (a.userId === me.id) a.username = u; });
    saveState(); renderSettings();
    toast('Profile updated', 'success');
  });
  $$('.switch[data-key]').forEach(s => s.addEventListener('click', () => {
    const k = s.dataset.key;
    if (k === 'theme') {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
    } else {
      state.settings[k] = !state.settings[k];
    }
    saveState(); renderSettings();
  }));
  $$('[data-unblock]').forEach(b => b.addEventListener('click', () => {
    state.blocked = state.blocked.filter(x => x !== b.dataset.unblock);
    saveState(); renderSettings();
  }));
  $$('[data-block]').forEach(b => b.addEventListener('click', () => {
    state.blocked.push(b.dataset.block);
    saveState(); renderSettings();
  }));
  $('#change-pw').addEventListener('click', () => {
    const oldPw = $('#old-pw').value, newPw = $('#new-pw').value;
    if (!oldPw || !newPw) return toast('Fill both fields', 'error');
    if (newPw.length < 4) return toast('Password too short', 'error');
    const acc = state.accounts.find(a => a.userId === state.currentUserId);
    if (!acc) return toast('Account not found', 'error');
    if (acc.password !== oldPw) return toast('Old password incorrect', 'error');
    acc.password = newPw; saveState();
    $('#old-pw').value = ''; $('#new-pw').value = '';
    toast('Password changed', 'success');
  });
  $('#logout-2').addEventListener('click', () => {
    state.currentUserId = null; state.activeChatId = null; saveState();
    toast('Logged out', 'success'); navigate('login');
  });
}

function settingRow(icon, title, desc, control) {
  return `<div class="setting-row">
    <div class="ico-box">${icon}</div>
    <div class="text"><div class="title">${escapeHtml(title)}</div><div class="desc">${escapeHtml(desc)}</div></div>
    ${control}
  </div>`;
}
function toggleSwitchHTML(key, on) {
  return `<button class="switch ${on ? 'on' : ''}" data-key="${key}" aria-label="toggle"></button>`;
}

// ============ Boot ============
loadState();
applyTheme();
navigate(state.currentUserId ? 'app' : 'login');
