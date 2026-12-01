/* ============================================================
   iCost — a quiet, local-first ledger.
   No frameworks, no network, no dependencies.
   ============================================================ */
'use strict';

(function () {
  /* ------------------------------------------------------------
     Icons — every glyph is drawn here, by hand, as inline SVG.
     ------------------------------------------------------------ */
  const ICON = {
    'arrow-left': '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'chevron-left': '<path d="m15 5-7 7 7 7"/>',
    'chevron-right': '<path d="m9 5 7 7-7 7"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
    'arrow-down-left': '<path d="M17 7 7 17"/><path d="M15 17H7V9"/>',
    'arrow-up': '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.7 13h9.6l.7-13M10 11v5M14 11v5"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    'check-circle': '<circle cx="12" cy="12" r="8.5"/><path d="m8 12 2.6 2.6L16 9"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
    'eye-off': '<path d="M4 4 20 20"/><path d="M9.9 6.2A10 10 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-2.7 3.4M6.3 7.5A16 16 0 0 0 2.5 12S6 18 12 18a9.8 9.8 0 0 0 3.5-.6"/><path d="M9.8 9.9a3 3 0 0 0 4.2 4.2"/>',
    expense: '<circle cx="12" cy="12" r="8.5"/><path d="m9 15 6-6M10 9h5v5"/>',
    income: '<circle cx="12" cy="12" r="8.5"/><path d="m15 9-6 6M14 15h-5v-5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    wallet: '<path d="M4 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 17V6.5A2.5 2.5 0 0 1 5.5 4H17"/><path d="M16 12h4v4h-4a2 2 0 0 1 0-4Z"/>',
    cash: '<rect x="2.5" y="6.5" width="19" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    /* 支: 一 (top bar) + 丨 (crossing it, so it reads as 十) + 又
       (short bar, then 撇/捺 crossing under it) — traced from the printed glyph. */
    alipay: '<rect x="3" y="3" width="18" height="18" rx="5"/>' +
      '<path d="M7 8h10"/>' +
      '<path d="M12 7.2v5.8"/>' +
      '<path d="M9.2 13h5.6"/>' +
      '<path d="M14.8 13.1c-2.4 1-5 2.4-7.5 4.2"/>' +
      '<path d="M10 13.5c2.5.8 5 2.1 7 4.1"/>',
    /* Two bubbles: the back one is an arc that only shows its upper-left,
       the front one is closed with a tail and two eyes. 1.7px of air between. */
    wechat: '<path d="M12.75 6.62A4.3 3.8 0 1 0 6.78 11.04l-.9 1.1"/>' +
      '<path d="M18.7 16.3A4.4 3.8 0 1 0 15.4 18.4L19.4 19.5Z"/>' +
      '<circle cx="13.1" cy="14.3" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="16.1" cy="14.3" r="1" fill="currentColor" stroke="none"/>',
    yuebao: '<circle cx="12" cy="12" r="8.5"/><path d="M8 9.5c1.6 0 2.8 1.2 2.8 2.8S9.6 15 8 15M16 9.5c-1.6 0-2.8 1.2-2.8 2.8s1.2 2.7 2.8 2.7M12 7v1M12 16v1"/>',
    coins: '<ellipse cx="9" cy="7.5" rx="5.5" ry="2.8"/><path d="M3.5 7.5v4.2c0 1.5 2.5 2.8 5.5 2.8 1 0 2-.2 2.8-.5"/><ellipse cx="15" cy="15" rx="5.5" ry="2.8"/><path d="M9.5 15v3.2c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8V15"/>',
    fork: '<path d="M7 3v7M5 3v4a2 2 0 0 0 4 0V3M7 10v11M15 3c-1.5 2-2 4-2 6.5 0 2 1 3 2 3s2-1 2-3C17 7 16.5 5 15 3ZM15 12.5V21"/>',
    bus: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18v2M16 18v2M8 14h.01M16 14h.01"/>',
    bag: '<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    home: '<path d="m4 11 8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/>',
    gamepad: '<path d="M7 8h10a4 4 0 0 1 3.8 5.2l-1 3.4a2.4 2.4 0 0 1-4.1 1L14 16h-4l-1.7 1.6a2.4 2.4 0 0 1-4.1-1l-1-3.4A4 4 0 0 1 7 8Z"/><path d="M8 11v4M6 13h4M15.5 12h.01M18 14h.01"/>',
    medical: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    gift: '<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M3 9h18M12 9v12"/><path d="M12 9C9.5 9 7 8.2 7 6a2.3 2.3 0 0 1 4-1.6L12 6l1-1.6A2.3 2.3 0 0 1 17 6c0 2.2-2.5 3-5 3Z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22.5v-17Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2.5v-17Z"/>',
    dots: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    redpacket: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/>',
    trend: '<path d="M4 17 9 12l3 3 7-8"/><path d="M14 7h5v5"/>',
    tag: '<path d="M3.5 11.5v-7a1 1 0 0 1 1-1h7L21 13l-8 8-9.5-9.5Z"/><circle cx="8" cy="8" r="1.2"/>',
    coffee: '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2M4 21h14M8 3v2M11 2v3"/>',
    plane: '<path d="m3 13 18-8-4 17-4-6-5 2 1.5-5L3 13Z"/>',
    pet: '<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="7.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M7.5 15c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 2-1.5 3.5-3.5 3.5h-2c-2 0-3.5-1.5-3.5-3.5Z"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 5h3M11 18.5h2"/>',
    cart: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.2 11h11L21 7H6"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    download: '<path d="M12 3v11M8 10l4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    upload: '<path d="M12 14V3M8 7l4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    broom: '<path d="M14 4 9 9"/><path d="m8 8-3 8 9-3 3-3-6-6-3 4Z"/><path d="M5 16c-1.5 1-2 3-1 5 2 0 4-.8 5-2M9 21l-2-2M13 20l-2-3M17 18l-3-2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3 7.7 7.5 9.5 4.5-1.8 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    database: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
    pie: '<path d="M12 3a9 9 0 1 0 9 9h-9V3Z"/><path d="M15 3.8A9 9 0 0 1 20.2 9H15V3.8Z"/>',
    bars: '<path d="M5 20V10M12 20V5M19 20v-7"/>',
    chart: '<path d="M4 19h16"/><path d="m5 15 4-4 3 2 6-7"/><path d="M15 6h4v4"/>',
    alert: '<path d="M12 4 3.2 20h17.6L12 4Z"/><path d="M12 9v5M12 17h.01"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    cloud: '<path d="M7.2 17.4h9.3a3.3 3.3 0 0 0 .4-6.6 5 5 0 0 0-9.6-1.1 3.6 3.6 0 0 0-.1 7.7Z"/><path d="m9.7 13.2 1.7 1.7 3.2-3.2"/>',
    dumbbell: '<path d="M3.6 10.5v3M6.6 8v8M17.4 8v8M20.4 10.5v3M6.6 12h10.8"/>',
    coin: '<ellipse cx="12" cy="7.6" rx="6.2" ry="2.5"/><path d="M5.8 7.6v3.1c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5V7.6"/><ellipse cx="12" cy="13.6" rx="6.2" ry="2.5"/><path d="M5.8 13.6v3.1c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5v-3.1"/><path d="m12 12.5.6 1.2 1.3.2-.9 1 .2 1.3-1.2-.6-1.2.6.2-1.3-.9-1 1.3-.2.6-1.2Z"/>',
    deepseek: '<path d="M3.2 12.4c0-2.7 2.2-4.9 4.9-4.9h6.5c2 0 3.6 1.6 3.6 3.6 0 2-1.6 3.5-3.6 3.5H8.1c-2.7 0-4.9-2.2-4.9-4.9Z"/><path d="M17.5 10.2c.9-1.7 2.4-2.8 4.1-3.1-.3 1.9-1.3 3.6-2.9 4.7"/><circle cx="7.4" cy="11.2" r=".7" fill="currentColor" stroke="none"/>',
    refresh: '<path d="M20 8a8 8 0 1 0 .5 7"/><path d="M20 3v5h-5"/>'
  };

  function iconMarkup(name, cls, strokeWidth) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="' + strokeWidth + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON[name] || ICON.dots) + '</svg>';
  }

  function icon(name, cls) {
    return iconMarkup(name, cls, '1.5');
  }

  /* Category glyphs share one 1.6px line set, including the picker. */
  function renderIcon(name, cls) {
    return iconMarkup(name, cls, '1.6');
  }

  const ACCOUNT_TYPES = {
    cash: { label: '现金', color: '#F6B21B', icon: 'wallet' },
    bank: { label: '储蓄卡', color: '#5B6BD6', icon: 'card' },
    alipay: { label: '支付宝', color: '#1677FF', icon: 'alipay' },
    wechat: { label: '微信', color: '#22B35E', icon: 'wechat' },
    yuebao: { label: '余额宝', color: '#E8663C', icon: 'yuebao' },
    other: { label: '其他', color: '#8C8A82', icon: 'coins' }
  };
  const ACCOUNT_TYPE_KEYS = Object.keys(ACCOUNT_TYPES);

  const CATEGORY_ICONS = ['fork', 'bus', 'bag', 'home', 'gamepad', 'medical', 'gift', 'book', 'coffee', 'cart', 'plane', 'pet', 'phone', 'briefcase', 'clock', 'redpacket', 'trend', 'tag', 'coins', 'dots', 'deepseek', 'coin', 'cloud', 'dumbbell'];
  const CATEGORY_COLORS = ['#E24A34', '#2E7CF6', '#F6B21B', '#2FA375', '#A07850', '#E07A8B', '#4C9A8F', '#8C8A82'];

  /* ------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------ */
  const pad2 = (n) => String(n).padStart(2, '0');

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    const random = (window.crypto && window.crypto.randomUUID)
      ? window.crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    return (prefix || 'id') + '-' + random;
  }

  function dateKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }

  function parseDateKey(key) {
    const parts = String(key || '').split('-').map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
      return new Date();
    }
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  }

  function todayKey() { return dateKey(new Date()); }

  function monthStart(date) {
    const d = date ? new Date(date.getTime()) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1, 12);
  }

  function addDays(date, amount) {
    const d = new Date(date.getTime());
    d.setDate(d.getDate() + amount);
    return d;
  }

  function addMonths(date, amount) {
    return new Date(date.getFullYear(), date.getMonth() + amount, 1, 12);
  }

  function monthKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1);
  }

  function monthTitle(date) {
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月';
  }

  function daysInMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  }

  function relativeDay(key) {
    const target = parseDateKey(key);
    const today = parseDateKey(todayKey());
    const diff = Math.round((today - target) / 86400000);
    if (diff === 0) return '今天';
    if (diff === 1) return '昨天';
    if (diff === -1) return '明天';
    if (target.getFullYear() !== today.getFullYear()) {
      return target.getFullYear() + '年' + (target.getMonth() + 1) + '月' + target.getDate() + '日';
    }
    return (target.getMonth() + 1) + '月' + target.getDate() + '日';
  }

  function shortDate(key) {
    const d = parseDateKey(key);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function longDate(key) {
    const d = parseDateKey(key);
    const week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 · 周' + week;
  }

  function monthDayWithWeek(key) {
    const d = parseDateKey(key);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 周' + ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  }

  function startOfWeekMonday(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    const offset = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - offset);
    return d;
  }

  function daysBetweenKeys(a, b) {
    return Math.round((parseDateKey(b) - parseDateKey(a)) / 86400000);
  }

  function money(cents, opts) {
    const options = opts || {};
    const value = Math.round(Number(cents) || 0);
    const negative = value < 0;
    const absolute = Math.abs(value);
    const yuan = Math.floor(absolute / 100);
    const fen = pad2(absolute % 100);
    const grouped = yuan.toLocaleString('en-US');
    const prefix = negative ? '-' : (options.plus && value > 0 ? '+' : '');
    const symbol = options.symbol === false ? '' : '¥';
    return prefix + symbol + grouped + '.' + fen;
  }

  function moneySign(type, cents) {
    return (type === 'expense' ? '−' : '+') + money(Math.abs(cents));
  }

  /* Hero figures: the ¥ sits smaller than the digits, on the same baseline. */
  function moneyHero(cents) {
    const value = Math.round(Number(cents) || 0);
    const digits = money(Math.abs(value)).replace('¥', '');
    const sign = value < 0 ? '−' : '';
    return sign + '<span class="money-cur">¥</span>' + digits;
  }

  function moneyCompact(cents) {
    const value = Math.round(Number(cents) || 0) / 100;
    if (Math.abs(value) >= 100000000) return '¥' + (value / 100000000).toFixed(1) + '亿';
    if (Math.abs(value) >= 10000) return '¥' + (value / 10000).toFixed(1) + '万';
    return '¥' + value.toLocaleString('zh-CN', { maximumFractionDigits: 0 });
  }

  function centsToInput(cents) {
    return (Math.round(Number(cents) || 0) / 100).toFixed(2);
  }

  function parseAmountToCents(input) {
    let clean = String(input == null ? '' : input).replace(/[^\d.]/g, '');
    if (!clean) return 0;
    const pieces = clean.split('.');
    const whole = pieces[0] ? pieces[0].slice(0, 8) : '0';
    const fraction = (pieces[1] || '').slice(0, 2);
    return (Number(whole) || 0) * 100 + (Number((fraction + '00').slice(0, 2)) || 0);
  }

  function percentLabel(value) {
    if (!Number.isFinite(value)) return '0%';
    const rounded = Math.round(value * 10) / 10;
    return (Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)) + '%';
  }

  function tint(hex, alpha) {
    const value = String(hex || '#8C8A82').replace('#', '');
    const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  /* Category marks are the only place colour stays saturated. */
  function categoryIconStyle(category, sizeClass) {
    const color = category ? category.color : '#8A94A3';
    return '<span class="cat-icon ' + (sizeClass || '') + '" style="color:' + color + ';background:' + tint(color, .12) +
      '">' + renderIcon(category ? category.icon : 'dots') + '</span>';
  }

  function accountIconHTML(account, sizeClass) {
    const meta = ACCOUNT_TYPES[(account && account.type) || 'other'] || ACCOUNT_TYPES.other;
    return '<span class="account-icon ' + (sizeClass || '') + '">' + renderIcon(meta.icon) + '</span>';
  }

  function topbarLeft(action, iconName, label) {
    return '<button class="icon-btn" type="button" data-action="' + action + '" aria-label="' + esc(label) + '">' +
      icon(iconName) + '</button>';
  }

  function topbarRight(buttons) {
    return '<div class="topbar-group">' + buttons + '</div>';
  }

  /* Empty states: one thin line drawing in 8% ink. No colour, no fill. */
  function emptyArt(viewBox, shapes) {
    return '<svg class="empty-art" viewBox="' + viewBox + '" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes + '</svg>';
  }

  function sectionEmptySVG(kind) {
    if (kind === 'calendar') {
      return emptyArt('0 0 108 84',
        '<rect x="18" y="20" width="66" height="50" rx="6"/>' +
        '<path d="M18 34h66M34 14v10M68 14v10"/>' +
        '<path d="M28 44h6M46 44h6M64 44h6M28 56h6M46 56h6"/>');
    }
    if (kind === 'debts') {
      return emptyArt('0 0 150 96',
        '<path d="M32 38h60"/><path d="m82 28 10 10-10 10"/>' +
        '<path d="M118 62H58"/><path d="m68 52-10 10 10 10"/>');
    }
    if (kind === 'chart') {
      return emptyArt('0 0 28 28',
        '<path d="M4 24V5M4 24h20"/><path d="M9 19v-5M15 19V9M21 19v-7"/>');
    }
    return emptyArt('0 0 176 116',
      '<rect x="50" y="14" width="72" height="88" rx="6"/>' +
      '<path d="M64 34h44M64 46h44M64 58h36M64 70h44M64 82h24"/>' +
      '<circle cx="128" cy="92" r="14"/><path d="M128 86v12M122 92h12"/>');
  }

  /* ------------------------------------------------------------
     Store — the only layer allowed to touch localStorage.
     ------------------------------------------------------------ */
  const STORAGE_KEY = 'icost.v1';

  class StoreError extends Error {
    constructor(message, code, extra) {
      super(message);
      this.name = 'StoreError';
      this.code = code || 'STORE_ERROR';
      if (extra) Object.assign(this, extra);
    }
  }

  const Store = (function () {
    const VERSION = 1;

    function clone(value) {
      if (typeof structuredClone === 'function') return structuredClone(value);
      return JSON.parse(JSON.stringify(value));
    }

    function defaultData() {
      return {
        version: VERSION,
        accounts: [
          { id: 'acc-cash', name: '现金钱包', type: 'cash', initialBalance: 0 },
          { id: 'acc-bank', name: '储蓄卡', type: 'bank', initialBalance: 0 },
          { id: 'acc-alipay', name: '支付宝', type: 'alipay', initialBalance: 0 },
          { id: 'acc-wechat', name: '微信钱包', type: 'wechat', initialBalance: 0 }
        ],
        categories: [
          { id: 'cat-expense-food', type: 'expense', name: '餐饮', icon: 'fork', color: '#E24A34', order: 0 },
          { id: 'cat-expense-transport', type: 'expense', name: '交通', icon: 'bus', color: '#2E7CF6', order: 1 },
          { id: 'cat-expense-shopping', type: 'expense', name: '购物', icon: 'bag', color: '#F6B21B', order: 2 },
          { id: 'cat-expense-housing', type: 'expense', name: '居住', icon: 'home', color: '#4F6BD8', order: 3 },
          { id: 'cat-expense-entertainment', type: 'expense', name: '娱乐', icon: 'gamepad', color: '#2FA375', order: 4 },
          { id: 'cat-expense-medical', type: 'expense', name: '医疗', icon: 'medical', color: '#E07A8B', order: 5 },
          { id: 'cat-expense-social', type: 'expense', name: '人情', icon: 'gift', color: '#C98A3C', order: 6 },
          { id: 'cat-expense-study', type: 'expense', name: '学习', icon: 'book', color: '#4C9A8F', order: 7 },
          { id: 'cat-expense-other', type: 'expense', name: '其他', icon: 'dots', color: '#8C8A82', order: 8 },
          { id: 'cat-income-salary', type: 'income', name: '工资', icon: 'briefcase', color: '#2FA375', order: 0 },
          { id: 'cat-income-parttime', type: 'income', name: '兼职', icon: 'clock', color: '#2E7CF6', order: 1 },
          { id: 'cat-income-redpacket', type: 'income', name: '红包', icon: 'redpacket', color: '#E24A34', order: 2 },
          { id: 'cat-income-invest', type: 'income', name: '理财', icon: 'trend', color: '#F6B21B', order: 3 },
          { id: 'cat-income-other', type: 'income', name: '其他', icon: 'dots', color: '#8C8A82', order: 4 }
        ],
        transactions: [],
        debts: [],
        budget: { monthly: 0 },
        settings: { lastBackupAt: null, theme: 'light' }
      };
    }

    function asInt(value) {
      const n = Math.round(Number(value));
      return Number.isFinite(n) ? n : 0;
    }

    function normalizeDate(value) {
      if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
      return todayKey();
    }

    function normalizeData(input) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new StoreError('备份文件格式不正确', 'BAD_BACKUP');
      }
      const source = input.data && typeof input.data === 'object' ? input.data : input;
      const fallback = defaultData();

      let accounts = Array.isArray(source.accounts) ? source.accounts : fallback.accounts;
      accounts = accounts
        .filter((a) => a && typeof a === 'object')
        .map((a, index) => ({
          id: String(a.id || ('acc-import-' + index)),
          name: String(a.name || '未命名账户').slice(0, 24),
          type: ACCOUNT_TYPES[a.type] ? a.type : 'other',
          initialBalance: asInt(a.initialBalance)
        }));
      if (!accounts.length) accounts = fallback.accounts;

      let categories = Array.isArray(source.categories) ? source.categories : fallback.categories;
      categories = categories
        .filter((c) => c && typeof c === 'object')
        .map((c, index) => ({
          id: String(c.id || ('cat-import-' + index)),
          type: c.type === 'income' ? 'income' : 'expense',
          name: String(c.name || '未命名分类').slice(0, 16),
          icon: CATEGORY_ICONS.indexOf(c.icon) >= 0 ? c.icon : 'tag',
          color: /^#[0-9a-fA-F]{6}$/.test(String(c.color || '')) ? c.color : '#8C8A82',
          // Older backups have no order: keep their array position.
          order: Number.isFinite(Number(c.order)) ? Math.round(Number(c.order)) : index
        }));
      ['expense', 'income'].forEach((type) => {
        if (!categories.some((c) => c.type === type)) {
          const other = fallback.categories.find((c) => c.type === type && c.id.endsWith('other'));
          categories.push({ ...other, id: 'cat-' + type + '-other-import' });
        }
        if (!categories.some((c) => c.type === type && c.name === '其他')) {
          const other = fallback.categories.find((c) => c.type === type && c.id.endsWith('other'));
          categories.push({ ...other, id: 'cat-' + type + '-other-import' });
        }
      });

      // Make order dense and deterministic per type, preserving the imported sequence.
      ['expense', 'income'].forEach((type) => {
        categories
          .filter((c) => c.type === type)
          .map((c, index) => ({ c: c, index: index }))
          .sort((a, b) => a.c.order - b.c.order || a.index - b.index)
          .forEach((entry, index) => { entry.c.order = index; });
      });

      const accountIds = new Set(accounts.map((a) => a.id));
      const categoryById = new Map(categories.map((c) => [c.id, c]));

      let transactions = Array.isArray(source.transactions) ? source.transactions : [];
      transactions = transactions
        .filter((t) => t && typeof t === 'object' && (t.type === 'expense' || t.type === 'income'))
        .map((t, index) => {
          let categoryId = String(t.categoryId || '');
          const goodCategory = categoryById.get(categoryId);
          if (!goodCategory || goodCategory.type !== t.type) {
            const other = categories.find((c) => c.type === t.type && c.name === '其他') ||
              categories.find((c) => c.type === t.type);
            categoryId = other ? other.id : '';
          }
          let accountId = String(t.accountId || '');
          if (!accountIds.has(accountId)) accountId = accounts[0].id;
          return {
            id: String(t.id || ('tx-import-' + index)),
            type: t.type,
            amount: Math.abs(asInt(t.amount)),
            categoryId: categoryId,
            accountId: accountId,
            date: normalizeDate(t.date),
            note: String(t.note || '').slice(0, 120),
            createdAt: String(t.createdAt || new Date().toISOString())
          };
        })
        .filter((t) => t.amount > 0 && t.categoryId);

      let debts = Array.isArray(source.debts) ? source.debts : [];
      debts = debts
        .filter((d) => d && typeof d === 'object')
        .map((d, index) => ({
          id: String(d.id || ('debt-import-' + index)),
          direction: ['lend', 'borrow', 'reimburse'].indexOf(d.direction) >= 0 ? d.direction : 'lend',
          counterparty: String(d.counterparty || d.person || '未命名').slice(0, 40),
          amount: Math.abs(asInt(d.amount)),
          date: normalizeDate(d.date),
          note: String(d.note || '').slice(0, 120),
          settled: Boolean(d.settled),
          createdAt: String(d.createdAt || new Date().toISOString())
        }))
        .filter((d) => d.amount > 0);

      const monthly = source.budget && Number.isFinite(Number(source.budget.monthly))
        ? Math.max(0, asInt(source.budget.monthly)) : 0;
      const lastBackupAt = source.settings && typeof source.settings.lastBackupAt === 'string'
        ? source.settings.lastBackupAt : null;
      const theme = source.settings && source.settings.theme === 'dark' ? 'dark' : 'light';

      return {
        version: VERSION,
        accounts: accounts,
        categories: categories,
        transactions: transactions,
        debts: debts,
        budget: { monthly: monthly },
        settings: { lastBackupAt: lastBackupAt, theme: theme }
      };
    }

    let loadWarning = null;
    let state;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      state = raw ? normalizeData(JSON.parse(raw)) : defaultData();
    } catch (error) {
      loadWarning = '本地数据读取失败，已载入空白账本';
      state = defaultData();
    }

    const listeners = new Set();

    function get() { return state; }

    function subscribe(fn) {
      listeners.add(fn);
      return function () { listeners.delete(fn); };
    }

    function emit() {
      listeners.forEach((fn) => {
        try { fn(state); } catch (error) { console.error('[iCost] subscriber failed', error); }
      });
    }

    function commit(mutator) {
      const next = clone(state);
      mutator(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (error) {
        throw new StoreError('存储空间不足，请先导出备份并清理数据', 'QUOTA', { cause: error });
      }
      state = next;
      emit();
      return state;
    }

    function findAccount(id) { return state.accounts.find((a) => a.id === id) || null; }
    function findCategory(id) { return state.categories.find((c) => c.id === id) || null; }

    function orderedCategories(type) {
      return state.categories
        .filter((category) => category.type === type)
        .sort((a, b) => {
          const ao = Number.isFinite(Number(a.order)) ? Number(a.order) : 0;
          const bo = Number.isFinite(Number(b.order)) ? Number(b.order) : 0;
          return ao - bo;
        });
    }

    function reorderCategories(type, ids) {
      const order = Array.isArray(ids) ? ids : [];
      commit((next) => {
        const list = next.categories.filter((category) => category.type === type);
        const byId = new Map(list.map((category) => [category.id, category]));
        const seen = new Set();
        let cursor = 0;
        order.forEach((id) => {
          const category = byId.get(id);
          if (!category || seen.has(id)) return;
          category.order = cursor;
          cursor += 1;
          seen.add(id);
        });
        list.forEach((category) => {
          if (seen.has(category.id)) return;
          category.order = cursor;
          cursor += 1;
        });
      });
    }


    function accountBalances() {
      const map = new Map();
      state.accounts.forEach((account) => map.set(account.id, asInt(account.initialBalance)));
      state.transactions.forEach((tx) => {
        if (!map.has(tx.accountId)) return;
        const delta = tx.type === 'income' ? tx.amount : -tx.amount;
        map.set(tx.accountId, map.get(tx.accountId) + delta);
      });
      return map;
    }

    function summarize(list) {
      let expense = 0;
      let income = 0;
      (list || []).forEach((tx) => {
        if (tx.type === 'expense') expense += tx.amount;
        else income += tx.amount;
      });
      return { expense: expense, income: income, balance: income - expense };
    }

    function assetsStats() {
      let accountTotal = 0;
      accountBalances().forEach((value) => { accountTotal += value; });
      let lend = 0;
      let borrow = 0;
      let reimburse = 0;
      state.debts.forEach((debt) => {
        if (debt.settled) return;
        if (debt.direction === 'lend') lend += debt.amount;
        if (debt.direction === 'borrow') borrow += debt.amount;
        if (debt.direction === 'reimburse') reimburse += debt.amount;
      });
      return {
        accountTotal: accountTotal,
        lend: lend,
        borrow: borrow,
        reimburse: reimburse,
        totalAssets: accountTotal + lend,
        totalLiabilities: borrow,
        netWorth: accountTotal + lend - borrow
      };
    }

    function addTransaction(payload) {
      const amount = Math.abs(asInt(payload.amount));
      if (!amount) throw new StoreError('请输入有效金额', 'BAD_AMOUNT');
      if (payload.type !== 'expense' && payload.type !== 'income') throw new StoreError('类型不正确', 'BAD_TYPE');
      const category = findCategory(payload.categoryId);
      if (!category || category.type !== payload.type) throw new StoreError('请选择分类', 'BAD_CATEGORY');
      if (!findAccount(payload.accountId)) throw new StoreError('请选择账户', 'BAD_ACCOUNT');
      const tx = {
        id: uid('tx'),
        type: payload.type,
        amount: amount,
        categoryId: category.id,
        accountId: payload.accountId,
        date: normalizeDate(payload.date),
        note: String(payload.note || '').slice(0, 120),
        createdAt: new Date().toISOString()
      };
      commit((next) => { next.transactions.push(tx); });
      return tx;
    }

    function updateTransaction(id, payload) {
      const amount = Math.abs(asInt(payload.amount));
      if (!amount) throw new StoreError('请输入有效金额', 'BAD_AMOUNT');
      const current = state.transactions.find((tx) => tx.id === id);
      if (!current) throw new StoreError('记录不存在', 'NOT_FOUND');
      const category = findCategory(payload.categoryId);
      if (!category || category.type !== payload.type) throw new StoreError('请选择分类', 'BAD_CATEGORY');
      if (!findAccount(payload.accountId)) throw new StoreError('请选择账户', 'BAD_ACCOUNT');
      commit((next) => {
        const tx = next.transactions.find((t) => t.id === id);
        tx.type = payload.type;
        tx.amount = amount;
        tx.categoryId = category.id;
        tx.accountId = payload.accountId;
        tx.date = normalizeDate(payload.date);
        tx.note = String(payload.note || '').slice(0, 120);
      });
      return state.transactions.find((tx) => tx.id === id);
    }

    function deleteTransaction(id) {
      if (!state.transactions.some((tx) => tx.id === id)) return;
      commit((next) => {
        next.transactions = next.transactions.filter((tx) => tx.id !== id);
      });
    }

    function restoreTransaction(tx) {
      if (!tx || !tx.id) throw new StoreError('记录不存在', 'NOT_FOUND');
      if (state.transactions.some((item) => item.id === tx.id)) return;
      commit((next) => {
        next.transactions.push({ ...tx });
      });
    }

    function addAccount(payload) {
      const name = String(payload.name || '').trim().slice(0, 24);
      if (!name) throw new StoreError('请输入账户名称', 'BAD_NAME');
      const type = ACCOUNT_TYPES[payload.type] ? payload.type : 'other';
      const account = {
        id: uid('acc'),
        name: name,
        type: type,
        initialBalance: asInt(payload.initialBalance)
      };
      commit((next) => { next.accounts.push(account); });
      return account;
    }

    function updateAccount(id, payload) {
      const current = findAccount(id);
      if (!current) throw new StoreError('账户不存在', 'NOT_FOUND');
      const name = String(payload.name || '').trim().slice(0, 24);
      if (!name) throw new StoreError('请输入账户名称', 'BAD_NAME');
      commit((next) => {
        const account = next.accounts.find((a) => a.id === id);
        account.name = name;
        account.type = ACCOUNT_TYPES[payload.type] ? payload.type : account.type;
        if (payload.initialBalance !== undefined) account.initialBalance = asInt(payload.initialBalance);
      });
      return findAccount(id);
    }

    function deleteAccount(id) {
      const count = state.transactions.filter((tx) => tx.accountId === id).length;
      if (count > 0) {
        throw new StoreError('该账户下有 ' + count + ' 笔记录，暂时不能删除', 'ACCOUNT_IN_USE', { count: count });
      }
      if (state.accounts.length <= 1) {
        throw new StoreError('至少保留一个账户', 'LAST_ACCOUNT');
      }
      commit((next) => { next.accounts = next.accounts.filter((a) => a.id !== id); });
    }

    function addCategory(payload) {
      const type = payload.type === 'income' ? 'income' : 'expense';
      const name = String(payload.name || '').trim().slice(0, 12);
      if (!name) throw new StoreError('请输入分类名称', 'BAD_NAME');
      if (state.categories.some((c) => c.type === type && c.name === name)) {
        throw new StoreError('已存在同名分类', 'DUPLICATE');
      }
      const maxOrder = state.categories
        .filter((c) => c.type === type)
        .reduce((max, c) => Math.max(max, Number.isFinite(Number(c.order)) ? Number(c.order) : -1), -1);
      const category = {
        id: uid('cat'),
        type: type,
        name: name,
        icon: CATEGORY_ICONS.indexOf(payload.icon) >= 0 ? payload.icon : 'tag',
        color: /^#[0-9a-fA-F]{6}$/.test(payload.color || '') ? payload.color : '#8C8A82',
        order: maxOrder + 1
      };
      commit((next) => { next.categories.push(category); });
      return category;
    }

    function deleteCategory(id) {
      const category = findCategory(id);
      if (!category) throw new StoreError('分类不存在', 'NOT_FOUND');
      if (id.endsWith('other')) throw new StoreError('“其他”分类不能删除', 'PROTECTED');
      const count = state.transactions.filter((tx) => tx.categoryId === id).length;
      const other = state.categories.find((c) => c.type === category.type && c.name === '其他') ||
        state.categories.find((c) => c.type === category.type && c.id !== id);
      if (!other) throw new StoreError('至少保留一个分类', 'LAST_CATEGORY');
      commit((next) => {
        next.transactions.forEach((tx) => {
          if (tx.categoryId === id) tx.categoryId = other.id;
        });
        next.categories = next.categories.filter((c) => c.id !== id);
      });
      return { reassigned: count, other: other };
    }

    function addDebt(payload) {
      const amount = Math.abs(asInt(payload.amount));
      if (!amount) throw new StoreError('请输入有效金额', 'BAD_AMOUNT');
      const counterparty = String(payload.counterparty || '').trim().slice(0, 40);
      if (!counterparty) throw new StoreError('请输入对方名称', 'BAD_NAME');
      const direction = ['lend', 'borrow', 'reimburse'].indexOf(payload.direction) >= 0 ? payload.direction : 'lend';
      const debt = {
        id: uid('debt'),
        direction: direction,
        counterparty: counterparty,
        amount: amount,
        date: normalizeDate(payload.date),
        note: String(payload.note || '').slice(0, 120),
        settled: Boolean(payload.settled),
        createdAt: new Date().toISOString()
      };
      commit((next) => { next.debts.push(debt); });
      return debt;
    }

    function updateDebt(id, patch) {
      if (!state.debts.some((d) => d.id === id)) throw new StoreError('记录不存在', 'NOT_FOUND');
      commit((next) => {
        const debt = next.debts.find((d) => d.id === id);
        if (patch.counterparty !== undefined) debt.counterparty = String(patch.counterparty).trim().slice(0, 40) || debt.counterparty;
        if (patch.amount !== undefined) debt.amount = Math.abs(asInt(patch.amount)) || debt.amount;
        if (patch.date !== undefined) debt.date = normalizeDate(patch.date);
        if (patch.note !== undefined) debt.note = String(patch.note).slice(0, 120);
        if (patch.settled !== undefined) debt.settled = Boolean(patch.settled);
      });
    }

    function toggleDebt(id) {
      const debt = state.debts.find((d) => d.id === id);
      if (!debt) return;
      updateDebt(id, { settled: !debt.settled });
    }

    function deleteDebt(id) {
      commit((next) => { next.debts = next.debts.filter((d) => d.id !== id); });
    }

    function setBudget(monthly) {
      const value = Math.max(0, asInt(monthly));
      commit((next) => { next.budget.monthly = value; });
    }

    function setSettings(patch) {
      commit((next) => { Object.assign(next.settings, patch || {}); });
    }

    function exportJSON() {
      const exportedAt = new Date().toISOString();
      commit((next) => { next.settings.lastBackupAt = exportedAt; });
      return JSON.stringify({
        app: 'iCost',
        version: VERSION,
        exportedAt: exportedAt,
        data: state
      }, null, 2);
    }

    function previewImport(text) {
      let raw;
      try {
        raw = typeof text === 'string' ? JSON.parse(text) : text;
      } catch (error) {
        throw new StoreError('无法解析备份文件，请确认是 iCost 导出的 JSON', 'BAD_JSON');
      }
      if (!raw || typeof raw !== 'object') throw new StoreError('备份文件格式不正确', 'BAD_BACKUP');
      const data = normalizeData(raw);
      return {
        data: data,
        meta: {
          exportedAt: raw.exportedAt || null,
          app: raw.app || 'iCost',
          transactions: data.transactions.length,
          accounts: data.accounts.length,
          categories: data.categories.length,
          debts: data.debts.length
        }
      };
    }

    function importJSON(text) {
      const preview = previewImport(text);
      commit((next) => {
        next.version = VERSION;
        next.accounts = preview.data.accounts;
        next.categories = preview.data.categories;
        next.transactions = preview.data.transactions;
        next.debts = preview.data.debts;
        next.budget = preview.data.budget;
        next.settings = preview.data.settings;
      });
      return preview.meta;
    }

    function clearAll() {
      const fresh = defaultData();
      commit((next) => {
        next.version = VERSION;
        next.accounts = fresh.accounts;
        next.categories = fresh.categories;
        next.transactions = [];
        next.debts = [];
        next.budget = { monthly: 0 };
        next.settings = { lastBackupAt: null, theme: 'light' };
      });
    }

    return {
      VERSION: VERSION,
      get: get,
      subscribe: subscribe,
      getLoadWarning: function () { return loadWarning; },
      accountBalances: accountBalances,
      summarize: summarize,
      assetsStats: assetsStats,
      findAccount: findAccount,
      findCategory: findCategory,
      orderedCategories: orderedCategories,
      reorderCategories: reorderCategories,
      addTransaction: addTransaction,
      updateTransaction: updateTransaction,
      deleteTransaction: deleteTransaction,
      restoreTransaction: restoreTransaction,
      addAccount: addAccount,
      updateAccount: updateAccount,
      deleteAccount: deleteAccount,
      addCategory: addCategory,
      deleteCategory: deleteCategory,
      addDebt: addDebt,
      updateDebt: updateDebt,
      toggleDebt: toggleDebt,
      deleteDebt: deleteDebt,
      setBudget: setBudget,
      setSettings: setSettings,
      exportJSON: exportJSON,
      previewImport: previewImport,
      importJSON: importJSON,
      clearAll: clearAll
    };
  })();

  window.Store = Store;

  /* ------------------------------------------------------------
     Theme — manual, applied before render from settings.theme.
     ------------------------------------------------------------ */
  function applyTheme() {
    const theme = Store.get().settings.theme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    if (root.getAttribute('data-theme') !== theme) root.setAttribute('data-theme', theme);
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E1116' : '#F4F6F8');
  }

  applyTheme();

  function applyDisplayMode() {
    try {
      const standalone = window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
      if (standalone) document.documentElement.setAttribute('data-standalone', '');
    } catch (error) { /* best-effort */ }
  }

  applyDisplayMode();

  /* ------------------------------------------------------------
     App state, overlays, small interaction primitives
     ------------------------------------------------------------ */
  const appState = {
    ledgerMonth: monthStart(new Date()),
    statsPeriod: 'month',
    statsAnchor: new Date(),
    calendarMonth: monthStart(new Date()),
    calendarSelected: todayKey(),
    hideNetWorth: false,
    debtsSeg: 'lend',
    highlightId: null,
    lastImportInput: null,
    currentRoute: 'ledger'
  };

  const overlayRoot = document.getElementById('overlay-root');
  const toastEl = document.getElementById('toast');
  const viewEl = document.getElementById('view');
  const tabbarEl = document.getElementById('tabbar');
  const fabEl = document.getElementById('fab');
  let toastTimer = null;

  if (window.ResizeObserver) {
    new ResizeObserver(() => updateTabHighlight(false)).observe(tabbarEl);
  }

  /* Each route lives in its own absolutely stacked scroll container. */
  const pageSlots = new Map();
  const pageScrollTops = new Map();
  let activeRouteName = null;
  let tabHighlightRaf = 0;

  function activePageSlot() {
    return viewEl.querySelector('.page-slot.is-active');
  }

  function scrollActivePage(top, smooth) {
    const slot = activePageSlot();
    if (!slot) return;
    if (smooth) slot.scrollTo({ top: top, behavior: 'smooth' });
    else slot.scrollTop = top;
  }

  function getPageSlot(routeName) {
    let slot = pageSlots.get(routeName);
    if (slot) return slot;
    slot = document.createElement('div');
    slot.className = 'page page-slot';
    slot.dataset.page = routeName;
    slot.setAttribute('role', 'region');
    slot.setAttribute('aria-hidden', 'true');
    slot.addEventListener('scroll', () => {
      if (slot.classList.contains('is-active')) pageScrollTops.set(routeName, slot.scrollTop);
    }, { passive: true });
    viewEl.appendChild(slot);
    pageSlots.set(routeName, slot);
    return slot;
  }

  function toast(message) {
    if (!message) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Floating labels: focused or filled → the label lifts out of the input. */
  function syncFieldState(field) {
    if (!field) return;
    const input = field.querySelector('input, textarea');
    if (!input) return;
    const filled = String(input.value == null ? '' : input.value).length > 0;
    field.classList.toggle('is-float', filled || document.activeElement === input);
  }

  function syncFloatFields(root) {
    const scope = root || document;
    scope.querySelectorAll('.field').forEach(syncFieldState);
  }

  document.addEventListener('focusin', (event) => {
    const field = event.target.closest && event.target.closest('.field');
    if (field) syncFieldState(field);
  });

  document.addEventListener('focusout', (event) => {
    const field = event.target.closest && event.target.closest('.field');
    if (field) window.setTimeout(() => syncFieldState(field), 0);
  });

  document.addEventListener('input', (event) => {
    const field = event.target.closest && event.target.closest('.field');
    if (field) syncFieldState(field);
  });

  function syncViewport() {
    const vv = window.visualViewport;
    const height = vv ? vv.height : window.innerHeight;
    const offset = vv ? vv.offsetTop : 0;
    document.documentElement.style.setProperty('--vvh', Math.round(height) + 'px');
    document.documentElement.style.setProperty('--vv-offset', Math.round(offset) + 'px');
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewport);
    window.visualViewport.addEventListener('scroll', syncViewport);
  }
  syncViewport();

  const openLayers = [];
  let dialogCount = 0;

  function updateBodyLock() {
    document.body.classList.toggle('sheet-open', openLayers.length > 0 || dialogCount > 0);
  }

  function sheetMarkup(options) {
    sheetMarkup.counter = (sheetMarkup.counter || 0) + 1;
    const id = 'sheet-title-' + sheetMarkup.counter;
    const title = options.title || '';
    const subtitle = options.subtitle || '';
    const closeButton = options.hideClose ? '' : '<button class="sheet-close" type="button" data-sheet-close aria-label="关闭">' + icon('close') + '</button>';
    return {
      id: id,
      html: '<div class="sheet-scrim" data-sheet-scrim></div>' +
        '<section class="sheet-panel ' + (options.className || '') + '" role="dialog" aria-modal="true" aria-labelledby="' + id + '" tabindex="-1">' +
        '<div class="sheet-grab" aria-hidden="true"></div>' +
        '<header class="sheet-head">' +
        '<div class="sheet-head-copy"><h2 class="sheet-title" id="' + id + '">' + esc(title) + '</h2>' +
        (subtitle ? '<p class="sheet-subtitle">' + esc(subtitle) + '</p>' : '') + '</div>' +
        '<div class="sheet-head-actions">' + (options.headExtra || '') + closeButton + '</div>' +
        '</header>' +
        '<div class="sheet-body ' + (options.bodyClass || '') + '">' + (options.body || '') + '</div>' +
        (options.footer ? '<div class="sheet-actions">' + options.footer + '</div>' : '') +
        '</section>'
    };
  }

  function openSheet(options) {
    const opts = options || {};
    const layer = document.createElement('div');
    layer.className = 'sheet-layer';
    layer.style.zIndex = String(110 + openLayers.length * 2);
    const built = sheetMarkup(opts);
    layer.innerHTML = built.html;
    overlayRoot.appendChild(layer);
    openLayers.push(layer);
    updateBodyLock();
    const panel = layer.querySelector('.sheet-panel');
    syncFloatFields(panel);
    initSegments(panel, false);
    let closed = false;

    function close() {
      if (closed) return;
      closed = true;
      layer.classList.add('is-closing');
      window.setTimeout(() => {
        const index = openLayers.indexOf(layer);
        if (index >= 0) openLayers.splice(index, 1);
        layer.remove();
        updateBodyLock();
      }, 235);
      document.removeEventListener('keydown', onKey);
    }

    function onKey(event) {
      if (event.key === 'Escape') {
        const topLayer = openLayers[openLayers.length - 1];
        if (topLayer === layer) close();
      }
    }

    layer.querySelectorAll('[data-sheet-close]').forEach((button) => button.addEventListener('click', close));
    const scrim = layer.querySelector('[data-sheet-scrim]');
    if (scrim && opts.dismissible !== false) scrim.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    window.requestAnimationFrame(() => {
      if (!panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
    });
    if (opts.onMount) opts.onMount(layer, close, panel);
    return { layer: layer, panel: panel, close: close };
  }

  function closeAllSheets() {
    openLayers.slice().reverse().forEach((layer) => {
      const closeBtn = layer.querySelector('[data-sheet-close]');
      if (closeBtn) closeBtn.click();
    });
  }

  function openDialog(options) {
    const opts = options || {};
    return new Promise((resolve) => {
      dialogCount += 1;
      updateBodyLock();
      const layer = document.createElement('div');
      layer.className = 'dialog-layer';
      layer.style.zIndex = String(310 + dialogCount * 2);
      const keyword = opts.keyword || '';
      layer.innerHTML = '<div class="dialog" role="dialog" aria-modal="true" tabindex="-1">' +
        '<h2 class="dialog-title">' + esc(opts.title || '提示') + '</h2>' +
        '<p class="dialog-message">' + esc(opts.message || '') + '</p>' +
        (keyword ? '<div class="dialog-keyword"><input type="text" autocomplete="off" placeholder="输入「' + esc(keyword) + '」" aria-label="确认输入"><div class="dialog-keyword-hint">' + esc(opts.hint || '输入完全一致才能继续') + '</div></div>' : '') +
        '<div class="dialog-actions">' +
        (opts.notice ? '<button type="button" class="primary" data-ok>知道了</button>' :
          '<button type="button" data-cancel>' + esc(opts.cancelText || '取消') + '</button>' +
          '<button type="button" class="' + (opts.danger ? 'danger' : 'primary') + '" data-ok' + (keyword ? ' disabled' : '') + '>' + esc(opts.confirmText || '确定') + '</button>') +
        '</div></div>';
      overlayRoot.appendChild(layer);
      const dialog = layer.querySelector('.dialog');
      const input = layer.querySelector('.dialog-keyword input');
      const okButton = layer.querySelector('[data-ok]');
      let settled = false;

      function finish(value) {
        if (settled) return;
        settled = true;
        layer.remove();
        dialogCount = Math.max(0, dialogCount - 1);
        updateBodyLock();
        document.removeEventListener('keydown', onKey);
        resolve(value);
      }

      function onKey(event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          finish(false);
        }
        if (event.key === 'Enter' && keyword) {
          if (input && input.value.trim() === keyword) finish(true);
        }
      }

      if (input) {
        input.addEventListener('input', () => {
          if (okButton) okButton.disabled = input.value.trim() !== keyword;
        });
        window.setTimeout(() => input.focus(), 50);
      } else {
        window.setTimeout(() => dialog.focus({ preventScroll: true }), 30);
      }
      if (okButton) okButton.addEventListener('click', () => {
        if (keyword && (!input || input.value.trim() !== keyword)) return;
        finish(true);
      });
      const cancel = layer.querySelector('[data-cancel]');
      if (cancel) cancel.addEventListener('click', () => finish(false));
      layer.addEventListener('click', (event) => {
        if (event.target === layer) finish(false);
      });
      document.addEventListener('keydown', onKey);
    });
  }

  function confirmAction(options) { return openDialog(options); }

  function noticeDialog(title, message) {
    return openDialog({ title: title, message: message, notice: true });
  }

  function nav(hash) {
    if (location.hash === hash) {
      scrollActivePage(0, true);
      render();
      return;
    }
    location.hash = hash;
  }

  function currentQuery() {
    const raw = location.hash.split('?')[1] || '';
    const params = new URLSearchParams(raw);
    return params;
  }

  /* ------------------------------------------------------------
     Segmented control — one shared sliding thumb.
     Positions are measured in rAF, never inside a page transition.
     ------------------------------------------------------------ */
  const segmentPositions = new Map();

  function segmentedThumbHTML() {
    return '<span class="seg-thumb" aria-hidden="true"></span>';
  }

  function mountSegment(seg, animateFromPrev) {
    if (!seg) return;
    const key = seg.dataset.seg;
    const thumb = seg.querySelector('.seg-thumb');
    const active = seg.querySelector('button.is-active');
    if (!key || !thumb || !active) return;

    const segRect = seg.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (!segRect.width || !activeRect.width) return;

    const maxWidth = Math.max(0, seg.clientWidth);
    const width = Math.min(Math.round(activeRect.width), maxWidth);
    const x = Math.max(0, Math.min(Math.round(activeRect.left - segRect.left), maxWidth - width));
    const prev = segmentPositions.get(key);
    segmentPositions.set(key, { x: x, width: width });

    if (!animateFromPrev || !prev) {
      thumb.style.transition = 'none';
      thumb.style.width = width + 'px';
      thumb.style.transform = 'translateX(' + x + 'px)';
      window.requestAnimationFrame(() => { thumb.style.transition = ''; });
      return;
    }

    if (Math.abs(prev.x - x) < .5 && Math.abs(prev.width - width) < .5) {
      thumb.style.width = width + 'px';
      thumb.style.transform = 'translateX(' + x + 'px)';
      return;
    }

    // Start where the old thumb was, then slide to the new item next frame.
    thumb.style.transition = 'none';
    thumb.style.width = prev.width + 'px';
    thumb.style.transform = 'translateX(' + prev.x + 'px)';
    window.requestAnimationFrame(() => {
      thumb.style.transition = '';
      thumb.style.width = width + 'px';
      thumb.style.transform = 'translateX(' + x + 'px)';
    });
  }

  function initSegments(root, animateFromPrev) {
    const scope = root || document;
    window.requestAnimationFrame(() => {
      scope.querySelectorAll('.segmented[data-seg]').forEach((seg) => {
        mountSegment(seg, Boolean(animateFromPrev));
      });
    });
  }

  /* Re-measure when the viewport box changes (rotation / font swap),
     never when a page or a segmented's own children are re-rendered. */
  if (window.ResizeObserver) {
    new ResizeObserver(() => refreshSegments()).observe(viewEl);
  }

  function refreshSegments() {
    document.querySelectorAll('.segmented[data-seg]').forEach((seg) => {
      const thumb = seg.querySelector('.seg-thumb');
      if (thumb) thumb.style.transition = 'none';
    });
    window.requestAnimationFrame(() => {
      document.querySelectorAll('.segmented[data-seg]').forEach((seg) => {
        mountSegment(seg, false);
      });
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      refreshSegments();
      updateTabHighlight(false);
    }).catch(() => {});
  }

  /* ------------------------------------------------------------
     Chart drawing — measured line work, no libraries
     ------------------------------------------------------------ */
  function donutSVG(items, total) {
    const size = 160;
    const radius = 68;
    const stroke = 19;
    const circumference = 2 * Math.PI * radius;
    if (!items.length || !total) {
      return '<svg viewBox="0 0 160 160" aria-hidden="true">' +
        '<circle cx="80" cy="80" r="' + radius + '" fill="none" stroke="var(--chart-track)" stroke-width="' + stroke + '"/></svg>';
    }
    let offset = 0;
    const gap = items.length > 1 ? 3 : 0;
    const rings = items.map((item) => {
      const raw = (item.amount / total) * circumference;
      const length = Math.max(raw - gap, 0.6);
      const circle = '<circle cx="80" cy="80" r="' + radius + '" fill="none" stroke="' + item.color +
        '" stroke-width="' + stroke + '" stroke-dasharray="' + length.toFixed(2) + ' ' + (circumference - length).toFixed(2) +
        '" stroke-dashoffset="' + (-offset).toFixed(2) + '"/>';
      offset += raw;
      return circle;
    }).join('');
    return '<svg viewBox="0 0 160 160" aria-hidden="true"><g transform="rotate(-90 80 80)">' +
      '<circle cx="80" cy="80" r="' + radius + '" fill="none" stroke="var(--chart-track)" stroke-width="' + stroke + '"/>' +
      rings + '</g></svg>';
  }

  function progressRingSVG(percent, size, stroke, color) {
    const r = (size - stroke) / 2 - 2;
    const c = 2 * Math.PI * r;
    const amount = Math.max(0, Math.min(100, percent));
    const filled = c * amount / 100;
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--chart-track)" stroke-width="' + stroke + '"/>' +
      (filled > 0 ? '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color +
        '" stroke-width="' + stroke + '" stroke-dasharray="' + filled.toFixed(2) + ' ' + (c - filled).toFixed(2) +
        '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' : '') +
      '</svg>';
  }

  function trendSVG(months) {
    const width = 320;
    const height = 148;
    const baseline = 116;
    const top = 28;
    const chartHeight = baseline - top;
    const max = Math.max.apply(null, months.map((m) => m.amount).concat([0]));
    if (!max) {
      return '<div class="chart-empty trend-empty">' + sectionEmptySVG('chart') + '<span>这 6 个月还没有支出</span></div>';
    }
    const slot = (width - 16) / months.length;
    const barWidth = Math.min(24, slot * .48);
    const bars = months.map((month, index) => {
      const x = 8 + slot * index + (slot - barWidth) / 2;
      const value = month.amount;
      const barHeight = value ? Math.max(2, (value / max) * chartHeight) : 0;
      const y = baseline - barHeight;
      const current = Boolean(month.current);
      let result = '';
      if (barHeight > 0) {
        result += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barWidth.toFixed(1) +
          '" height="' + barHeight.toFixed(1) + '" fill="' + (current ? 'var(--accent)' : 'var(--chart-bar)') + '"/>';
      } else {
        result += '<rect x="' + x.toFixed(1) + '" y="' + (baseline - 2) + '" width="' + barWidth.toFixed(1) + '" height="2" fill="var(--chart-track)"/>';
      }
      if (current && value) {
        result += '<text x="' + (x + barWidth / 2).toFixed(1) + '" y="' + Math.max(14, y - 8).toFixed(1) +
          '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--sub)">' + esc(moneyCompact(value)) + '</text>';
      }
      result += '<text x="' + (x + barWidth / 2).toFixed(1) + '" y="138" text-anchor="middle" font-size="11" fill="' +
        (current ? 'var(--ink)' : 'var(--weak)') + '" font-weight="' + (current ? '600' : '400') + '">' + esc(month.label) + '</text>';
      return result;
    }).join('');
    const grid = [40, 66, 92].map((y) => '<line x1="8" y1="' + y + '" x2="' + (width - 8) + '" y2="' + y +
      '" stroke="var(--hair)" stroke-width="1" stroke-dasharray="2 6"/>').join('');
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="近六个月支出趋势">' +
      grid + bars + '<line x1="8" y1="' + baseline + '" x2="' + (width - 8) + '" y2="' + baseline + '" stroke="var(--hair)" stroke-width="1"/></svg>';
  }

  /* ------------------------------------------------------------
     Shared renderers
     ------------------------------------------------------------ */
  function compareTransactions(a, b) {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
  }

  function groupedTransactions(list) {
    const sorted = list.slice().sort(compareTransactions);
    const groups = [];
    let current = null;
    sorted.forEach((tx) => {
      if (!current || current.date !== tx.date) {
        current = { date: tx.date, items: [] };
        groups.push(current);
      }
      current.items.push(tx);
    });
    return groups;
  }

  function txnSecondLine(tx, category, account) {
    const bits = [];
    if (tx.note) bits.push(tx.note);
    if (account) bits.push(account.name);
    if (!bits.length && category) bits.push(category.name);
    return bits.join(' · ');
  }

  function txnMainHTML(tx, options) {
    const opts = options || {};
    const category = Store.findCategory(tx.categoryId);
    const account = Store.findAccount(tx.accountId);
    const catIcon = categoryIconStyle(category);
    const amountClass = tx.type === 'income' ? 'income' : '';
    const isNew = appState.highlightId === tx.id ? ' is-new' : '';
    return '<div class="txn-main' + isNew + '" data-txn-id="' + esc(tx.id) + '" role="button" tabindex="0" aria-label="' +
      esc((category ? category.name : '记录') + ' ' + moneySign(tx.type, tx.amount)) + '">' +
      catIcon +
      '<div class="txn-info"><div class="txn-name">' + esc(category ? category.name : '未分类') + '</div>' +
      '<div class="txn-note">' + esc(txnSecondLine(tx, category, account)) + '</div></div>' +
      '<div class="txn-amount ' + amountClass + '">' + moneySign(tx.type, tx.amount) + '</div>' +
      '</div>';
  }

  function swipeRowsHTML(txs) {
    return txs.map((tx) => '<div class="swipe-row">' +
      '<button class="swipe-delete" type="button" data-delete-txn="' + esc(tx.id) + '" aria-label="删除记录">' +
      icon('trash') + '<span>删除</span></button>' +
      txnMainHTML(tx) + '</div>').join('');
  }

  function txnGroupsHTML(txs) {
    const groups = groupedTransactions(txs);
    return groups.map((group) => {
      const summary = Store.summarize(group.items);
      const bits = [];
      if (summary.expense) bits.push('支出 ' + money(summary.expense));
      if (summary.income) bits.push('收入 ' + money(summary.income));
      return '<section class="txn-day">' +
        '<div class="day-head"><span class="day-title">' + esc(relativeDay(group.date)) + '</span>' +
        '<span class="day-total">' + esc(bits.join(' · ')) + '</span></div>' +
        '<div class="txn-group">' + swipeRowsHTML(group.items) + '</div></section>';
    }).join('');
  }

  function compactTxnRow(tx) {
    const category = Store.findCategory(tx.categoryId);
    const account = Store.findAccount(tx.accountId);
    return '<button class="cal-txn" type="button" data-action="edit-txn" data-id="' + esc(tx.id) + '">' +
      categoryIconStyle(category, 'sm') +
      '<div class="txn-info"><div class="txn-name">' + esc(category ? category.name : '未分类') + '</div>' +
      '<div class="txn-note">' + esc(txnSecondLine(tx, category, account)) + '</div></div>' +
      '<div class="txn-amount ' + (tx.type === 'income' ? 'income' : '') + '">' + moneySign(tx.type, tx.amount) + '</div></button>';
  }

  function budgetState(spent, budget) {
    const ratio = budget > 0 ? spent / budget : 0;
    const pct = budget > 0 ? ratio * 100 : 0;
    let tone = 'none';
    if (budget > 0) tone = pct > 100 ? 'over' : pct > 70 ? 'warn' : 'good';
    return { ratio: ratio, pct: pct, tone: tone, remaining: budget - spent };
  }

  /* ------------------------------------------------------------
     Page — home
     ------------------------------------------------------------ */
  function budgetInlineHTML(spent, budget) {
    if (!(budget > 0)) {
      return '<button class="budget-inline budget-inline-empty" type="button" data-action="open-budget" aria-label="设置月度预算">' +
        '<span>设置月度预算</span><span class="budget-inline-go" aria-hidden="true">→</span></button>';
    }
    const info = budgetState(spent, budget);
    const stateText = info.tone === 'over' ? '已超支' : info.tone === 'warn' ? '接近上限' : '预算充足';
    return '<button class="budget-inline" type="button" data-action="open-budget" aria-label="查看月度预算">' +
      '<span class="budget-inline-row">' +
      '<span class="budget-inline-copy">预算 ' + money(budget) + ' · 已用 ' + Math.round(info.pct) + '%</span>' +
      '<span class="budget-inline-state ' + info.tone + '">' + stateText + '</span></span>' +
      '<span class="budget-inline-bar" aria-hidden="true"><i class="' + info.tone +
      '" style="width:' + Math.min(100, info.pct).toFixed(1) + '%"></i></span></button>';
  }

  function homePage() {
    const data = Store.get();
    const stats = Store.assetsStats();
    const thisMonth = monthStart(new Date());
    const monthTxs = data.transactions.filter((tx) => tx.date.slice(0, 7) === monthKey(thisMonth));
    const summary = Store.summarize(monthTxs);
    const budget = data.budget.monthly;
    const budgetInfo = budgetState(summary.expense, budget);
    const recent = data.transactions.slice().sort(compareTransactions).slice(0, 4);

    let budgetBody;
    if (budget > 0) {
      const stateText = budgetInfo.tone === 'over' ? '已超支' : budgetInfo.tone === 'warn' ? '接近上限' : '预算充足';
      budgetBody = '<div class="home-budget-head"><span class="home-budget-label">月度预算剩余</span>' +
        '<span class="home-budget-state ' + budgetInfo.tone + '">' + stateText + '</span></div>' +
        '<div class="home-budget-main money">' + moneyHero(budgetInfo.remaining) + '</div>' +
        '<div class="home-budget-sub">已用 ' + money(summary.expense) + ' / 共 ' + money(budget) + '</div>' +
        '<span class="budget-inline-bar" aria-hidden="true"><i class="' + budgetInfo.tone +
        '" style="width:' + Math.min(100, budgetInfo.pct).toFixed(1) + '%"></i></span>';
    } else {
      budgetBody = '<div class="home-budget-head"><span class="home-budget-label">月度预算</span></div>' +
        '<div class="home-budget-unset">设置月度预算 <span aria-hidden="true">→</span></div>';
    }

    const recentHTML = recent.length
      ? recent.map(compactTxnRow).join('')
      : '<div class="home-recent-empty">还没有记录，去账本记第一笔</div>';

    return '<div class="page-content home-page">' +
      '<h1 class="page-title home-title">首页</h1>' +
      '<p class="home-date">' + esc(longDate(todayKey())) + '</p>' +
      '<div class="home-duo">' +
      '<button class="home-mini-card" type="button" data-action="home-assets">' +
      '<span class="home-mini-label">总资产</span>' +
      '<span class="home-mini-value money">' + money(stats.netWorth) + '</span>' +
      '<span class="home-mini-sub">总负债 ' + money(stats.totalLiabilities) + '</span></button>' +
      '<button class="home-mini-card" type="button" data-action="home-expense">' +
      '<span class="home-mini-label">本月支出</span>' +
      '<span class="home-mini-value money">' + money(summary.expense) + '</span>' +
      '<span class="home-mini-sub">收入 ' + money(summary.income) + '</span></button>' +
      '</div>' +
      '<button class="home-budget-card card" type="button" data-action="open-budget" aria-label="月度预算">' +
      budgetBody + '</button>' +
      '<div class="home-recent-head"><span class="section-label">最近记录</span>' +
      '<button class="home-recent-link" type="button" data-action="home-all">查看全部</button></div>' +
      '<section class="home-recent card">' + recentHTML + '</section>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — ledger
     ------------------------------------------------------------ */
  function ledgerPage() {
    const data = Store.get();
    const month = appState.ledgerMonth;
    const ym = monthKey(month);
    const txs = data.transactions.filter((tx) => tx.date.slice(0, 7) === ym);
    const summary = Store.summarize(txs);
    const budget = data.budget.monthly;

    const listHTML = txs.length
      ? '<div class="txn-list">' + txnGroupsHTML(txs) + '</div>'
      : '<div class="empty-state">' + sectionEmptySVG('ledger') +
        '<h3>还没有记录</h3><p>点右下角的 +，记第一笔</p></div>';

    return '<div class="page-content ledger-page">' +
      '<header class="topbar">' +
      topbarLeft('open-calendar', 'calendar', '收支日历') +
      topbarRight(
        '<button class="icon-btn" type="button" data-action="open-search" aria-label="搜索">' + icon('search') + '</button>'
      ) + '</header>' +
      '<section class="month-card card">' +
      '<div class="month-card-head">' +
      '<div class="month-eyebrow">总支出</div>' +
      '<div class="month-switch">' +
      '<button class="month-arrow" type="button" data-action="ledger-prev" aria-label="上个月">' + icon('chevron-left') + '</button>' +
      '<span class="month-inline-label">' + monthTitle(month) + '</span>' +
      '<button class="month-arrow" type="button" data-action="ledger-next" aria-label="下个月">' + icon('chevron-right') + '</button>' +
      '</div></div>' +
      '<div class="month-total money">' + moneyHero(summary.expense) + '</div>' +
      '<div class="month-meta"><span>总收入 <strong>' + money(summary.income) + '</strong></span>' +
      '<span>月结余 <strong class="' + (summary.balance < 0 ? 'expense-text' : '') + '">' + money(summary.balance) + '</strong></span></div>' +
      budgetInlineHTML(summary.expense, budget) +
      '</section>' +
      listHTML +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — assets
     ------------------------------------------------------------ */
  function assetsPage() {
    const data = Store.get();
    const balances = Store.accountBalances();
    const stats = Store.assetsStats();
    const hidden = appState.hideNetWorth;

    const accountRows = data.accounts.map((account) => {
      const balance = balances.get(account.id) || 0;
      const meta = ACCOUNT_TYPES[account.type] || ACCOUNT_TYPES.other;
      const typeLabel = meta.label === account.name ? '' : meta.label;
      return '<div class="account-row">' + accountIconHTML(account) +
        '<div class="account-info"><span class="account-name">' + esc(account.name) + '</span>' +
        (typeLabel ? '<span class="account-type">' + esc(typeLabel) + '</span>' : '') + '</div>' +
        '<div class="account-balance ' + (balance < 0 ? 'neg' : '') + '">' + money(balance) + '</div></div>';
    }).join('');

    return '<div class="page-content assets-page">' +
      '<header class="topbar">' +
      topbarLeft('add-account', 'plus', '添加账户') +
      '</header>' +
      '<h1 class="page-title">资产</h1>' +
      '<section class="net-card card">' +
      '<div class="net-label-row"><span class="net-label">净资产</span>' +
      '<button class="eye-btn" type="button" data-action="toggle-net-worth" aria-label="' + (hidden ? '显示净资产' : '隐藏净资产') + '">' +
      icon(hidden ? 'eye-off' : 'eye') + '</button></div>' +
      '<div class="net-amount money ' + (hidden ? 'hidden' : '') + '">' + (hidden ? '¥****' : moneyHero(stats.netWorth)) + '</div>' +
      '<div class="net-meta"><span>总资产 <b>' + (hidden ? '¥****' : money(stats.totalAssets)) + '</b></span>' +
      '<span>总负债 <b>' + (hidden ? '¥****' : money(stats.totalLiabilities)) + '</b></span></div>' +
      '</section>' +
      '<div class="loan-cards">' +
      '<button class="loan-card" type="button" data-action="open-debts" data-seg="borrow">' +
      '<span class="loan-icon borrow">' + icon('arrow-down') + '</span>' +
      '<span class="loan-copy"><span>总借入</span><b>' + money(stats.borrow) + '</b></span></button>' +
      '<button class="loan-card" type="button" data-action="open-debts" data-seg="lend">' +
      '<span class="loan-icon lend">' + icon('arrow-up') + '</span>' +
      '<span class="loan-copy"><span>总借出</span><b>' + money(stats.lend) + '</b></span></button>' +
      '</div>' +
      '<div class="section-label"><span>我的账户</span><span>' + data.accounts.length + ' 个账户</span></div>' +
      '<section class="account-list">' +
      (accountRows || '<div class="assets-empty"><h3>还没有账户</h3><p>添加现金、银行卡或支付账户</p></div>') +
      '<button class="add-account-row" type="button" data-action="add-account">' + icon('plus') + '添加账户</button>' +
      '</section>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — statistics
     ------------------------------------------------------------ */
  function statsRange() {
    const anchor = appState.statsAnchor;
    let start;
    let end;
    let label;
    let days = 0;
    let canNav = true;

    if (appState.statsPeriod === 'week') {
      start = startOfWeekMonday(anchor);
      end = addDays(start, 6);
      const startText = start.getFullYear() + '年' + (start.getMonth() + 1) + '月' + start.getDate() + '日';
      const endText = start.getFullYear() === end.getFullYear()
        ? (end.getMonth() + 1) + '月' + end.getDate() + '日'
        : end.getFullYear() + '年' + (end.getMonth() + 1) + '月' + end.getDate() + '日';
      label = startText + ' - ' + endText;
      days = 7;
    } else if (appState.statsPeriod === 'month') {
      start = monthStart(anchor);
      end = new Date(start.getFullYear(), start.getMonth() + 1, 0, 12);
      label = monthTitle(start);
      days = daysInMonth(start);
    } else if (appState.statsPeriod === 'year') {
      start = new Date(anchor.getFullYear(), 0, 1, 12);
      end = new Date(anchor.getFullYear(), 11, 31, 12);
      label = start.getFullYear() + '年';
      days = Math.round((new Date(anchor.getFullYear() + 1, 0, 1, 12) - new Date(anchor.getFullYear(), 0, 1, 12)) / 86400000);
    } else {
      start = null;
      end = null;
      label = '全部时间';
      canNav = false;
    }
    return {
      start: start,
      end: end,
      startKey: start ? dateKey(start) : null,
      endKey: end ? dateKey(end) : null,
      label: label,
      days: days,
      canNav: canNav
    };
  }

  function filteredForStats(range) {
    const data = Store.get();
    return data.transactions.filter((tx) => {
      if (!range.startKey) return true;
      return tx.date >= range.startKey && tx.date <= range.endKey;
    });
  }

  function statsPage() {
    const range = statsRange();
    const txs = filteredForStats(range);
    const summary = Store.summarize(txs);
    let days = range.days;
    if (!days) {
      if (txs.length) {
        const dates = txs.map((tx) => tx.date).sort();
        days = Math.max(1, daysBetweenKeys(dates[0], dates[dates.length - 1]) + 1);
      } else {
        days = 0;
      }
    }
    const dailyAverage = days > 0 ? Math.round(summary.expense / days) : 0;

    const byCategory = new Map();
    txs.forEach((tx) => {
      if (tx.type !== 'expense') return;
      const category = Store.findCategory(tx.categoryId);
      const key = category ? category.id : 'unknown';
      if (!byCategory.has(key)) {
        byCategory.set(key, {
          id: key,
          name: category ? category.name : '未分类',
          color: category ? category.color : '#8A94A3',
          amount: 0
        });
      }
      byCategory.get(key).amount += tx.amount;
    });
    const sortedCategories = Array.from(byCategory.values()).sort((a, b) => b.amount - a.amount);
    let donutItems = sortedCategories.slice(0, 6);
    const folded = sortedCategories.slice(6);
    if (folded.length) {
      const foldedAmount = folded.reduce((sum, item) => sum + item.amount, 0);
      const duplicateOther = donutItems.some((item) => item.name === '其他');
      donutItems = donutItems.concat([{
        id: 'folded-other',
        name: duplicateOther ? '其他分类' : '其他',
        color: '#8A94A3',
        amount: foldedAmount
      }]);
    }

    const legendHTML = donutItems.length ? donutItems.map((item) => {
      const percent = summary.expense > 0 ? (item.amount / summary.expense) * 100 : 0;
      const amountText = item.amount >= 1000000 ? moneyCompact(item.amount) : money(item.amount);
      return '<div class="legend-row"><span class="legend-dot" style="background:' + item.color + '"></span>' +
        '<span class="legend-name">' + esc(item.name) + '</span>' +
        '<span class="legend-value"><b>' + percentLabel(percent) + '</b> ' + amountText + '</span></div>';
    }).join('') : '';

    const donutHTML = summary.expense > 0
      ? '<div class="donut-wrap">' + donutSVG(donutItems, summary.expense) +
        '<div class="donut-center"><span>总支出</span><b>' + moneyCompact(summary.expense) + '</b></div></div>' +
        '<div class="legend">' + legendHTML + '</div>'
      : '<div class="chart-empty">' + sectionEmptySVG('chart') + '<span>这个区间还没有支出</span></div>';

    const trendAnchor = appState.statsPeriod === 'all' && txs.length
      ? monthStart(parseDateKey(txs.map((tx) => tx.date).sort().slice(-1)[0]))
      : monthStart(appState.statsAnchor);
    const trendMonths = [];
    const thisMonthKey = monthKey(new Date());
    for (let i = 5; i >= 0; i -= 1) {
      const month = addMonths(trendAnchor, -i);
      const key = monthKey(month);
      const amount = Store.get().transactions
        .filter((tx) => tx.type === 'expense' && tx.date.slice(0, 7) === key)
        .reduce((sum, tx) => sum + tx.amount, 0);
      trendMonths.push({ label: (month.getMonth() + 1) + '月', amount: amount, current: key === thisMonthKey });
    }
    const trendHTML = trendSVG(trendMonths);

    const seg = [
      { key: 'week', label: '周' },
      { key: 'month', label: '月' },
      { key: 'year', label: '年' },
      { key: 'all', label: '全部' }
    ].map((item) => '<button type="button" class="' + (appState.statsPeriod === item.key ? 'is-active' : '') +
      '" data-action="stats-period" data-period="' + item.key + '">' + item.label + '</button>').join('');

    return '<div class="page-content stats-page">' +
      '<header class="topbar topbar-end"></header>' +
      '<h1 class="page-title">统计</h1>' +
      '<div class="segmented stats-seg" data-seg="stats" role="tablist" aria-label="统计范围">' +
      segmentedThumbHTML() + seg + '</div>' +
      '<div class="date-nav">' +
      '<button class="mini-round" type="button" data-action="stats-prev" aria-label="上一区间"' + (range.canNav ? '' : ' disabled') + '>' + icon('chevron-left') + '</button>' +
      '<span class="date-nav-label">' + esc(range.label) + '</span>' +
      '<button class="mini-round" type="button" data-action="stats-next" aria-label="下一区间"' + (range.canNav ? '' : ' disabled') + '>' + icon('chevron-right') + '</button>' +
      '</div>' +
      '<div class="stats-sheet">' +
      '<section class="stats-block">' +
      '<div class="stats-card-head"><h2 class="stats-card-title"><span class="title-icon">' + icon('bars') + '</span>收支统计</h2>' +
      '<span class="stats-card-sub">' + (days > 0 ? days + ' 天' : '0 天') + '</span></div>' +
      '<div class="stat-grid">' +
      '<div class="stat-cell"><div class="stat-label">支出</div><div class="stat-value">' + money(summary.expense) + '</div></div>' +
      '<div class="stat-cell"><div class="stat-label">收入</div><div class="stat-value">' + money(summary.income) + '</div></div>' +
      '<div class="stat-cell"><div class="stat-label">结余</div><div class="stat-value">' + money(summary.balance) + '</div></div>' +
      '<div class="stat-cell"><div class="stat-label">日均支出</div><div class="stat-value">' + money(dailyAverage) + '</div></div>' +
      '</div></section>' +
      '<section class="stats-block">' +
      '<div class="stats-card-head"><h2 class="stats-card-title"><span class="title-icon">' + icon('pie') + '</span>分类占比</h2>' +
      '<span class="stats-card-sub">' + (donutItems.length ? donutItems.length + ' 类' : '0 类') + '</span></div>' +
      '<div class="chart-row">' + donutHTML + '</div>' +
      '</section>' +
      '<section class="stats-block">' +
      '<div class="stats-card-head"><h2 class="stats-card-title"><span class="title-icon">' + icon('trend') + '</span>支出趋势</h2>' +
      '<span class="stats-card-sub">近 6 个月</span></div>' +
      '<div class="trend-wrap">' + trendHTML + '</div>' +
      '</section>' +
      '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — calendar
     ------------------------------------------------------------ */
  function ensureCalendarSelection() {
    const selected = appState.calendarSelected;
    if (!selected || selected.slice(0, 7) !== monthKey(appState.calendarMonth)) {
      appState.calendarSelected = monthKey(appState.calendarMonth) === monthKey(new Date())
        ? todayKey()
        : monthKey(appState.calendarMonth) + '-01';
    }
  }

  function dayAmountLabel(cents) {
    const yuan = Math.round(cents / 100);
    if (yuan >= 10000) return (yuan / 10000).toFixed(1) + '万';
    return yuan.toLocaleString('en-US');
  }

  function calendarPage() {
    ensureCalendarSelection();
    const month = appState.calendarMonth;
    const data = Store.get();
    const monthTxns = data.transactions.filter((tx) => tx.date.slice(0, 7) === monthKey(month));
    const byDay = new Map();
    monthTxns.forEach((tx) => {
      if (!byDay.has(tx.date)) byDay.set(tx.date, { expense: 0, income: 0 });
      const bucket = byDay.get(tx.date);
      bucket[tx.type] += tx.amount;
    });

    const first = new Date(month.getFullYear(), month.getMonth(), 1, 12);
    const offset = (first.getDay() + 6) % 7;
    const totalDays = daysInMonth(month);
    const today = todayKey();
    const cells = [];
    for (let i = 0; i < offset; i += 1) cells.push('<div class="cal-day blank" aria-hidden="true"></div>');
    for (let day = 1; day <= totalDays; day += 1) {
      const key = monthKey(month) + '-' + pad2(day);
      const bucket = byDay.get(key);
      const expense = bucket ? bucket.expense : 0;
      const isToday = key === today;
      const isSelected = key === appState.calendarSelected;
      cells.push('<button class="cal-day' + (isToday ? ' today' : '') + (isSelected ? ' selected' : '') +
        '" type="button" data-action="calendar-select" data-date="' + key + '" aria-label="' + esc(longDate(key) + (expense ? ' 支出' + money(expense) : '')) + '">' +
        '<span class="num">' + day + '</span>' +
        (expense ? '<span class="dot"></span><span class="amt' + (expense >= 10000 ? ' high' : '') + '">' +
          dayAmountLabel(expense) + '</span>' : '') +
        '</button>');
    }
    while (cells.length % 7 !== 0) cells.push('<div class="cal-day blank" aria-hidden="true"></div>');

    const selected = appState.calendarSelected || today;
    const dayTxns = data.transactions.filter((tx) => tx.date === selected).sort(compareTransactions);
    const daySummary = Store.summarize(dayTxns);
    const detailHTML = '<section class="card cal-detail">' +
      '<div class="cal-detail-head"><span class="cal-detail-date">' + esc(monthDayWithWeek(selected)) + '</span>' +
      '<span class="cal-detail-sum">' +
      (dayTxns.length ? '支出 ' + money(daySummary.expense) + (daySummary.income ? ' · 收入 ' + money(daySummary.income) : '') : '') +
      '</span></div>' +
      (dayTxns.length
        ? dayTxns.map(compactTxnRow).join('')
        : '<div class="cal-detail-empty">' + icon('calendar') + '<span>这天没有记录</span></div>') +
      '</section>';

    return '<div class="page-content calendar-page">' +
      '<header class="topbar">' +
      topbarLeft('back-ledger', 'arrow-left', '返回账本') +
      topbarRight('<button class="icon-btn" type="button" data-action="calendar-today" aria-label="回到今天">' + icon('target') + '</button>') +
      '</header>' +
      '<h1 class="page-title">收支日历</h1>' +
      '<div class="cal-month-row">' +
      '<span class="cal-month-label">' + monthTitle(month) + '</span>' +
      '<button class="mini-round" type="button" data-action="calendar-prev" aria-label="上个月">' + icon('chevron-left') + '</button>' +
      '<button class="mini-round" type="button" data-action="calendar-next" aria-label="下个月">' + icon('chevron-right') + '</button>' +
      '</div>' +
      '<section class="card cal-card">' +
      '<div class="cal-week"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>' +
      '<div class="cal-grid">' + cells.join('') + '</div>' +
      '</section>' +
      detailHTML +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — budget
     ------------------------------------------------------------ */
  function budgetPage() {
    const data = Store.get();
    const now = new Date();
    const currentMonth = monthStart(now);
    const spent = data.transactions
      .filter((tx) => tx.type === 'expense' && tx.date.slice(0, 7) === monthKey(currentMonth))
      .reduce((sum, tx) => sum + tx.amount, 0);
    const budget = data.budget.monthly;
    const info = budgetState(spent, budget);
    const ringColor = budget === 0 ? 'var(--chart-track)' : info.tone === 'over' ? 'var(--danger)' : 'var(--accent)';
    const ringPercent = budget > 0 ? Math.min(100, info.pct) : 0;
    const centerText = budget > 0 ? percentLabel(info.pct) : '--';
    const remainingText = budget > 0 ? money(info.remaining) : '未设置';

    const historyRows = [];
    for (let i = 0; i < 3; i += 1) {
      const month = addMonths(currentMonth, -i);
      const spentForMonth = data.transactions
        .filter((tx) => tx.type === 'expense' && tx.date.slice(0, 7) === monthKey(month))
        .reduce((sum, tx) => sum + tx.amount, 0);
      const pct = budget > 0 ? (spentForMonth / budget) * 100 : 0;
      const tone = budget > 0 ? (pct >= 100 ? 'over' : pct >= 80 ? 'warn' : '') : '';
      historyRows.push('<div class="budget-history-row">' +
        '<div class="budget-history-top"><span class="budget-history-month">' + monthTitle(month) +
        (i === 0 ? ' · 本月' : '') + '</span>' +
        '<span class="budget-history-pct ' + (tone === 'over' ? 'over' : '') + '">' +
        (budget > 0 ? percentLabel(pct) : '预算未设置') + ' · ' + money(spentForMonth) + '</span></div>' +
        '<div class="budget-history-bar"><i class="' + tone + '" style="width:' + Math.min(100, pct).toFixed(1) + '%"></i></div>' +
        '</div>');
    }

    return '<div class="page-content budget-page">' +
      '<header class="topbar">' +
      topbarLeft('back-ledger', 'arrow-left', '返回账本') +
      topbarRight('<span class="topbar-spacer"></span>') +
      '</header>' +
      '<h1 class="page-title">预算</h1>' +
      '<div class="section-label"><span>' + monthTitle(currentMonth) + ' · 月度预算</span></div>' +
      '<section class="card budget-hero">' +
      '<div class="budget-ring-row">' +
      '<div class="budget-ring">' + progressRingSVG(ringPercent, 132, 10, ringColor) +
      '<div class="budget-ring-center ' + (info.tone === 'over' ? 'over' : '') + '"><strong>' + centerText +
      '</strong><span>已使用</span></div></div>' +
      '<div class="budget-stats">' +
      '<div class="budget-stat"><span>本月已花</span><b>' + money(spent) + '</b></div>' +
      '<div class="budget-stat"><span>月度预算</span><b>' + (budget > 0 ? money(budget) : '未设置') + '</b></div>' +
      '<div class="budget-stat"><span>剩余</span><b class="' + (info.remaining < 0 ? 'expense-text' : 'income-text') + '">' + remainingText + '</b></div>' +
      '</div></div></section>' +
      '<section class="card budget-form">' +
      '<div class="budget-form-title">设置月度总预算</div>' +
      '<div class="budget-form-sub">只在本机保存</div>' +
      '<form id="budget-form" novalidate><div class="budget-input-row">' +
      '<div class="budget-input-wrap field"><span>¥</span><input id="budget-input" type="text" inputmode="decimal" autocomplete="off" value="' +
      (budget > 0 ? centsToInput(budget) : '') + '" aria-label="月度预算金额">' +
      '<label class="field-label" for="budget-input">月度预算</label></div>' +
      '<button class="budget-save" type="submit">保存</button>' +
      '</div></form>' +
      '<div class="quick-budgets">' +
      [1000, 3000, 5000, 10000].map((value) => '<button type="button" data-action="quick-budget" data-value="' +
        String(value) + '">¥' + value.toLocaleString('en-US') + '</button>').join('') +
      '</div></section>' +
      '<div class="section-label"><span>近 3 个月执行情况</span></div>' +
      '<section class="card budget-history">' + historyRows.join('') + '</section>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — debts & reimbursement
     ------------------------------------------------------------ */
  const DEBT_META = {
    lend: { label: '借出', icon: 'arrow-up', color: '#2FA375', empty: '还没有借出记录', hint: '借给朋友的钱，会记在净资产里' },
    borrow: { label: '借入', icon: 'arrow-down', color: '#6F6C63', empty: '还没有借入记录', hint: '向别人借的钱，会从净资产里扣除' },
    reimburse: { label: '待报销', icon: 'receipt', color: '#B27B16', empty: '没有待报销记录', hint: '垫付的报销单独记账，不影响净资产' }
  };

  function debtsPage(route) {
    const params = route.query;
    const querySeg = params.get('seg');
    if (querySeg && DEBT_META[querySeg]) appState.debtsSeg = querySeg;
    const seg = appState.debtsSeg;
    const data = Store.get();
    const list = data.debts
      .filter((debt) => debt.direction === seg)
      .sort((a, b) => {
        if (a.settled !== b.settled) return a.settled ? 1 : -1;
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return String(b.createdAt).localeCompare(String(a.createdAt));
      });
    const unsettled = list.filter((debt) => !debt.settled);
    const unsettledTotal = unsettled.reduce((sum, debt) => sum + debt.amount, 0);
    const meta = DEBT_META[seg];

    const tabs = Object.keys(DEBT_META).map((key) => '<button type="button" class="' +
      (seg === key ? 'is-active' : '') + '" data-action="debt-seg" data-seg="' + key + '">' +
      DEBT_META[key].label + '</button>').join('');
    const rows = list.map((debt) => {
      const direction = DEBT_META[debt.direction];
      const status = debt.settled
        ? (debt.direction === 'reimburse' ? '已报销' : '已结清')
        : (debt.direction === 'reimburse' ? '待报销' : '未结清');
      const statusClass = debt.settled ? 'settled' : debt.direction === 'reimburse' ? 'pending' : 'unsettled';
      return '<button class="debt-row" type="button" data-action="open-debt" data-id="' + esc(debt.id) + '">' +
        '<span class="account-icon">' + icon(direction.icon) + '</span>' +
        '<span class="debt-info"><span class="debt-name">' + esc(debt.counterparty) + '</span>' +
        '<span class="debt-meta">' + esc(shortDate(debt.date)) + (debt.note ? ' · ' + esc(debt.note) : '') + '</span></span>' +
        '<span class="debt-right"><span class="debt-amount">' + money(debt.amount) + '</span>' +
        '<span class="debt-status ' + statusClass + '">' + status + '</span></span></button>';
    }).join('');

    return '<div class="page-content debts-page">' +
      '<header class="topbar">' +
      topbarLeft('back-assets', 'arrow-left', '返回资产') +
      topbarRight('<button class="icon-btn" type="button" data-action="add-debt" aria-label="添加记录">' + icon('plus') + '</button>') +
      '</header>' +
      '<h1 class="page-title">借贷 / 报销</h1>' +
      '<div class="segmented lg debt-seg" data-seg="debts" role="tablist" aria-label="借贷类型">' +
      segmentedThumbHTML() + tabs + '</div>' +
      '<div class="debt-summary"><span>' + (unsettled.length ? unsettled.length + ' 笔未结清' : '0 笔未结清') +
      '</span><span>合计 <b>' + money(unsettledTotal) + '</b></span></div>' +
      (list.length
        ? '<section class="debt-list">' + rows + '</section>'
        : '<div class="debt-empty">' + sectionEmptySVG('debts') + '<h3>' + meta.empty + '</h3><p>' + meta.hint + '</p>' +
          '<button class="primary-btn" type="button" data-action="add-debt">记一笔' + meta.label + '</button></div>') +
      '</div>';
  }

  /* ------------------------------------------------------------
     Page — settings
     ------------------------------------------------------------ */
  function backupIsStale() {
    const last = Store.get().settings.lastBackupAt;
    if (!last) return true;
    const time = new Date(last).getTime();
    if (!Number.isFinite(time)) return true;
    return (Date.now() - time) > 30 * 86400000;
  }

  function settingsPage() {
    const data = Store.get();
    const usage = new Map();
    data.transactions.forEach((tx) => usage.set(tx.categoryId, (usage.get(tx.categoryId) || 0) + 1));
    const accountTxCount = new Map();
    data.transactions.forEach((tx) => accountTxCount.set(tx.accountId, (accountTxCount.get(tx.accountId) || 0) + 1));
    const lastBackup = data.settings.lastBackupAt;
    const lastBackupText = lastBackup
      ? '上次导出 ' + new Date(lastBackup).toLocaleDateString('zh-CN')
      : '尚未导出';

    const categoryRows = (type) => Store.orderedCategories(type)
      .map((category) => {
        const count = usage.get(category.id) || 0;
        return '<div class="settings-row category-row" data-category-id="' + esc(category.id) +
          '" data-category-type="' + esc(type) + '">' + categoryIconStyle(category, 'sm') +
          '<div class="settings-copy"><div class="settings-title">' + esc(category.name) + '</div>' +
          '<div class="settings-sub">' + (count ? count + ' 笔' : '0 笔') + '</div></div>' +
          '<button class="row-delete" type="button" data-action="delete-category" data-id="' + esc(category.id) +
          '" aria-label="删除分类 ' + esc(category.name) + '">' + icon('trash') + '</button></div>';
      }).join('');

    const accountRows = data.accounts.map((account) => {
      const count = accountTxCount.get(account.id) || 0;
      const meta = ACCOUNT_TYPES[account.type] || ACCOUNT_TYPES.other;
      return '<button class="settings-row with-icon" type="button" data-action="edit-account" data-id="' + esc(account.id) + '">' +
        accountIconHTML(account) +
        '<span class="settings-copy"><span class="settings-title">' + esc(account.name) + '</span>' +
        '<span class="settings-sub">' + esc(meta.label) + (count ? ' · ' + count + ' 笔' : '') + '</span></span>' +
        '<span class="settings-value">' + money(Store.accountBalances().get(account.id) || 0) + '</span>' +
        icon('chevron-right', 'chevron') + '</button>';
    }).join('');

    const theme = data.settings.theme === 'dark' ? 'dark' : 'light';
    const themeSegment = '<div class="segmented sm theme-seg" data-seg="theme" role="tablist" aria-label="外观主题">' +
      segmentedThumbHTML() +
      ['light', 'dark'].map((key) => '<button type="button" class="' + (theme === key ? 'is-active' : '') +
        '" data-action="set-theme" data-theme-value="' + key + '">' + (key === 'light' ? '浅色' : '深色') + '</button>').join('') +
      '</div>';

    /* No top control here, so no top bar: the title sits on the shared
       24px title rhythm instead of floating under a 40px empty band. */
    return '<div class="page-content settings-page">' +
      '<h1 class="page-title">设置</h1>' +
      (backupIsStale() ? '<div class="backup-banner">' + icon('alert') +
        '<div class="banner-copy">' + (lastBackup ? '超过 30 天没有导出备份' : '还没有导出过备份') + '</div>' +
        '<button type="button" data-action="export-data">导出</button></div>' : '') +
      '<section class="settings-section">' +
      '<div class="section-label"><span>外观</span><span>手动切换</span></div>' +
      '<div class="settings-card">' +
      '<div class="settings-row with-icon">' +
      '<span class="row-icon">' + icon(theme === 'dark' ? 'moon' : 'sun') + '</span>' +
      '<span class="settings-copy"><span class="settings-title">主题</span>' +
      '<span class="settings-sub">仅本机生效</span></span>' +
      themeSegment + '</div>' +
      '</div></section>' +
      '<section class="settings-section">' +
      '<div class="section-label"><span>分类管理</span><span>' + data.categories.length + ' 个分类</span></div>' +
      '<div class="settings-card">' +
      '<div class="settings-row"><div class="row-icon">' + icon('fork') + '</div>' +
      '<div class="settings-copy"><div class="settings-title">支出分类</div></div>' +
      '<button class="mini-round" type="button" data-action="add-category" data-type="expense" aria-label="新增支出分类">' + icon('plus') + '</button></div>' +
      categoryRows('expense') +
      '</div></section>' +
      '<section class="settings-section">' +
      '<div class="settings-card">' +
      '<div class="settings-row"><div class="row-icon">' + icon('trend') + '</div>' +
      '<div class="settings-copy"><div class="settings-title">收入分类</div></div>' +
      '<button class="mini-round" type="button" data-action="add-category" data-type="income" aria-label="新增收入分类">' + icon('plus') + '</button></div>' +
      categoryRows('income') +
      '</div></section>' +
      '<section class="settings-section">' +
      '<div class="section-label"><span>账户管理</span><span>' + data.accounts.length + ' 个账户</span></div>' +
      '<div class="settings-card">' + accountRows +
      '<button class="add-account-row" type="button" data-action="add-account">' + icon('plus') + '添加账户</button></div>' +
      '</section>' +
      '<section class="settings-section">' +
      '<div class="section-label"><span>数据</span><span>' + esc(lastBackupText) + '</span></div>' +
      '<div class="settings-card">' +
      '<button class="settings-row with-icon" type="button" data-action="export-data">' +
      '<span class="row-icon">' + icon('download') + '</span>' +
      '<span class="settings-copy"><span class="settings-title">导出 JSON 备份</span>' +
      '<span class="settings-sub">账户、分类、流水与借贷</span></span>' + icon('chevron-right', 'chevron') + '</button>' +
      '<button class="settings-row with-icon" type="button" data-action="import-data">' +
      '<span class="row-icon">' + icon('upload') + '</span>' +
      '<span class="settings-copy"><span class="settings-title">导入 JSON 备份</span>' +
      '<span class="settings-sub">覆盖当前数据，会二次确认</span></span>' + icon('chevron-right', 'chevron') + '</button>' +
      '<button class="settings-row with-icon" type="button" data-action="clear-data">' +
      '<span class="row-icon red">' + icon('broom') + '</span>' +
      '<span class="settings-copy"><span class="settings-title expense-text">清空全部数据</span>' +
      '<span class="settings-sub">恢复到首次打开的状态</span></span>' + icon('chevron-right', 'chevron') + '</button>' +
      '</div></section>' +
      '<section class="settings-section">' +
      '<div class="section-label"><span>关于</span></div>' +
      '<div class="card about-card">' +
      '<div class="about-app"><span class="about-mark">' + icon('book') + '</span><div><div class="about-name">iCost 记账</div>' +
      '<div class="about-version">版本 1.0.0 · 本地优先</div></div></div>' +
      '<div class="about-text"><strong>数据只存在本机。</strong>所有记录保存在此浏览器的 localStorage 中，不上传、不联网。清除浏览器数据或更换设备前，请先导出 JSON 备份。<br>金额以“分”为单位存储，避免小数误差。</div>' +
      '</div></section>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Category reorder — one gesture shared by composer and settings
     ------------------------------------------------------------ */

  function guardCategoryClick() {
    const swallow = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener('click', swallow, true);
    window.setTimeout(() => document.removeEventListener('click', swallow, true), 420);
  }

  function playReorderFlip(elements, before) {
    elements.forEach((element) => {
      const old = before.get(element);
      if (!old) return;
      element.style.transition = 'none';
      element.style.transform = 'none';
      const base = element.getBoundingClientRect();
      const dx = old.left - base.left;
      const dy = old.top - base.top;
      if (Math.abs(dx) < .5 && Math.abs(dy) < .5) {
        element.style.transition = '';
        return;
      }
      element.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      void element.offsetWidth;
      element.style.transition = 'transform .22s cubic-bezier(.34, 1.56, .64, 1)';
      const token = (element._flipToken || 0) + 1;
      element._flipToken = token;
      window.requestAnimationFrame(() => {
        if (element._flipToken === token) element.style.transform = '';
      });
      window.setTimeout(() => {
        if (element._flipToken === token) element.style.transition = '';
      }, 320);
    });
  }

  function initCategoryReorder(container, getType, selector) {
    if (!container || container.dataset.reorderReady === '1') return;
    container.dataset.reorderReady = '1';
    const itemSelector = selector || '.cat-opt';
    let pressTimer = null;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let item = null;
    let ghost = null;
    let offsetX = 0;
    let offsetY = 0;
    let dragging = false;
    let startNext = null;

    function items() {
      return Array.from(container.querySelectorAll(itemSelector));
    }

    function clearPress() {
      if (pressTimer) {
        window.clearTimeout(pressTimer);
        pressTimer = null;
      }
    }

    function removeDocListeners() {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onCancel);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('touchmove', blockTouchMove);
    }

    function blockTouchMove(event) {
      if (event.cancelable) event.preventDefault();
    }

    function targetAt(x, y) {
      const list = items().filter((element) => element !== item);
      if (!list.length) return null;
      let best = null;
      let bestDistance = Infinity;
      list.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const dx = x - (rect.left + rect.width / 2);
        const dy = y - (rect.top + rect.height / 2);
        const distance = dx * dx + dy * dy;
        if (distance < bestDistance) {
          bestDistance = distance;
          best = element;
        }
      });
      if (!best) return null;
      const rect = best.getBoundingClientRect();
      const grid = container.classList.contains('cat-scroll');
      const after = grid
        ? x > rect.left + rect.width / 2
        : y > rect.top + rect.height / 2;
      return { target: best, after: after };
    }

    function moveItem(target, after) {
      const parent = item.parentNode;
      const reference = after ? target.nextElementSibling : target;
      if (reference === item) return;
      if (after && target.nextElementSibling === item) return;
      if (!after && item.nextElementSibling === target) return;
      const others = items().filter((element) => element !== item);
      const before = new Map();
      others.forEach((element) => before.set(element, element.getBoundingClientRect()));
      if (after) parent.insertBefore(item, target.nextSibling);
      else parent.insertBefore(item, target);
      playReorderFlip(others, before);
    }

    function autoScroll(x, y) {
      const edge = 64;
      const scroller = (item && item.closest('.sheet-body')) || activePageSlot();
      if (scroller) {
        if (y < edge) scroller.scrollBy(0, -12);
        else if (y > window.innerHeight - edge) scroller.scrollBy(0, 12);
      }
      if (container.scrollWidth > container.clientWidth + 1) {
        const rect = container.getBoundingClientRect();
        if (x < rect.left + 42) container.scrollLeft -= 10;
        else if (x > rect.right - 42) container.scrollLeft += 10;
      }
    }

    function beginDrag() {
      pressTimer = null;
      if (!item) return;
      const rect = item.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dragging = true;
      offsetX = startX - rect.left;
      offsetY = startY - rect.top;
      startNext = item.nextElementSibling;
      ghost = item.cloneNode(true);
      ghost.classList.add('drag-ghost');
      ghost.classList.remove('is-selected', 'is-active', 'drag-origin');
      ghost.removeAttribute('id');
      ghost.removeAttribute('aria-hidden');
      ghost.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
      ghost.style.left = rect.left + 'px';
      ghost.style.top = rect.top + 'px';
      ghost.style.width = rect.width + 'px';
      ghost.style.height = rect.height + 'px';
      document.body.appendChild(ghost);
      item.classList.add('drag-origin');
      item.setAttribute('aria-hidden', 'true');
      document.body.classList.add('is-category-dragging');
      container.classList.add('is-reordering');
      document.addEventListener('touchmove', blockTouchMove, { passive: false });
      try { item.setPointerCapture(pointerId); } catch (error) { /* synthetic pointers */ }
      window.requestAnimationFrame(() => {
        if (ghost) ghost.classList.add('is-lifted');
      });
    }

    function finishDrag(cancelled) {
      if (!dragging) {
        clearPress();
        removeDocListeners();
        return;
      }
      dragging = false;
      removeDocListeners();
      guardCategoryClick();
      document.body.classList.remove('is-category-dragging');
      container.classList.remove('is-reordering');
      if (cancelled && startNext && startNext.parentNode === item.parentNode) {
        item.parentNode.insertBefore(item, startNext);
      }
      const placeholderRect = item.getBoundingClientRect();
      const ghostEl = ghost;
      ghost = null;
      const type = getType();
      const ids = items().map((element) => element.dataset.categoryId).filter(Boolean);
      let settled = false;
      function settle() {
        if (settled) return;
        settled = true;
        if (ghostEl) ghostEl.remove();
        item.classList.remove('drag-origin');
        item.removeAttribute('aria-hidden');
        try {
          Store.reorderCategories(type, ids);
        } catch (error) {
          toast(error.message || '排序保存失败');
        }
      }
      if (!ghostEl || prefersReducedMotion()) {
        settle();
        return;
      }
      const ghostRect = ghostEl.getBoundingClientRect();
      const dx = placeholderRect.left - ghostRect.left;
      const dy = placeholderRect.top - ghostRect.top;
      const animation = ghostEl.animate([
        { transform: 'translate3d(0, -2px, 0) scale(1.03)' },
        { transform: 'translate3d(' + dx + 'px, ' + (dy - 2) + 'px, 0) scale(1.03)', offset: .72 },
        { transform: 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(1)' }
      ], { duration: 300, easing: 'cubic-bezier(.34, 1.56, .64, 1)', fill: 'forwards' });
      animation.onfinish = settle;
      animation.oncancel = settle;
      window.setTimeout(settle, 380);
    }

    function onMove(event) {
      if (!item) return;
      if (!dragging) {
        if (Math.abs(event.clientX - startX) > 8 || Math.abs(event.clientY - startY) > 8) {
          clearPress();
          removeDocListeners();
          item = null;
        }
        return;
      }
      if (event.cancelable) event.preventDefault();
      if (ghost) {
        ghost.style.left = (event.clientX - offsetX) + 'px';
        ghost.style.top = (event.clientY - offsetY) + 'px';
      }
      autoScroll(event.clientX, event.clientY);
      const hit = targetAt(event.clientX, event.clientY);
      if (hit) moveItem(hit.target, hit.after);
    }

    function onUp() {
      finishDrag(false);
    }

    function onCancel() {
      finishDrag(true);
    }

    function onKeyDown(event) {
      if (event.key === 'Escape' && dragging) {
        event.preventDefault();
        finishDrag(true);
      }
    }

    function onDown(event) {
      if (dragging) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const target = event.target.closest && event.target.closest(itemSelector);
      if (!target || !container.contains(target)) return;
      if (event.target.closest('.row-delete')) return;
      clearPress();
      item = target;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      pressTimer = window.setTimeout(beginDrag, 220);
      document.addEventListener('pointermove', onMove, { passive: false });
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onCancel);
      document.addEventListener('keydown', onKeyDown);
    }

    container.addEventListener('pointerdown', onDown);
  }

  /* ------------------------------------------------------------
     Swipe-to-delete — follows the finger, settles like iOS
     ------------------------------------------------------------ */
  const undoBar = document.getElementById('undo-bar');
  const undoCopy = document.getElementById('undo-copy');
  const undoButton = document.getElementById('undo-btn');
  const undoLine = document.getElementById('undo-countdown-line');
  let undoState = null;
  let undoTimer = null;
  let undoHideTimer = null;

  function captureTxnRects() {
    const rects = new Map();
    document.querySelectorAll('.txn-main[data-txn-id]').forEach((main) => {
      rects.set(main.dataset.txnId, main.getBoundingClientRect());
    });
    return rects;
  }

  function playTxnReflow(before) {
    document.querySelectorAll('.txn-main[data-txn-id]').forEach((main) => {
      const old = before.get(main.dataset.txnId);
      if (!old) return;
      const now = main.getBoundingClientRect();
      const dx = old.left - now.left;
      const dy = old.top - now.top;
      if (Math.abs(dx) < .5 && Math.abs(dy) < .5) return;
      main.style.transition = 'none';
      main.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      void main.offsetWidth;
      main.style.transition = 'transform .22s ease-out';
      window.requestAnimationFrame(() => { main.style.transform = ''; });
      window.setTimeout(() => { main.style.transition = ''; }, 280);
    });
  }

  function dismissUndo() {
    undoState = null;
    window.clearTimeout(undoTimer);
    undoTimer = null;
    if (undoLine.getAnimations) undoLine.getAnimations().forEach((animation) => animation.cancel());
    document.body.classList.remove('undo-open');
    undoBar.classList.remove('is-visible');
    window.clearTimeout(undoHideTimer);
    undoHideTimer = window.setTimeout(() => {
      if (!undoState) undoBar.hidden = true;
    }, 190);
  }

  function showUndo(tx) {
    if (!undoBar || !tx) return;
    window.clearTimeout(undoTimer);
    window.clearTimeout(undoHideTimer);
    const category = Store.findCategory(tx.categoryId);
    const message = '已删除 · ' + (category ? category.name : '记录') + ' ' + money(tx.amount);
    if (undoBar.hidden) {
      undoBar.hidden = false;
      void undoBar.offsetWidth;
    }
    undoCopy.textContent = message;
    window.requestAnimationFrame(() => undoBar.classList.add('is-visible'));
    document.body.classList.add('undo-open');
    if (undoLine.getAnimations) undoLine.getAnimations().forEach((animation) => animation.cancel());
    if (undoLine.animate) {
      undoLine.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: 5000, easing: 'linear', fill: 'forwards' }
      );
    }
    undoState = { tx: tx };
    undoTimer = window.setTimeout(dismissUndo, 5000);
  }

  function undoDelete() {
    if (!undoState) return;
    const tx = undoState.tx;
    undoState = null;
    window.clearTimeout(undoTimer);
    undoTimer = null;
    window.clearTimeout(undoHideTimer);
    if (undoLine.getAnimations) undoLine.getAnimations().forEach((animation) => animation.cancel());
    document.body.classList.remove('undo-open');
    undoBar.classList.remove('is-visible');
    undoBar.hidden = true;
    appState.highlightId = tx.id;
    try {
      Store.restoreTransaction(tx);
      window.setTimeout(() => {
        if (appState.highlightId === tx.id) {
          appState.highlightId = null;
          const row = document.querySelector('.txn-main.is-new');
          if (row) row.classList.remove('is-new');
        }
      }, 1700);
    } catch (error) {
      toast(error.message || '撤销失败');
    }
  }

  function deleteTransactionWithUndo(txId) {
    const tx = Store.get().transactions.find((item) => item.id === txId);
    if (!tx) return;
    const snapshot = JSON.parse(JSON.stringify(tx));
    const before = captureTxnRects();
    try {
      Store.deleteTransaction(tx.id);
    } catch (error) {
      toast(error.message || '删除失败');
      return;
    }
    playTxnReflow(before);
    showUndo(snapshot);
  }

  if (undoButton) undoButton.addEventListener('click', undoDelete);

  function closeSwipeRow(row, animate) {
    const main = row.querySelector('.txn-main');
    if (!main) return;
    row.dataset.open = '0';
    main.style.transition = animate === false ? 'none' : '';
    main.style.transform = 'translateX(0)';
  }

  function bindSwipeRows() {
    document.querySelectorAll('.swipe-row').forEach((row) => {
      if (row.dataset.bound === '1') return;
      row.dataset.bound = '1';
      const main = row.querySelector('.txn-main');
      const deleteBtn = row.querySelector('.swipe-delete');
      if (!main) return;
      let startX = 0;
      let startY = 0;
      let startOffset = 0;
      let currentOffset = 0;
      let horizontal = false;
      let moved = false;
      let dragging = false;
      let suppressClick = false;

      function setOffset(value, animate) {
        currentOffset = Math.max(-88, Math.min(0, value));
        main.style.transition = animate ? '' : 'none';
        main.style.transform = 'translateX(' + currentOffset + 'px)';
      }

      main.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        if (row.dataset.open === '1') {
          startOffset = -88;
        } else {
          startOffset = 0;
        }
        document.querySelectorAll('.swipe-row[data-open="1"]').forEach((other) => {
          if (other !== row) closeSwipeRow(other);
        });
        startX = event.clientX;
        startY = event.clientY;
        horizontal = false;
        moved = false;
        dragging = true;
        main.classList.add('is-dragging');
        try { main.setPointerCapture(event.pointerId); } catch (error) { /* no-op */ }
      });

      main.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (!horizontal) {
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
            horizontal = true;
          } else if (Math.abs(dy) > 8) {
            return;
          }
        }
        if (!horizontal) return;
        if (Math.abs(dx) > 3) moved = true;
        if (event.cancelable) event.preventDefault();
        setOffset(startOffset + dx, false);
      });

      function finishDrag(event) {
        if (!dragging) return;
        dragging = false;
        main.classList.remove('is-dragging');
        if (event && event.pointerId !== undefined) {
          try { main.releasePointerCapture(event.pointerId); } catch (error) { /* no-op */ }
        }
        if (horizontal) {
          const open = currentOffset < -38;
          row.dataset.open = open ? '1' : '0';
          setOffset(open ? -88 : 0, true);
          suppressClick = moved;
          window.setTimeout(() => { suppressClick = false; }, 360);
        } else {
          row.dataset.open = row.dataset.open === '1' ? '1' : '0';
        }
      }

      main.addEventListener('pointerup', finishDrag);
      main.addEventListener('pointercancel', finishDrag);

      main.addEventListener('click', (event) => {
        if (suppressClick) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (row.dataset.open === '1') {
          closeSwipeRow(row);
          return;
        }
        openTransactionSheet(main.dataset.txnId);
      });

      main.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (row.dataset.open === '1') closeSwipeRow(row);
          else openTransactionSheet(main.dataset.txnId);
        }
      });

      if (deleteBtn) {
        deleteBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          deleteTransactionWithUndo(deleteBtn.dataset.deleteTxn);
        });
      }
    });
  }

  /* ------------------------------------------------------------
     Transaction composer
     ------------------------------------------------------------ */
  function transactionTypeSegments(type) {
    return '<div class="segmented lg" data-seg="txn-type" role="tablist" aria-label="记录类型">' +
      segmentedThumbHTML() +
      '<button type="button" data-type="expense" class="' + (type === 'expense' ? 'is-active' : '') + '">支出</button>' +
      '<button type="button" data-type="income" class="' + (type === 'income' ? 'is-active' : '') + '">收入</button>' +
      '</div>';
  }

  function categoryOptionsHTML(type, selectedId) {
    return Store.orderedCategories(type).map((category) =>
      '<button class="cat-opt ' + (category.id === selectedId ? 'is-selected' : '') + '" type="button" data-category="' + esc(category.id) +
      '" data-category-id="' + esc(category.id) + '">' +
      categoryIconStyle(category) +
      '<span class="cat-name">' + esc(category.name) + '</span></button>'
    ).join('');
  }

  function accountPickerSheet(currentId, onSelect) {
    const balances = Store.accountBalances();
    const rows = Store.get().accounts.map((account) => {
      const meta = ACCOUNT_TYPES[account.type] || ACCOUNT_TYPES.other;
      return '<button class="picker-row" type="button" data-account-id="' + esc(account.id) + '">' +
        accountIconHTML(account) +
        '<span class="picker-name">' + esc(account.name) + '<span class="picker-balance"> · ' + esc(meta.label) + '</span></span>' +
        '<span class="picker-balance">' + money(balances.get(account.id) || 0) + '</span>' +
        '<span class="picker-check" style="' + (account.id === currentId ? '' : 'visibility:hidden') + '">' + icon('check') + '</span></button>';
    }).join('');
    const sheet = openSheet({
      title: '选择账户',
      body: '<div class="picker-list">' + (rows || '<div class="inline-empty">还没有账户</div>') + '</div>'
    });
    sheet.panel.querySelectorAll('[data-account-id]').forEach((row) => {
      row.addEventListener('click', () => {
        const account = Store.findAccount(row.dataset.accountId);
        if (account && onSelect) onSelect(account);
        sheet.close();
      });
    });
  }

  function openTransactionSheet(txId) {
    const data = Store.get();
    const existing = txId ? data.transactions.find((tx) => tx.id === txId) : null;
    const initialType = existing ? existing.type : 'expense';
    const firstCategory = Store.orderedCategories(initialType)[0];
    const firstAccount = data.accounts[0];
    if (!firstCategory) {
      toast('请先在设置里添加分类');
      return;
    }
    if (!firstAccount) {
      toast('请先在资产页添加账户');
      return;
    }

    const state = {
      type: initialType,
      amountText: existing ? centsToInput(existing.amount) : '',
      categoryId: existing ? existing.categoryId : firstCategory.id,
      accountId: existing ? existing.accountId : firstAccount.id,
      date: existing ? existing.date : todayKey(),
      note: existing ? existing.note : '',
      saving: false
    };

    const body = '<div class="txn-sheet-body">' +
      '<div class="js-type-seg">' + transactionTypeSegments(state.type) + '</div>' +
      '<div class="amount-display"><span class="amount-currency js-currency">¥</span>' +
      '<span class="amount-value money js-amount" aria-live="polite">0.00</span></div>' +
      '<div class="cat-scroll js-categories"></div>' +
      '<div class="txn-meta-row">' +
      '<button class="meta-pill js-account" type="button" aria-label="选择账户">' + icon('wallet') +
      '<span class="js-account-label">' + esc(firstAccount.name) + '</span></button>' +
      '<label class="meta-pill date-pill">' + icon('calendar') + '<span class="js-date-label">' + esc(shortDate(state.date)) + '</span>' +
      '<input id="txn-date" type="date" value="' + esc(state.date) + '" aria-label="选择日期"></label>' +
      '<div class="field field-compact note-field"><input class="note-input" id="txn-note" type="text" maxlength="60" autocomplete="off" value="' +
      esc(state.note) + '" aria-label="备注"><label class="field-label" for="txn-note">备注</label></div>' +
      '</div>' +
      '<div class="keypad" role="group" aria-label="数字键盘">' +
      [1, 2, 3].map((n) => '<button class="key" type="button" data-key="' + n + '">' + n + '</button>').join('') +
      '<button class="key key-del" type="button" data-key="del" aria-label="删除一位">' + icon('chevron-left') + '</button>' +
      [4, 5, 6].map((n) => '<button class="key" type="button" data-key="' + n + '">' + n + '</button>').join('') +
      [7, 8, 9].map((n) => '<button class="key" type="button" data-key="' + n + '">' + n + '</button>').join('') +
      '<button class="key" type="button" data-key=".">.</button>' +
      '<button class="key key-zero" type="button" data-key="0">0</button>' +
      '<button class="key key-done" type="button" data-key="done">' + icon('check') + '<span>完成</span></button>' +
      '</div>' +
      '</div>';

    const sheet = openSheet({
      title: existing ? '编辑记录' : '记一笔',
      className: 'txn-sheet',
      body: body
    });
    const panel = sheet.panel;
    const typeSeg = panel.querySelector('.js-type-seg');
    const categoriesEl = panel.querySelector('.js-categories');
    const amountEl = panel.querySelector('.js-amount');
    const currencyEl = panel.querySelector('.js-currency');
    const accountLabel = panel.querySelector('.js-account-label');
    const dateLabel = panel.querySelector('.js-date-label');
    const dateInput = panel.querySelector('#txn-date');
    const noteInput = panel.querySelector('#txn-note');
    const keypad = panel.querySelector('.keypad');

    function paintAmount() {
      amountEl.textContent = state.amountText || '0.00';
      amountEl.classList.toggle('is-empty', !state.amountText);
      amountEl.classList.toggle('income', state.type === 'income');
    }

    function paintCategories() {
      categoriesEl.innerHTML = categoryOptionsHTML(state.type, state.categoryId);
    }

    function paintType() {
      typeSeg.innerHTML = transactionTypeSegments(state.type);
      initSegments(typeSeg, true);
      typeSeg.querySelectorAll('[data-type]').forEach((button) => {
        button.addEventListener('click', () => {
          if (state.type === button.dataset.type) return;
          state.type = button.dataset.type;
          const category = Store.orderedCategories(state.type)[0];
          state.categoryId = category ? category.id : '';
          paintType();
          paintCategories();
          paintAmount();
        });
      });
    }

    function setCategory(id) {
      const category = Store.findCategory(id);
      if (!category || category.type !== state.type) return;
      state.categoryId = id;
      categoriesEl.querySelectorAll('[data-category]').forEach((button) => {
        button.classList.toggle('is-selected', button.dataset.category === id);
      });
    }

    function updateAccount(id) {
      const account = Store.findAccount(id);
      if (!account) return;
      state.accountId = account.id;
      accountLabel.textContent = account.name;
    }

    function updateDate(value) {
      state.date = value || todayKey();
      dateLabel.textContent = shortDate(state.date);
    }

    function handleKey(key) {
      if (key === 'done') {
        save();
        return;
      }
      if (key === 'del') {
        state.amountText = state.amountText.slice(0, -1);
        paintAmount();
        return;
      }
      if (key === '.') {
        if (!state.amountText) state.amountText = '0.';
        else if (state.amountText.indexOf('.') < 0) state.amountText += '.';
        paintAmount();
        return;
      }
      const pieces = state.amountText.split('.');
      if (pieces[1] !== undefined && pieces[1].length >= 2) return;
      if (pieces[1] === undefined && pieces[0].length >= 7) return;
      if (state.amountText === '0') state.amountText = '';
      state.amountText += key;
      paintAmount();
    }

    function save() {
      if (state.saving) return;
      const cents = parseAmountToCents(state.amountText);
      if (!cents) {
        toast('请输入金额');
        amountEl.animate(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }],
          { duration: 220, easing: 'ease-out' }
        );
        return;
      }
      const category = Store.findCategory(state.categoryId);
      if (!category || category.type !== state.type) {
        toast('请选择分类');
        return;
      }
      state.saving = true;
      const payload = {
        type: state.type,
        amount: cents,
        categoryId: state.categoryId,
        accountId: state.accountId,
        date: state.date,
        note: noteInput.value.trim()
      };
      try {
        appState.ledgerMonth = monthStart(parseDateKey(payload.date));
        if (existing) {
          Store.updateTransaction(existing.id, payload);
          sheet.close();
          toast('记录已更新');
        } else {
          const created = Store.addTransaction(payload);
          appState.highlightId = created.id;
          render();
          sheet.close();
          toast('已记下 ' + moneySign(created.type, created.amount));
          window.setTimeout(() => {
            const row = document.querySelector('.txn-main.is-new');
            if (row) row.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }, 260);
          window.setTimeout(() => {
            if (appState.highlightId === created.id) {
              appState.highlightId = null;
              const row = document.querySelector('.txn-main.is-new');
              if (row) row.classList.remove('is-new');
            }
          }, 1700);
        }
      } catch (error) {
        state.saving = false;
        toast(error.message || '保存失败');
      }
    }

    paintAmount();
    paintCategories();
    paintType();
    initCategoryReorder(categoriesEl, () => state.type, '.cat-opt');

    categoriesEl.addEventListener('click', (event) => {
      const button = event.target.closest('[data-category]');
      if (button) setCategory(button.dataset.category);
    });

    panel.querySelector('.js-account').addEventListener('click', () => {
      accountPickerSheet(state.accountId, (account) => updateAccount(account.id));
    });

    dateInput.addEventListener('change', () => updateDate(dateInput.value));

    noteInput.addEventListener('input', () => { state.note = noteInput.value; });

    keypad.addEventListener('click', (event) => {
      const button = event.target.closest('[data-key]');
      if (!button) return;
      handleKey(button.dataset.key);
    });

    panel.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && event.target === noteInput) {
        event.preventDefault();
        save();
      }
    });
  }

  /* ------------------------------------------------------------
     Account form
     ------------------------------------------------------------ */
  function openAccountForm(accountId) {
    const existing = accountId ? Store.findAccount(accountId) : null;
    const state = {
      type: existing ? existing.type : 'cash',
      saving: false
    };
    const typeButtons = ACCOUNT_TYPE_KEYS.map((key) => {
      const meta = ACCOUNT_TYPES[key];
      return '<button class="type-option ' + (state.type === key ? 'is-selected' : '') + '" type="button" data-account-type="' + key + '">' +
        '<span class="type-dot">' + icon(meta.icon) + '</span>' + meta.label + '</button>';
    }).join('');

    const body = '<form id="account-form" novalidate>' +
      '<div class="form-field"><div class="field">' +
      '<input class="text-input" id="account-name" type="text" maxlength="24" autocomplete="off" value="' +
      esc(existing ? existing.name : '') + '"><label class="field-label" for="account-name">账户名称</label></div></div>' +
      '<div class="form-field"><span class="form-label">账户类型</span><div class="type-grid js-account-types">' + typeButtons + '</div></div>' +
      '<div class="form-field"><div class="field field-prefix">' +
      '<span class="field-prefix-mark">¥</span><input id="account-balance" type="text" inputmode="decimal" autocomplete="off" value="' +
      (existing ? centsToInput(existing.initialBalance) : '') + '"><label class="field-label" for="account-balance">初始余额</label></div>' +
      '<p class="sheet-note">账户余额 = 初始余额 + 收入 − 支出</p></div>' +
      '<button class="primary-btn" type="submit">' + (existing ? '保存修改' : '添加账户') + '</button>' +
      (existing ? '<div style="display:flex;justify-content:center;margin-top:8px">' +
        '<button class="text-action danger" type="button" id="account-delete">' + icon('trash') + '删除这个账户</button></div>' : '') +
      '</form>';

    const sheet = openSheet({
      title: existing ? '编辑账户' : '添加账户',
      body: body
    });
    const form = sheet.panel.querySelector('#account-form');
    const typeWrap = sheet.panel.querySelector('.js-account-types');
    const nameInput = sheet.panel.querySelector('#account-name');
    const balanceInput = sheet.panel.querySelector('#account-balance');

    typeWrap.addEventListener('click', (event) => {
      const button = event.target.closest('[data-account-type]');
      if (!button) return;
      state.type = button.dataset.accountType;
      typeWrap.querySelectorAll('[data-account-type]').forEach((item) => {
        item.classList.toggle('is-selected', item.dataset.accountType === state.type);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (state.saving) return;
      const name = nameInput.value.trim();
      if (!name) {
        toast('请输入账户名称');
        nameInput.focus();
        return;
      }
      state.saving = true;
      try {
        if (existing) {
          Store.updateAccount(existing.id, {
            name: name,
            type: state.type,
            initialBalance: parseAmountToCents(balanceInput.value)
          });
          sheet.close();
          toast('账户已更新');
        } else {
          Store.addAccount({
            name: name,
            type: state.type,
            initialBalance: parseAmountToCents(balanceInput.value)
          });
          sheet.close();
          toast('账户已添加');
        }
      } catch (error) {
        state.saving = false;
        toast(error.message || '保存失败');
      }
    });

    const deleteBtn = sheet.panel.querySelector('#account-delete');
    if (deleteBtn && existing) {
      deleteBtn.addEventListener('click', () => {
        const count = Store.get().transactions.filter((tx) => tx.accountId === existing.id).length;
        if (count > 0) {
          noticeDialog('无法删除账户', '「' + existing.name + '」下已有 ' + count + ' 笔记录。\n请先在记录里更换账户，再删除。');
          return;
        }
        confirmAction({
          title: '删除账户？',
          message: '「' + existing.name + '」没有关联记录，删除后不可恢复。',
          confirmText: '删除',
          danger: true
        }).then((ok) => {
          if (!ok) return;
          try {
            Store.deleteAccount(existing.id);
            sheet.close();
            toast('账户已删除');
          } catch (error) {
            toast(error.message || '删除失败');
          }
        });
      });
    }
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 180);
  }

  /* ------------------------------------------------------------
     Category form
     ------------------------------------------------------------ */
  function openCategoryForm(type) {
    const categoryType = type === 'income' ? 'income' : 'expense';
    const state = {
      icon: categoryType === 'income' ? 'briefcase' : 'tag',
      color: categoryType === 'income' ? '#2FA375' : '#E24A34',
      saving: false
    };
    const iconChoices = CATEGORY_ICONS.map((name) => '<button class="icon-choice ' + (name === state.icon ? 'is-selected' : '') +
      '" type="button" data-icon="' + name + '" aria-label="' + name + '">' + renderIcon(name) + '</button>').join('');
    const colorChoices = CATEGORY_COLORS.map((color) => '<button class="color-choice ' + (color === state.color ? 'is-selected' : '') +
      '" type="button" data-color="' + color + '" style="--c:' + color + '" aria-label="颜色 ' + color + '">' + icon('check') + '</button>').join('');

    const body = '<form id="category-form" novalidate>' +
      '<div class="form-field"><div class="field">' +
      '<input class="text-input" id="category-name" type="text" maxlength="12" autocomplete="off" value="">' +
      '<label class="field-label" for="category-name">分类名称</label></div></div>' +
      '<div class="form-field"><span class="form-label">图标</span><div class="icon-grid js-icons">' + iconChoices + '</div></div>' +
      '<div class="form-field"><span class="form-label">颜色</span><div class="color-grid js-colors">' + colorChoices + '</div></div>' +
      '<button class="primary-btn" type="submit">添加' + (categoryType === 'income' ? '收入' : '支出') + '分类</button>' +
      '</form>';

    const sheet = openSheet({
      title: '新增' + (categoryType === 'income' ? '收入' : '支出') + '分类',
      body: body
    });
    const form = sheet.panel.querySelector('#category-form');
    const nameInput = sheet.panel.querySelector('#category-name');
    const icons = sheet.panel.querySelector('.js-icons');
    const colors = sheet.panel.querySelector('.js-colors');

    icons.addEventListener('click', (event) => {
      const button = event.target.closest('[data-icon]');
      if (!button) return;
      state.icon = button.dataset.icon;
      icons.querySelectorAll('[data-icon]').forEach((item) => item.classList.toggle('is-selected', item.dataset.icon === state.icon));
    });
    colors.addEventListener('click', (event) => {
      const button = event.target.closest('[data-color]');
      if (!button) return;
      state.color = button.dataset.color;
      colors.querySelectorAll('[data-color]').forEach((item) => item.classList.toggle('is-selected', item.dataset.color === state.color));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (state.saving) return;
      const name = nameInput.value.trim();
      if (!name) {
        toast('请输入分类名称');
        nameInput.focus();
        return;
      }
      state.saving = true;
      try {
        Store.addCategory({ type: categoryType, name: name, icon: state.icon, color: state.color });
        sheet.close();
        toast('分类已添加');
      } catch (error) {
        state.saving = false;
        toast(error.message || '添加失败');
      }
    });
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 180);
  }

  /* ------------------------------------------------------------
     Debt form & detail
     ------------------------------------------------------------ */
  function openDebtForm() {
    const state = {
      direction: DEBT_META[appState.debtsSeg] ? appState.debtsSeg : 'lend',
      settled: false,
      saving: false
    };
    const dirButtons = Object.keys(DEBT_META).map((key) => '<button type="button" class="' +
      (state.direction === key ? 'is-active' : '') + '" data-debt-direction="' + key + '">' +
      DEBT_META[key].label + '</button>').join('');

    const body = '<form id="debt-form" novalidate>' +
      '<div class="form-field"><span class="form-label">方向</span><div class="segmented lg js-debt-dir" data-seg="debt-dir" role="tablist" aria-label="借贷方向">' +
      segmentedThumbHTML() + dirButtons + '</div></div>' +
      '<div class="form-field"><div class="field">' +
      '<input class="text-input" id="debt-person" type="text" maxlength="40" autocomplete="off">' +
      '<label class="field-label" for="debt-person">对方</label></div></div>' +
      '<div class="form-field"><div class="field field-prefix">' +
      '<span class="field-prefix-mark">¥</span><input id="debt-amount" type="text" inputmode="decimal" autocomplete="off">' +
      '<label class="field-label" for="debt-amount">金额</label></div></div>' +
      '<div class="form-field"><label class="form-label" for="debt-date">日期</label>' +
      '<input class="text-input" id="debt-date" type="date" value="' + todayKey() + '"></div>' +
      '<div class="form-field"><div class="field">' +
      '<input class="text-input" id="debt-note" type="text" maxlength="120" autocomplete="off">' +
      '<label class="field-label" for="debt-note">备注（选填）</label></div></div>' +
      '<div class="switch-row"><span class="switch-copy">已经结清<small>结清后不计入净资产</small></span>' +
      '<button class="switch" type="button" role="switch" aria-checked="false" aria-label="已经结清"></button></div>' +
      '<button class="primary-btn" type="submit" style="margin-top:10px">保存记录</button>' +
      '</form>';

    const sheet = openSheet({
      title: '记一笔' + DEBT_META[state.direction].label,
      subtitle: '借出加资产，借入减资产',
      body: body
    });
    const form = sheet.panel.querySelector('#debt-form');
    const dirWrap = sheet.panel.querySelector('.js-debt-dir');
    const personInput = sheet.panel.querySelector('#debt-person');
    const amountInput = sheet.panel.querySelector('#debt-amount');
    const dateInput = sheet.panel.querySelector('#debt-date');
    const noteInput = sheet.panel.querySelector('#debt-note');
    const switchBtn = sheet.panel.querySelector('.switch');

    dirWrap.addEventListener('click', (event) => {
      const button = event.target.closest('[data-debt-direction]');
      if (!button) return;
      state.direction = button.dataset.debtDirection;
      dirWrap.querySelectorAll('[data-debt-direction]').forEach((item) => {
        item.classList.toggle('is-active', item.dataset.debtDirection === state.direction);
      });
      sheet.panel.querySelector('.sheet-title').textContent = '记一笔' + DEBT_META[state.direction].label;
    });

    switchBtn.addEventListener('click', () => {
      state.settled = !state.settled;
      switchBtn.setAttribute('aria-checked', state.settled ? 'true' : 'false');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (state.saving) return;
      const person = personInput.value.trim();
      const cents = parseAmountToCents(amountInput.value);
      if (!person) {
        toast('请输入对方名称');
        personInput.focus();
        return;
      }
      if (!cents) {
        toast('请输入金额');
        amountInput.focus();
        return;
      }
      state.saving = true;
      try {
        Store.addDebt({
          direction: state.direction,
          counterparty: person,
          amount: cents,
          date: dateInput.value || todayKey(),
          note: noteInput.value.trim(),
          settled: state.settled
        });
        appState.debtsSeg = state.direction;
        sheet.close();
        toast('记录已保存');
      } catch (error) {
        state.saving = false;
        toast(error.message || '保存失败');
      }
    });
    window.setTimeout(() => personInput.focus({ preventScroll: true }), 180);
  }

  function openDebtDetail(id) {
    const debt = Store.get().debts.find((item) => item.id === id);
    if (!debt) return;
    const meta = DEBT_META[debt.direction];
    const status = debt.settled
      ? (debt.direction === 'reimburse' ? '已报销' : '已结清')
      : (debt.direction === 'reimburse' ? '待报销' : '未结清');
    const body = '<div class="debt-detail">' +
      '<div class="debt-detail-amount"><strong>' + money(debt.amount) + '</strong>' +
      '<span>' + meta.label + ' · ' + status + '</span></div>' +
      '<div class="detail-list">' +
      '<div class="detail-line"><span>对方</span><b>' + esc(debt.counterparty) + '</b></div>' +
      '<div class="detail-line"><span>日期</span><b>' + esc(longDate(debt.date)) + '</b></div>' +
      '<div class="detail-line"><span>备注</span><b>' + esc(debt.note || '—') + '</b></div>' +
      '<div class="detail-line"><span>状态</span><b class="' + (debt.settled ? 'income-text' : 'expense-text') + '">' + status + '</b></div>' +
      '</div>' +
      '<div class="form-actions"><button class="primary-btn ' + (debt.settled ? 'ghost' : '') + '" type="button" id="debt-toggle">' +
      (debt.settled ? '标记为未结清' : debt.direction === 'reimburse' ? '标记为已报销' : '标记为已结清') + '</button></div>' +
      '<div style="display:flex;justify-content:center;margin-top:8px"><button class="text-action danger" type="button" id="debt-delete">' +
      icon('trash') + '删除这条记录</button></div>' +
      '</div>';

    const sheet = openSheet({ title: '记录详情', body: body });
    sheet.panel.querySelector('#debt-toggle').addEventListener('click', () => {
      try {
        Store.toggleDebt(debt.id);
        sheet.close();
        toast(debt.settled ? '已标记为未结清' : '已标记为已结清');
      } catch (error) {
        toast(error.message || '操作失败');
      }
    });
    sheet.panel.querySelector('#debt-delete').addEventListener('click', () => {
      confirmAction({
        title: '删除这条记录？',
        message: debt.counterparty + ' · ' + money(debt.amount) + '\n删除后不可恢复。',
        confirmText: '删除',
        danger: true
      }).then((ok) => {
        if (!ok) return;
        try {
          Store.deleteDebt(debt.id);
          sheet.close();
          toast('记录已删除');
        } catch (error) {
          toast(error.message || '删除失败');
        }
      });
    });
  }

  /* ------------------------------------------------------------
     Search
     ------------------------------------------------------------ */
  function openSearchSheet() {
    const body = '<div class="search-bar">' + icon('search') +
      '<div class="field search-field"><input id="search-input" type="search" autocomplete="off" aria-label="搜索记录">' +
      '<label class="field-label" for="search-input">搜索</label></div></div>' +
      '<div id="search-results"></div>';
    const sheet = openSheet({ title: '搜索', body: body });
    const input = sheet.panel.querySelector('#search-input');
    const results = sheet.panel.querySelector('#search-results');

    function resultRow(tx) {
      const category = Store.findCategory(tx.categoryId);
      const account = Store.findAccount(tx.accountId);
      const second = [relativeDay(tx.date), tx.note || account.name].filter(Boolean).join(' · ');
      return '<button class="search-result" type="button" data-id="' + esc(tx.id) + '">' +
        categoryIconStyle(category, 'sm') +
        '<span class="txn-info"><span class="txn-name">' + esc(category ? category.name : '未分类') + '</span>' +
        '<span class="txn-note">' + esc(second) + '</span></span>' +
        '<span class="txn-amount ' + (tx.type === 'income' ? 'income' : '') + '">' + moneySign(tx.type, tx.amount) + '</span></button>';
    }

    function paint() {
      const query = input.value.trim().toLowerCase();
      const all = Store.get().transactions.slice().sort(compareTransactions);
      let filtered;
      if (!query) {
        filtered = all.slice(0, 20);
      } else {
        filtered = all.filter((tx) => {
          const category = Store.findCategory(tx.categoryId);
          const account = Store.findAccount(tx.accountId);
          const haystack = [
            tx.note,
            category ? category.name : '',
            account ? account.name : '',
            tx.date
          ].join(' ').toLowerCase();
          return haystack.indexOf(query) >= 0;
        });
      }
      if (!filtered.length) {
        results.innerHTML = '<div class="inline-empty">' +
          (query ? '没有找到匹配的记录' : '还没有任何记录') + '</div>';
        return;
      }
      results.innerHTML = '<div class="section-label" style="margin-top:4px"><span>' +
        (query ? '找到 ' + filtered.length + ' 笔' : '最近记录') + '</span></div>' +
        '<div class="' + (query ? 'search-list' : '') + '">' + filtered.map(resultRow).join('') + '</div>';
      results.querySelectorAll('[data-id]').forEach((row) => {
        row.addEventListener('click', () => {
          const txId = row.dataset.id;
          sheet.close();
          window.setTimeout(() => openTransactionSheet(txId), 100);
        });
      });
    }

    input.addEventListener('input', paint);
    paint();
    window.setTimeout(() => input.focus({ preventScroll: true }), 220);
  }

  /* ------------------------------------------------------------
     Backup, import, clear
     ------------------------------------------------------------ */
  function exportBackup() {
    try {
      const json = Store.exportJSON();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'icost-backup-' + todayKey() + '.json';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast('备份已导出');
    } catch (error) {
      toast(error.message || '导出失败');
    }
  }

  function importBackup() {
    if (appState.lastImportInput) {
      appState.lastImportInput.remove();
      appState.lastImportInput = null;
    }
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.id = 'import-file-input';
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    input.style.width = '1px';
    input.style.height = '1px';
    document.body.appendChild(input);
    appState.lastImportInput = input;

    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        let preview;
        try {
          preview = Store.previewImport(text);
        } catch (error) {
          toast(error.message || '备份文件无法识别');
          return;
        }
        const meta = preview.meta;
        const exported = meta.exportedAt ? new Date(meta.exportedAt).toLocaleString('zh-CN') : '未知时间';
        confirmAction({
          title: '导入并覆盖数据？',
          message: '备份导出时间：' + exported + '\n包含 ' + meta.transactions + ' 笔记录、' + meta.accounts +
            ' 个账户、' + meta.categories + ' 个分类、' + meta.debts + ' 条借贷。\n\n当前所有数据将被覆盖。',
          confirmText: '导入并覆盖',
          danger: true
        }).then((ok) => {
          if (!ok) return;
          try {
            Store.importJSON(text);
            appState.ledgerMonth = monthStart(new Date());
            appState.statsAnchor = new Date();
            appState.calendarMonth = monthStart(new Date());
            appState.calendarSelected = todayKey();
            toast('备份已还原');
          } catch (error) {
            toast(error.message || '导入失败');
          }
        });
      };
      reader.onerror = () => toast('读取文件失败');
      reader.readAsText(file);
      input.value = '';
    });

    input.click();
  }

  function clearAllData() {
    confirmAction({
      title: '清空全部数据？',
      message: '这会删除所有流水、账户、分类、借贷和预算，恢复到首次打开的状态。\n此操作不可撤销，建议先导出备份。',
      confirmText: '清空',
      keyword: '确认',
      hint: '请输入「确认」两个字',
      danger: true
    }).then((ok) => {
      if (!ok) return;
      try {
        Store.clearAll();
        appState.ledgerMonth = monthStart(new Date());
        appState.statsAnchor = new Date();
        appState.calendarMonth = monthStart(new Date());
        appState.calendarSelected = todayKey();
        appState.highlightId = null;
        toast('已清空全部数据');
      } catch (error) {
        toast(error.message || '清空失败');
      }
    });
  }

  /* ------------------------------------------------------------
     Actions
     ------------------------------------------------------------ */
  function shiftStats(direction) {
    if (appState.statsPeriod === 'all') return;
    if (appState.statsPeriod === 'week') {
      appState.statsAnchor = addDays(appState.statsAnchor, direction * 7);
    } else if (appState.statsPeriod === 'month') {
      appState.statsAnchor = addMonths(monthStart(appState.statsAnchor), direction);
    } else {
      appState.statsAnchor = new Date(appState.statsAnchor.getFullYear() + direction, 0, 1, 12);
    }
    render();
  }

  function deleteCategoryFlow(id) {
    const category = Store.findCategory(id);
    if (!category) return;
    if (id.endsWith('other')) {
      noticeDialog('无法删除分类', '「其他」是兜底分类，不能删除。可以改名，但需要保留它。');
      return;
    }
    const count = Store.get().transactions.filter((tx) => tx.categoryId === id).length;
    const message = count
      ? '该分类下有 ' + count + ' 笔记录，删除后归入其他。\n分类删除后不可恢复。'
      : '该分类下没有记录，删除后不可恢复。';
    confirmAction({
      title: '删除「' + category.name + '」？',
      message: message,
      confirmText: '删除',
      danger: true
    }).then((ok) => {
      if (!ok) return;
      try {
        const result = Store.deleteCategory(id);
        toast('分类已删除' + (result.reassigned ? '，' + result.reassigned + ' 笔记录已归入其他' : ''));
      } catch (error) {
        toast(error.message || '删除失败');
      }
    });
  }

  function submitBudget() {
    const form = document.getElementById('budget-form');
    const input = document.getElementById('budget-input');
    if (!form || !input) return;
    const raw = input.value.trim();
    const cents = raw ? parseAmountToCents(raw) : 0;
    if (raw && !cents) {
      toast('请输入有效的预算金额');
      input.focus();
      return;
    }
    try {
      Store.setBudget(cents);
      toast(cents ? '月度预算已保存' : '已取消月度预算');
    } catch (error) {
      toast(error.message || '保存失败');
    }
  }

  function bindBudgetForm() {
    const form = document.getElementById('budget-form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        submitBudget();
      });
    }
  }

  const actions = {
    'ledger-prev': () => {
      appState.ledgerMonth = addMonths(appState.ledgerMonth, -1);
      render();
    },
    'ledger-next': () => {
      appState.ledgerMonth = addMonths(appState.ledgerMonth, 1);
      render();
    },
    'ledger-today': () => {
      appState.ledgerMonth = monthStart(new Date());
      render();
      toast('已回到本月');
    },
    'open-calendar': () => nav('#/calendar'),
    'open-budget': () => nav('#/budget'),
    'home-assets': () => nav('#/assets'),
    'home-expense': () => nav('#/ledger'),
    'home-all': () => nav('#/ledger'),
    'open-search': () => openSearchSheet(),
    'open-settings': () => nav('#/settings'),
    'set-theme': (el) => {
      const theme = el.dataset.themeValue === 'dark' ? 'dark' : 'light';
      if (Store.get().settings.theme === theme) return;
      try {
        Store.setSettings({ theme: theme });
        toast(theme === 'dark' ? '已切换为深色' : '已切换为浅色');
      } catch (error) {
        toast(error.message || '主题切换失败');
      }
    },
    'open-debts': (el) => {
      const seg = el.dataset.seg || 'lend';
      appState.debtsSeg = seg;
      nav('#/debts?seg=' + seg);
    },
    'debt-seg': (el) => {
      const seg = el.dataset.seg;
      if (!DEBT_META[seg]) return;
      appState.debtsSeg = seg;
      if (history.replaceState) history.replaceState(null, '', '#/debts?seg=' + seg);
      else location.hash = '#/debts?seg=' + seg;
      render();
    },
    'add-debt': () => openDebtForm(),
    'open-debt': (el) => openDebtDetail(el.dataset.id),
    'stats-period': (el) => {
      appState.statsPeriod = el.dataset.period || 'month';
      render();
    },
    'stats-prev': () => shiftStats(-1),
    'stats-next': () => shiftStats(1),
    'stats-today': () => {
      appState.statsAnchor = new Date();
      render();
      toast('已回到今天');
    },
    'calendar-prev': () => {
      appState.calendarMonth = addMonths(appState.calendarMonth, -1);
      ensureCalendarSelection();
      render();
    },
    'calendar-next': () => {
      appState.calendarMonth = addMonths(appState.calendarMonth, 1);
      ensureCalendarSelection();
      render();
    },
    'calendar-today': () => {
      appState.calendarMonth = monthStart(new Date());
      appState.calendarSelected = todayKey();
      render();
      toast('已回到今天');
    },
    'calendar-select': (el) => {
      appState.calendarSelected = el.dataset.date;
      render();
      window.setTimeout(() => {
        const detail = document.querySelector('.cal-detail');
        if (detail) detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }, 60);
    },
    'toggle-net-worth': () => {
      appState.hideNetWorth = !appState.hideNetWorth;
      render();
    },
    'add-account': () => openAccountForm(),
    'edit-account': (el) => openAccountForm(el.dataset.id),
    'add-category': (el) => openCategoryForm(el.dataset.type),
    'delete-category': (el) => deleteCategoryFlow(el.dataset.id),
    'edit-txn': (el) => openTransactionSheet(el.dataset.id),
    'export-data': () => exportBackup(),
    'import-data': () => importBackup(),
    'clear-data': () => clearAllData(),
    'quick-budget': (el) => {
      const value = Number(el.dataset.value || 0);
      const input = document.getElementById('budget-input');
      if (!input) return;
      input.value = String(value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const form = document.getElementById('budget-form');
      if (form && form.requestSubmit) form.requestSubmit();
      else submitBudget();
    },
    'back-ledger': () => nav('#/ledger'),
    'back-assets': () => nav('#/assets')
  };

  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (!el || !document.documentElement.contains(el)) return;
    const action = actions[el.dataset.action];
    if (!action) return;
    event.preventDefault();
    action(el, event);
  });

  tabbarEl.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => nav(button.dataset.nav));
  });

  fabEl.addEventListener('click', () => openTransactionSheet());

  /* ------------------------------------------------------------
     Router & render
     ------------------------------------------------------------ */
  function parseRoute() {
    let raw = location.hash.replace(/^#\/?/, '');
    if (!raw) raw = 'home';
    const questionIndex = raw.indexOf('?');
    const path = (questionIndex >= 0 ? raw.slice(0, questionIndex) : raw).replace(/\/+$/, '') || 'home';
    const query = new URLSearchParams(questionIndex >= 0 ? raw.slice(questionIndex + 1) : '');
    const allowed = ['home', 'ledger', 'assets', 'stats', 'calendar', 'budget', 'debts', 'settings'];
    return { name: allowed.indexOf(path) >= 0 ? path : 'home', query: query };
  }

  const TAB_FOR_ROUTE = {
    home: '#/home',
    ledger: '#/ledger',
    calendar: '#/ledger',
    budget: '#/ledger',
    assets: '#/assets',
    debts: '#/assets',
    stats: '#/stats',
    settings: '#/settings'
  };

  const PAGE_TITLES = {
    home: '首页',
    ledger: '账本',
    assets: '资产',
    stats: '统计',
    calendar: '收支日历',
    budget: '预算',
    debts: '借贷 / 报销',
    settings: '设置'
  };

  let lastActiveTab = null;

  /* Measured in rAF; only width/transform are written on the
     absolutely-positioned highlight, never layout-affecting siblings. */
  function updateTabHighlight(animate) {
    if (tabHighlightRaf) window.cancelAnimationFrame(tabHighlightRaf);
    tabHighlightRaf = window.requestAnimationFrame(() => {
      tabHighlightRaf = 0;
      const active = tabbarEl.querySelector('.tab-btn.is-active');
      const highlight = tabbarEl.querySelector('.tab-highlight');
      if (!active || !highlight) return;
      const tab = active.dataset.nav;
      const changed = tab !== lastActiveTab;
      const navRect = tabbarEl.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      const border = parseFloat(window.getComputedStyle(tabbarEl).borderLeftWidth) || 0;
      const x = rect.left - navRect.left - border + 4;
      highlight.style.width = Math.max(0, rect.width - 8) + 'px';
      highlight.style.setProperty('--hl-x', x + 'px');
      if (!changed) {
        lastActiveTab = tab;
        return;
      }
      if (lastActiveTab === null || animate === false) {
        highlight.classList.add('is-instant');
        window.requestAnimationFrame(() => highlight.classList.remove('is-instant'));
      }
      lastActiveTab = tab;
    });
  }

  function pageHTML(route) {
    if (route.name === 'home') return homePage();
    if (route.name === 'assets') return assetsPage();
    if (route.name === 'stats') return statsPage();
    if (route.name === 'calendar') return calendarPage();
    if (route.name === 'budget') return budgetPage();
    if (route.name === 'debts') return debtsPage(route);
    if (route.name === 'settings') return settingsPage();
    return ledgerPage();
  }

  function render() {
    applyTheme();
    const route = parseRoute();
    appState.currentRoute = route.name;

    const html = pageHTML(route);
    const slot = getPageSlot(route.name);
    const previous = viewEl.querySelector('.page-slot.is-active');
    const samePage = previous === slot;

    if (previous && !samePage) pageScrollTops.set(previous.dataset.page, previous.scrollTop);
    const restoreTop = samePage ? slot.scrollTop : (pageScrollTops.get(route.name) || 0);

    slot.innerHTML = html;

    if (previous && !samePage) {
      previous.classList.remove('is-active');
      previous.setAttribute('aria-hidden', 'true');
      previous.inert = true;
    }

    slot.classList.add('is-active');
    slot.removeAttribute('aria-hidden');
    slot.inert = false;

    if (samePage || activeRouteName === null) {
      slot.scrollTop = restoreTop;
    } else {
      // Wait until the active class has made the page visible, then restore
      // the scroll position without forcing a synchronous layout mid-switch.
      window.requestAnimationFrame(() => {
        if (slot.classList.contains('is-active')) slot.scrollTop = restoreTop;
      });
    }

    if (activeRouteName === null) {
      slot.classList.add('is-instant');
      window.requestAnimationFrame(() => slot.classList.remove('is-instant'));
    }
    activeRouteName = route.name;

    document.title = PAGE_TITLES[route.name] + ' · iCost';

    const activeTab = TAB_FOR_ROUTE[route.name] || '#/home';
    tabbarEl.querySelectorAll('[data-nav]').forEach((button) => {
      const active = button.dataset.nav === activeTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-current', active ? 'page' : 'false');
    });
    fabEl.hidden = route.name !== 'ledger';
    updateTabHighlight(true);
    syncFloatFields(viewEl);
    initSegments(slot, true);

    if (route.name === 'ledger') bindSwipeRows();
    if (route.name === 'budget') bindBudgetForm();
    if (route.name === 'settings') {
      slot.querySelectorAll('.settings-card').forEach((card) => {
        const row = card.querySelector('.category-row');
        if (row) initCategoryReorder(card, () => row.dataset.categoryType, '.category-row');
      });
    }
  }

  window.addEventListener('hashchange', () => {
    closeAllSheets();
    render();
  });

  Store.subscribe(() => render());

  if (!location.hash) {
    try { history.replaceState(null, '', '#/home'); } catch (error) { location.hash = '#/home'; }
  }
  ['home', 'ledger', 'assets', 'stats', 'calendar', 'budget', 'debts', 'settings'].forEach(getPageSlot);
  render();

  if (Store.getLoadWarning()) {
    window.setTimeout(() => toast(Store.getLoadWarning()), 500);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncViewport();
  });

  /* Service worker: helpful when hosted, silent when file:// or unsupported. */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline cache is a bonus, never a blocker */ });
    });
  }

})();
