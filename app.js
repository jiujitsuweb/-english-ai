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
    
