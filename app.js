(() => {
'use strict';
/* Gộp đề gốc + bộ ôn tập thành MỘT ngân hàng câu hỏi (bỏ câu trùng nội dung), mỗi câu thuộc một chủ đề. */
const TOP = window.TOPICS || [];
const Q = (() => {
  const norm = t => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), seen = new Set();
  const dup = new Set(window.DUP_IDS || []);
  return window.QUESTIONS.concat(window.REVIEW_Q || []).filter(q => { if (dup.has(q.id)) return false; const k = norm(q.q) + '|' + q.opts.map(o => norm(o.t)).sort().join('|'); if (seen.has(k)) return false; seen.add(k); return true; });
})();
const BY = Object.fromEntries(Q.map(q => [q.id, q]));
/* Độ khó ước lượng (không có sẵn trong dữ liệu): nhiều đáp án, có code, đề/đáp án dài, câu phủ định → khó hơn. */
const DIFF = (() => {
  const raw = q => {
    let d = 0;
    if (q.multi) d += 2 + q.ans.length * 0.3;
    if (/\n/.test(q.q) && /[;{}<>$=]/.test(q.q)) d += 2;
    d += Math.min(2, q.q.length / 150);
    d += Math.min(1.5, Math.max(...q.opts.map(o => o.t.length)) / 80);
    if (/\b(KHÔNG|SAI|NGOẠI TRỪ|không đúng)\b/i.test(q.q)) d += 1;
    if (q.img) d += 0.5;
    return d;
  };
  const sc = Q.map(q => [q.id, raw(q)]), v = sc.map(x => x[1]).sort((a, b) => a - b);
  const t1 = v[Math.floor(v.length / 3)], t2 = v[Math.floor(v.length * 2 / 3)], m = {};
  sc.forEach(([id, x]) => { m[id] = { s: x, l: x <= t1 ? 1 : x <= t2 ? 2 : 3 }; });
  return m;
})();
const LV = { 1: ['Dễ', 'ok'], 2: ['Trung bình', 'warn'], 3: ['Khó', 'bad'] };
const byDiff = ids => ids.map((id, i) => [id, i]).sort((a, b) => DIFF[a[0]].s - DIFF[b[0]].s || a[1] - b[1]).map(x => x[0]);
const topicOf = k => TOP.find(t => t.k === k);
const inTopic = k => Q.filter(q => q.topic === k);
const CRS = window.COURSE, KEY = CRS.key;
const LET = 'ABCDEFGH';
const APP_NAME = CRS.app;
const COURSE = CRS.name;

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  book: '<path d="M4 4h10a4 4 0 014 4v12H8a4 4 0 01-4-4z"/><path d="M4 16a4 4 0 014-4h10"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0118 9.5a4 4 0 01-.5 8.5z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5h.01"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  dl: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16"/>',
  ul: '<path d="M12 15V3m0 0L8 7m4-4l4 4M4 20h16"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
  refresh: '<path d="M20 11a8 8 0 10-2.3 6M20 4v7h-7"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  graduate: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>'
};
const ic = (n, s) => `<svg viewBox="0 0 24 24"${s ? ` style="width:${s}px;height:${s}px"` : ''}>${P[n]}</svg>`;

/* ---------- state ---------- */
const DEF = () => ({ stats: {}, flags: {}, history: [], session: null,
  settings: { theme: 'auto', shuffle: true, examCount: 50, examMin: 60, pass: 5, sound: true, step: 15, examSort: true, examBal: true, strict: true } });
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && typeof d === 'object') { const b = DEF(); return { ...b, ...d, settings: { ...b.settings, ...(d.settings || {}) } }; }
  } catch (e) {}
  return DEF();
}
let S = load();
let memoryOnly = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { if (!memoryOnly) { memoryOnly = true; toast('Không lưu được tiến độ (bộ nhớ trình duyệt bị chặn)'); } }
}

/* ---------- utils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(s % 60).padStart(2, '0'); };
const fdate = t => { const d = new Date(t), p = n => String(n).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())}, ${p(d.getDate())}/${p(d.getMonth() + 1)}`; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const plural = (n, w) => `${n} ${w}`;

function toast(m) {
  document.querySelectorAll('.toast').forEach(e => e.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
function modal(html, cls = '') {
  return new Promise(res => {
    const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;
    const close = v => { o.remove(); res(v); };
    o.addEventListener('click', e => { if (e.target === o) close(false); const b = e.target.closest('[data-v]'); if (b) close(b.dataset.v === '1'); });
    o.addEventListener('keydown', e => { if (e.key === 'Escape') close(false); });
    document.body.appendChild(o); (o.querySelector('[data-v="1"]') || o).focus?.();
  });
}
const confirmBox = ({ title, text, ok = 'Xác nhận', danger = false, cancel = 'Huỷ' }) =>
  modal(`<h3>${esc(title)}</h3><p>${text}</p><div class="row"><button class="btn" data-v="0">${cancel}</button><button class="btn ${danger ? 'dng' : 'pri'}" data-v="1">${ok}</button></div>`);

/* ---------- theme ---------- */
const mq = matchMedia('(prefers-color-scheme: dark)');
function theme() {
  const t = S.settings.theme;
  document.documentElement.dataset.theme = t === 'auto' ? (mq.matches ? 'dark' : 'light') : t;
}
mq.addEventListener?.('change', theme);

/* ---------- domain ---------- */
const stat = id => S.stats[id] || { n: 0, c: 0, last: null };
const status = id => { const s = stat(id); return s.n === 0 ? 'new' : s.last ? 'ok' : 'bad'; };
let _ac;
function sfx(kind) {
  if (!S.settings.sound) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.state === 'suspended') _ac.resume();
    const seq = kind === 'ok' ? [[660, 0, .12], [880, .1, .2]] : kind === 'bad' ? [[220, 0, .16], [165, .14, .25]] : [[520, 0, .05]];
    const t0 = _ac.currentTime;
    seq.forEach(([f, d, l]) => {
      const o = _ac.createOscillator(), g = _ac.createGain();
      o.type = kind === 'bad' ? 'sawtooth' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? .08 : .15, t0 + d + .01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + l);
      o.connect(g); g.connect(_ac.destination); o.start(t0 + d); o.stop(t0 + d + l + .02);
    });
  } catch (e) {}
}
function record(id, ok) {
  const s = stat(id); S.stats[id] = { n: s.n + 1, c: s.c + (ok ? 1 : 0), last: ok, ts: Date.now() };
}
const isRight = (q, sel) => same(sel || [], q.ans);
function newSession(type, qids, limitSec = 0) {
  const opts = {};
  qids.forEach(id => { const ks = BY[id].opts.map(o => o.k); opts[id] = S.settings.shuffle ? shuf(ks) : ks; });
  return { id: uid(), type, qids, opts, ans: {}, checked: {}, idx: 0, start: Date.now(), limit: limitSec, finished: false, end: 0 };
}
let TSEL = new Set(); // chủ đề đang chọn (rỗng = tất cả)
const scoped = () => Q.filter(q => !TSEL.size || TSEL.has(q.topic));
function poolFor(f, scope = true) {
  const ids = (scope ? scoped() : Q).map(q => q.id);
  return ids.filter(id => f === 'all' || (f === 'new' && status(id) === 'new') || (f === 'bad' && status(id) === 'bad') ||
    (f === 'ok' && status(id) === 'ok') || (f === 'flag' && S.flags[id]));
}
function counts(scope = true) {
  const L = scope ? scoped() : Q;
  const c = { all: L.length, new: 0, bad: 0, ok: 0, flag: 0 };
  L.forEach(q => { c[status(q.id)]++; if (S.flags[q.id]) c.flag++; });
  return c;
}
function finalize(s) {
  s.finished = true; s.end = Date.now();
  let correct = 0, answered = 0;
  s.qids.forEach(id => {
    const a = s.ans[id] || [], q = BY[id];
    if (a.length) answered++;
    if (isRight(q, a)) correct++;
    if (s.type === 'exam' && a.length) record(id, isRight(q, a));
  });
  s.correct = correct; s.answered = answered;
  s.score = +(correct / s.qids.length * 10).toFixed(2);
  s.pass = S.settings.pass;
  S.history.unshift(s); S.history = S.history.slice(0, 60);
  S.session = null; save();
  return s;
}

/* ---------- routing ---------- */
let tick = null;
const route = () => (location.hash.slice(2) || '').split('/');
function go(h) { if (location.hash === h) render(); else location.hash = h; }
window.addEventListener('hashchange', render);

const NAV = [
  ['', 'home', 'Tổng quan'], ['practice', 'book', 'Luyện tập'], ['topics', 'graduate', 'Chủ đề'], ['exam', 'timer', 'Thi thử'], ['tips', 'bolt', 'Mẹo thi'],
  ['bank', 'list', 'Câu hỏi'], ['history', 'clock', 'Lịch sử'], ['settings', 'cog', 'Cài đặt']
];
function courseSwitch(cls = '') {
  return `<div class="cswitch ${cls}" role="group" aria-label="Chọn môn học">${Object.values(window.COURSES).map(c =>
    `<button class="${c.id === CRS.id ? 'on' : ''}" data-a="course" data-c="${c.id}" ${c.id === CRS.id ? 'aria-current="true"' : ''}>${ic(c.icon, 15)}<span>${c.short}</span></button>`).join('')}</div>`;
}
/* Thanh dưới trên điện thoại: 5 nút, nút giữa mở menu chứa các mục còn lại */
const BAR_L = ['', 'practice'], BAR_R = ['topics', 'exam'];
function bottomBar(active) {
  const nv = h => NAV.find(n => n[0] === h);
  const btn = h => { const [, i, l] = nv(h); return `<button class="bn ${active === h ? 'on' : ''}" data-a="nav" data-h="#/${h}">${ic(i)}<span>${l}</span></button>`; };
  const more = NAV.filter(n => ![...BAR_L, ...BAR_R].includes(n[0])), inMore = more.some(n => n[0] === active), bad = counts(false).bad;
  return `<div class="msheet" id="msheet" hidden><div class="mback" data-a="menu"></div><div class="mpanel" role="menu">
      <div class="mgrid">${more.map(([h, i, l]) => `<button class="mi ${active === h ? 'on' : ''}" data-a="nav" data-h="#/${h}" role="menuitem">${ic(i)}<span>${l}</span>${h === 'bank' && bad ? `<em class="bd">${bad}</em>` : ''}</button>`).join('')}</div></div></div>
    <nav class="bnav" aria-label="Điều hướng chính">${BAR_L.map(btn).join('')}
      <button class="bn mid ${inMore ? 'on' : ''}" data-a="menu" aria-label="Thêm" aria-expanded="false"><b>${ic('menu')}</b><span>Thêm</span></button>
      ${BAR_R.map(btn).join('')}</nav>`;
}
function shell(active, body) {
  const bad = counts(false).bad;
  return `<div class="shell"><nav class="side" aria-label="Điều hướng">
    <div class="brand"><div class="logo">${ic(CRS.icon)}</div><div><b>${APP_NAME}</b><span>${COURSE}</span></div></div>
    ${courseSwitch()}
    ${NAV.map(([h, i, l]) => `<button class="nav-l ${active === h ? 'on' : ''}" data-a="nav" data-h="#/${h}">${ic(i)}<span>${l}</span>${h === 'bank' && bad ? `<em class="bd" style="font-style:normal" title="Câu làm sai">${bad}</em>` : ''}</button>`).join('')}
    <div class="sp"></div><div class="side-foot">${Q.length} câu · lưu tự động trên thiết bị</div></nav>
    <div class="main"><div class="top"><div class="logo">${ic(CRS.icon)}</div><b>${APP_NAME}</b>${courseSwitch('sm')}</div>${body}</div>${bottomBar(active)}</div>`;
}
const page = (t, sub, inner, right = '') =>
  `<div class="page"><div class="ph"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>${inner}</div>`;

function render() {
  clearInterval(tick); tick = null;
  const [r, a] = route();
  const s = S.session;
  document.body.classList.toggle('running', r === 'run');
  strictSync(r === 'run' && !!s && S.settings.strict);
  let html, active = r;
  if (r === 'run') {
    if (!s) return go('#/');
    if (s.type === 'exam' && s.limit && Date.now() - s.start >= s.limit * 1000) { const f = finalize(s); toast('Hết giờ — bài thi đã được nộp tự động'); return go('#/result/' + f.id); }
    $('#app').innerHTML = runView(s); startTimer(s); window.scrollTo(0, 0); return;
  }
  if (r === '') html = shell('', vHome());
  else if (r === 'practice') html = shell('practice', vPractice());
  else if (r === 'topics') html = shell('topics', vTopics());
  else if (r === 'exam') html = shell('exam', vExam());
  else if (r === 'tips') html = shell('tips', vTips());
  else if (r === 'bank') html = shell('bank', vBank());
  else if (r === 'history') html = shell('history', vHistory());
  else if (r === 'settings') html = shell('settings', vSettings());
  else if (r === 'result') { const h = S.history.find(x => x.id === a); if (!h) return go('#/history'); html = shell('history', vResult(h)); active = 'history'; }
  else return go('#/');
  $('#app').innerHTML = html; window.scrollTo(0, 0);
  if (r === 'bank') bankList();
}

/* ---------- views: home ---------- */
function vHome() {
  const c = counts(false), n = Q.length, s = S.session;
  const tot = Object.values(S.stats).reduce((x, y) => ({ n: x.n + y.n, c: x.c + y.c }), { n: 0, c: 0 });
  const acc = tot.n ? Math.round(tot.c / tot.n * 100) : 0;
  const exams = S.history.filter(h => h.type === 'exam');
  const best = exams.length ? Math.max(...exams.map(h => h.score)) : null;
  const seen = n - c.new;
  let hero, heroBtns;
  if (s) {
    const done = s.qids.filter(id => (s.ans[id] || []).length).length;
    hero = `<h2>Bạn đang làm dở ${s.type === 'exam' ? 'một bài thi thử' : 'một phiên luyện tập'}</h2><p>Đã trả lời ${done}/${s.qids.length} câu. Tiếp tục để không mất tiến độ.</p>`;
    heroBtns = `<button class="btn lg" data-a="nav" data-h="#/run">${ic('play')} Tiếp tục</button>`;
  } else {
    hero = `<h2>${seen ? 'Tiếp tục hành trình ôn thi' : 'Chào mừng đến với ' + APP_NAME}</h2>
      <p>${seen ? `Bạn đã học ${seen}/${n} câu với độ chính xác ${acc}%.${c.bad ? ` Còn ${c.bad} câu cần ôn lại.` : ''}` : `Bộ ${n} câu trắc nghiệm môn ${COURSE}. Bắt đầu luyện tập hoặc làm thử một đề thi như thật.`}</p>`;
    heroBtns = `<button class="btn lg" data-a="nav" data-h="#/practice">${ic('book')} Luyện tập</button><button class="btn lg out" data-a="nav" data-h="#/exam">${ic('timer')} Thi thử</button>`;
  }
  const pc = x => n ? x / n * 100 : 0;
  const recent = exams.slice(0, 8).reverse();
  const bars = recent.length
    ? `<div class="bars">${recent.map(h => `<div class="bar" title="${h.score}/10"><b>${h.score}</b><i class="${h.score < h.pass ? 'f' : ''}" style="height:${Math.max(4, h.score * 10)}%"></i><span>${new Date(h.end).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}</span></div>`).join('')}</div>`
    : `<div class="empty">${ic('trophy')}<p>Chưa có bài thi thử nào.<br>Làm một đề để theo dõi điểm số tại đây.</p></div>`;
  const kpi = (i, v, l) => `<div class="card kpi"><div class="ic">${ic(i)}</div><div class="v">${v}</div><div class="l">${l}</div></div>`;
  const act = (cls, i, t, d, h) => `<button class="act" data-a="nav" data-h="${h}"><div class="ic ${cls}">${ic(i)}</div><div><b>${t}</b><span>${d}</span></div></button>`;
  return page('Tổng quan', `Môn ${COURSE} · ${n} câu hỏi`, `
    <div class="grid" style="gap:20px">
      <div class="card hero"><div>${hero}</div><div class="row">${heroBtns}</div></div>
      <div class="grid g4">${kpi('layers', `${seen}<small class="muted" style="font-size:15px;font-weight:500">/${n}</small>`, 'Câu đã học')}${kpi('target', acc + '%', 'Độ chính xác')}${kpi('timer', exams.length, 'Bài thi thử')}${kpi('trophy', best === null ? '—' : best, 'Điểm cao nhất /10')}</div>
      <div class="grid g-main">
        <div class="card"><h2>${ic('layers')} Mức độ nắm vững</h2>
          <div class="seg" role="img" aria-label="Phân bố mức độ nắm vững"><i style="width:${pc(c.ok)}%;background:var(--ok)"></i><i style="width:${pc(c.bad)}%;background:var(--bad)"></i></div>
          <div class="legend"><span><i class="dot" style="background:var(--ok)"></i>Đã nắm <b>${c.ok}</b></span><span><i class="dot" style="background:var(--bad)"></i>Cần ôn lại <b>${c.bad}</b></span><span><i class="dot" style="background:var(--line-2)"></i>Chưa làm <b>${c.new}</b></span></div>
          <div class="row" style="margin-top:18px"><button class="btn sm" data-a="quick" data-f="bad" ${c.bad ? '' : 'disabled'}>${ic('refresh', 15)} Ôn lại câu sai</button><button class="btn sm" data-a="quick" data-f="new" ${c.new ? '' : 'disabled'}>${ic('play', 15)} Học câu mới</button></div></div>
        <div class="card"><h2>${ic('trophy')} Điểm các bài thi gần đây</h2>${bars}</div>
      </div>
      <div class="grid g3">
        ${act('a', 'book', 'Luyện tập', 'Xem đáp án & giải thích ngay sau mỗi câu', '#/practice')}
        ${act('b', 'timer', 'Thi thử', 'Đề ngẫu nhiên, bấm giờ như thi thật', '#/exam')}
        ${act('c', 'bookmark', 'Câu đã đánh dấu', `${c.flag} câu cần xem lại`, '#/bank')}
      </div>
    </div>`);
}

/* ---------- views: practice ---------- */
/* Chia các câu trong phạm vi đã chọn thành các chặng nhỏ, sắp từ dễ đến khó. */
function stepsOf() {
  const ids = byDiff(poolFor(PF)), n = clamp(S.settings.step, 5, 50), k = Math.max(1, Math.round(ids.length / n)), out = [];
  for (let i = 0; i < k; i++) out.push(ids.slice(Math.round(i * ids.length / k), Math.round((i + 1) * ids.length / k)));
  return out.filter(x => x.length);
}
function stepsList() {
  const st = stepsOf(); if (!st.length) return `<div class="empty">${ic('inbox')}<p>Không có câu nào trong phạm vi này.</p></div>`;
  return `<div class="list">${st.map((ids, i) => {
    const done = ids.filter(id => stat(id).n).length, ok = ids.filter(id => status(id) === 'ok').length;
    const lv = Math.round(ids.reduce((a, id) => a + DIFF[id].l, 0) / ids.length), tc = new Set(ids.map(id => BY[id].topic)).size;
    return `<div class="li"><div class="stepno">${i + 1}</div><div class="grow"><b>Chặng ${i + 1}</b> <span class="chip ${LV[lv][1]}">${LV[lv][0]}</span>
      <div class="muted sm">${ids.length} câu · ${tc} chủ đề · đã làm ${done} · nắm ${ok}</div><div class="prog" style="margin-top:6px"><i style="width:${ok / ids.length * 100}%"></i></div></div>
      <button class="btn sm ${ok === ids.length ? '' : 'pri'}" data-a="step-start" data-i="${i}">${ic(ok === ids.length ? 'refresh' : 'play', 15)} ${done ? 'Làm lại' : 'Bắt đầu'}</button></div>`;
  }).join('')}</div>`;
}
const tCount = k => inTopic(k).length;
function topicPicker(note) {
  const all = !TSEL.size;
  return `<div class="field" style="margin:0 0 22px"><span class="lbl">Chủ đề ${note || ''}</span><div class="row" style="flex-wrap:wrap;gap:8px">
    <button class="chip tp ${all ? 'brand' : ''}" data-a="tp" data-k="all">Tất cả <b>${Q.length}</b></button>
    ${TOP.map(t => `<button class="chip tp ${TSEL.has(t.k) ? 'brand' : ''}" data-a="tp" data-k="${t.k}">${esc(t.t)} <b>${tCount(t.k)}</b></button>`).join('')}</div></div>`;
}
let PF = 'all', PORDER = 'random', PM = 'free', BF = 'all', BQ = '';
const FILT = [['all', 'layers', 'Tất cả câu hỏi', 'a'], ['new', 'inbox', 'Chưa làm', 'a'], ['bad', 'alert', 'Làm sai gần nhất', 'd'], ['ok', 'check', 'Đã nắm vững', 'b'], ['flag', 'bookmark', 'Đã đánh dấu', 'c']];
function vPractice() {
  const c = counts();
  if (!c[PF]) PF = 'all';
  const s = S.session;
  return page('Luyện tập', 'Xem đáp án và lời giải ngay sau mỗi câu trả lời.', `
    ${s ? `<div class="card" style="margin-bottom:18px;border-color:var(--warn-line);background:var(--warn-bg)"><div class="row" style="justify-content:space-between"><span><b>Bạn có một ${s.type === 'exam' ? 'bài thi' : 'phiên luyện tập'} chưa hoàn thành.</b> <span class="muted">Bắt đầu phiên mới sẽ thay thế nó.</span></span><button class="btn sm" data-a="nav" data-h="#/run">Tiếp tục</button></div></div>` : ''}
    <div class="grid g-main"><div class="card"><h2>Luyện tập ngẫu nhiên</h2>
      ${topicPicker('<span class="muted sm" style="font-weight:400">(chọn một hoặc nhiều)</span>')}
      <span class="lbl">Tình trạng câu hỏi</span>
      <div class="opts-grid">${FILT.map(([k, i, l, cl]) => `<button class="sel ${PF === k ? 'on' : ''} ${c[k] ? '' : 'dis'}" data-a="pf" data-f="${k}"><div class="ic ${cl}" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center">${ic(i)}</div><span>${l}</span><span class="n">${c[k]}</span></button>`).join('')}</div>
      <div class="field" style="margin:22px 0 0"><span class="lbl">Cách luyện</span><div class="tabs" style="align-self:flex-start"><button class="tab ${PM === 'free' ? 'on' : ''}" data-a="pm" data-m="free">Ngẫu nhiên</button><button class="tab ${PM === 'steps' ? 'on' : ''}" data-a="pm" data-m="steps">Theo chặng (dễ → khó)</button></div></div>
      ${PM === 'free' ? `<div class="field" style="margin:18px 0 0"><span class="lbl">Thứ tự</span><div class="tabs" style="align-self:flex-start"><button class="tab ${PORDER === 'random' ? 'on' : ''}" data-a="po" data-o="random">Ngẫu nhiên</button><button class="tab ${PORDER === 'seq' ? 'on' : ''}" data-a="po" data-o="seq">Theo thứ tự</button></div></div>` : `<div class="field" style="margin:18px 0 0"><label for="stp">Số câu mỗi chặng</label><div class="num"><input id="stp" type="number" min="5" max="50" value="${S.settings.step}"><span class="muted sm">câu</span></div></div>`}</div>
      <div class="card"><h2>${ic('target')} ${PM === 'steps' ? 'Các chặng luyện tập' : 'Phiên luyện tập'}</h2>${PM === 'steps' ? stepsList() : `<div class="kpi"><div class="v">${c[PF]} câu</div><div class="l">${FILT.find(f => f[0] === PF)[2]}</div></div>
        <ul class="rules" style="margin:16px 0 22px"><li>Câu 1 đáp án: chọn là chấm điểm ngay.</li><li>Câu nhiều đáp án: bấm “Kiểm tra”.</li><li>Phím tắt: <span class="kbd">A</span>–<span class="kbd">F</span> chọn, <span class="kbd">←</span> <span class="kbd">→</span> chuyển câu.</li></ul>
        <button class="btn pri lg" style="width:100%" data-a="start-practice" ${c[PF] ? '' : 'disabled'}>${ic('play')} Bắt đầu luyện tập</button>`}</div></div>`);
}

/* ---------- views: topics (ôn tập theo chủ đề) ---------- */
const lastTs = qs => qs.reduce((m, q) => Math.max(m, stat(q.id).ts || 0), 0);
function ago(t) {
  if (!t) return 'chưa làm';
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return 'vừa xong'; if (m < 60) return m + ' phút trước';
  const h = Math.floor(m / 60); if (h < 24) return h + ' giờ trước';
  const d = Math.floor(h / 24); return d < 8 ? d + ' ngày trước' : fdate(t);
}
function vTopics() {
  const s = S.session;
  const card = t => {
    const qs = inTopic(t.k), done = qs.filter(q => stat(q.id).n).length, ok = qs.filter(q => status(q.id) === 'ok').length, bad = qs.filter(q => status(q.id) === 'bad').length, last = lastTs(qs);
    return `<div class="card"><h2>${esc(t.t)}</h2><div class="muted sm" style="margin-bottom:10px">${qs.length} câu · đã làm ${done} · đã nắm ${ok}${bad ? ` · <span style="color:var(--bad)">sai ${bad}</span>` : ''}</div>
      <div class="muted sm" style="margin-bottom:10px" title="${last ? fdate(last) : ''}">${ic('clock', 13)} Làm gần nhất: <b>${ago(last)}</b>${last && ago(last) !== fdate(last) ? ` · ${fdate(last)}` : ''}</div>
      <div class="prog" style="margin-bottom:12px"><i style="width:${qs.length ? ok / qs.length * 100 : 0}%"></i></div>
      <details style="margin-bottom:16px"><summary style="cursor:pointer;font-weight:600">Tóm tắt kiến thức cần nhớ</summary><ul class="rules" style="margin:10px 0 0">${t.note.map(n => `<li>${esc(n)}</li>`).join('')}</ul></details>
      <div class="row"><button class="btn pri" data-a="topic-practice" data-t="${t.k}">${ic('play', 16)} Luyện tập</button><button class="btn" data-a="topic-exam" data-t="${t.k}">${ic('timer', 16)} Thi thử chủ đề</button>${bad ? `<button class="btn" data-a="topic-bad" data-t="${t.k}">${ic('refresh', 16)} Câu sai (${bad})</button>` : ''}</div></div>`;
  };
  return page('Chủ đề', `${Q.length} câu hỏi chia thành ${TOP.length} chủ đề. Đọc tóm tắt, luyện tập từng chủ đề, rồi thi thử để kiểm tra.`, `
    ${s ? `<div class="card" style="margin-bottom:18px;border-color:var(--warn-line);background:var(--warn-bg)"><div class="row" style="justify-content:space-between"><span><b>Bạn có một phiên chưa hoàn thành.</b> <span class="muted">Bắt đầu phiên mới sẽ thay thế nó.</span></span><button class="btn sm" data-a="nav" data-h="#/run">Tiếp tục</button></div></div>` : ''}
    <div class="grid g2 items" style="align-items:start">${TOP.map(card).join('')}</div>`);
}

/* ---------- views: tips (mẹo thi) ---------- */
let TIPQ = '';
function vTips() {
  const T = window.TIPS || [], gen = T.find(x => x.k === '*');
  const sec = x => {
    const t = topicOf(x.k); if (!t) return '';
    return `<div class="card"><h2>${esc(t.t)}</h2><div class="tips">${x.items.map(i => `<div class="tip"><b>${esc(i.t)}</b><p>${esc(i.d)}</p>${i.trap ? `<p class="trap">${ic('alert', 15)}<span><b>Bẫy:</b> ${esc(i.trap)}</span></p>` : ''}</div>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="btn sm pri" data-a="topic-practice" data-t="${x.k}">${ic('play', 15)} Luyện chủ đề này</button></div></div>`;
  };
  const bad = Q.filter(q => status(q.id) === 'bad').length;
  return page('Mẹo thi', 'Tổng hợp mẹo nhớ nhanh và các bẫy hay gặp theo từng chủ đề. Đọc lướt trước giờ thi.', `
    ${gen ? `<div class="card" style="margin-bottom:18px;background:var(--brand-50);border-color:var(--brand-100)"><h2>${ic('bolt')} Chiến thuật làm bài trắc nghiệm</h2><div class="tips">${gen.items.map(i => `<div class="tip"><b>${esc(i.t)}</b><p>${esc(i.d)}</p></div>`).join('')}</div></div>` : ''}
    <div class="grid g2 items" style="align-items:start">${T.map(sec).join('')}</div>
    ${bad ? `<div class="card" style="margin-top:18px"><div class="row" style="justify-content:space-between"><span><b>Ôn nhanh các câu bạn làm sai</b><div class="muted sm">${bad} câu đang ở trạng thái "làm sai"</div></span><button class="btn pri" data-a="quick" data-f="bad" data-all="1">${ic('refresh', 16)} Ôn câu sai</button></div></div>` : ''}`);
}

/* ---------- views: exam ---------- */
function vExam() {
  const st = S.settings, max = scoped().length, s = S.session;
  const cnt = clamp(st.examCount, Math.min(5, max), max);
  return page('Thi thử', 'Mô phỏng bài thi thật: đề ngẫu nhiên, đếm ngược thời gian, chỉ có đáp án sau khi nộp bài.', `
    ${s ? `<div class="card" style="margin-bottom:18px;border-color:var(--warn-line);background:var(--warn-bg)"><div class="row" style="justify-content:space-between"><span><b>Bạn có một ${s.type === 'exam' ? 'bài thi' : 'phiên luyện tập'} chưa hoàn thành.</b> <span class="muted">Bắt đầu bài mới sẽ thay thế nó.</span></span><button class="btn sm" data-a="nav" data-h="#/run">Tiếp tục</button></div></div>` : ''}
    <div class="grid g-main"><div class="card"><h2>Cấu hình đề thi</h2>
      ${topicPicker('<span class="muted sm" style="font-weight:400">(thi toàn môn hoặc chỉ các chủ đề đã chọn)</span>')}
      <div class="grid g2"><div class="field"><label for="ec">Số câu hỏi (tối đa ${max})</label><div class="num"><input id="ec" type="number" min="1" max="${max}" value="${cnt}"><span class="muted sm">câu</span></div></div>
      <div class="field"><label for="em">Thời gian làm bài</label><div class="num"><input id="em" type="number" min="5" max="300" value="${st.examMin}"><span class="muted sm">phút</span></div></div></div>
      <div class="switch"><div><b>Phân bổ đều theo chủ đề</b><div class="muted sm">Mỗi chủ đề có số câu gần bằng nhau trong đề (tắt = ngẫu nhiên hoàn toàn)</div></div><button class="tg ${st.examBal ? 'on' : ''}" data-a="tg" data-k="examBal" role="switch" aria-checked="${st.examBal}" aria-label="Phân bổ đều"></button></div>
      <div class="switch"><div><b>Sắp câu từ dễ đến khó</b><div class="muted sm">Làm câu dễ trước để lấy điểm chắc, câu khó để sau</div></div><button class="tg ${st.examSort ? 'on' : ''}" data-a="tg" data-k="examSort" role="switch" aria-checked="${st.examSort}" aria-label="Sắp dễ đến khó"></button></div>
      <div class="switch"><div><b>Xáo trộn đáp án</b><div class="muted sm">Thứ tự A–D thay đổi ở mỗi lần làm</div></div><button class="tg ${st.shuffle ? 'on' : ''}" data-a="tg-shuffle" role="switch" aria-checked="${st.shuffle}" aria-label="Xáo trộn đáp án"></button></div></div>
      <div class="card"><h2>${ic('alert')} Quy chế</h2><ul class="rules"><li>Đề gồm câu hỏi chọn ngẫu nhiên từ ${TSEL.size ? TSEL.size + ' chủ đề đã chọn' : 'toàn bộ ngân hàng'} (${max} câu).</li><li>Kết quả có thống kê từng chủ đề để biết phần nào cần ôn.</li><li>Có thể đánh dấu câu và quay lại chỉnh sửa tới khi nộp.</li><li>Hết giờ bài thi sẽ tự động nộp.</li><li>Điểm đạt: từ ${st.pass}/10.</li><li>Tiến độ được lưu — tải lại trang không mất bài.</li></ul>
        <button class="btn pri lg" style="width:100%;margin-top:18px" data-a="start-exam">${ic('play')} Bắt đầu làm bài</button></div></div>`);
}

/* ---------- views: bank ---------- */
function vBank() {
  const c = counts(false);
  const chips = [['all', 'Tất cả'], ['new', 'Chưa làm'], ['bad', 'Làm sai'], ['ok', 'Đã nắm'], ['flag', 'Đã đánh dấu']];
  return page('Ngân hàng câu hỏi', 'Tra cứu toàn bộ câu hỏi kèm đáp án và giải thích.', `
    <div class="card"><div class="row" style="margin-bottom:14px;justify-content:space-between">
      <div class="tabs" style="flex-wrap:wrap">${chips.map(([k, l]) => `<button class="tab ${BF === k ? 'on' : ''}" data-a="bf" data-f="${k}">${l} <span class="muted">${c[k]}</span></button>`).join('')}</div>
      <button class="btn sm pri" data-a="bank-practice">${ic('play', 15)} Luyện tập nhóm này</button></div>
      <input type="search" id="bq" placeholder="Tìm theo nội dung câu hỏi hoặc đáp án…" value="${esc(BQ)}" aria-label="Tìm kiếm">
      <div id="bank-list" style="margin-top:8px"></div></div>`);
}
const bankOpen = new Set();
function bankIds() {
  const q = BQ.trim().toLowerCase();
  return poolFor(BF, false).filter(id => { if (!q) return true; const x = BY[id]; return (x.q + ' ' + x.opts.map(o => o.t).join(' ')).toLowerCase().includes(q); });
}
function bankList() {
  const el = $('#bank-list'); if (!el) return;
  const ids = bankIds();
  if (!ids.length) { el.innerHTML = `<div class="empty">${ic('search')}<p>Không có câu hỏi phù hợp.</p></div>`; return; }
  const lab = { new: ['', 'Chưa làm'], ok: ['ok', 'Đã nắm'], bad: ['bad', 'Làm sai'] };
  el.innerHTML = ids.map(id => {
    const q = BY[id], st = status(id), open = bankOpen.has(id);
    return `<div class="bq" data-a="bank-toggle" data-id="${id}"><span class="no">#${id}</span><div class="t">
      <div style="font-weight:600;white-space:pre-wrap">${esc(q.q)}</div>
      <div class="row" style="margin-top:8px"><span class="chip ${lab[st][0]}">${lab[st][1]}</span>${q.multi ? '<span class="chip brand">Nhiều đáp án</span>' : ''}${q.img ? '<span class="chip">Có hình</span>' : ''}${S.flags[id] ? '<span class="chip warn">Đã đánh dấu</span>' : ''}</div>
      ${open ? `<div style="margin-top:14px" data-stop>${q.img ? `<img class="qimg" src="${q.img}" alt="Hình minh hoạ câu ${id}" data-a="zoom" data-src="${q.img}">` : ''}${q.opts.map((o, i) => `<div class="ans lock ${q.ans.includes(o.k) ? 'right' : ''}" style="margin-bottom:8px;padding:10px 14px"><span class="k">${LET[i]}</span><span class="t${monoOpt(o.t) ? ' mono' : ''}">${monoOpt(o.t) ? hl(o.t) : esc(o.t)}</span>${q.ans.includes(o.k) ? `<span class="m">${ic('check')}</span>` : ''}</div>`).join('')}
      <div class="expl"><div class="h">Giải thích</div>${esc(q.ex)}</div>
      <div class="row" style="margin-top:12px"><button class="btn sm ${S.flags[id] ? 'flagb on' : ''}" data-a="bank-flag" data-id="${id}">${ic('flag', 15)} ${S.flags[id] ? 'Bỏ đánh dấu' : 'Đánh dấu'}</button></div></div>` : ''}
    </div></div>`;
  }).join('');
}

/* ---------- views: history & result ---------- */
function vHistory() {
  const h = S.history;
  const body = h.length ? `<div class="card"><div class="list">${h.map(x => `<div class="li" style="cursor:pointer" data-a="nav" data-h="#/result/${x.id}">
      <div class="ic ${x.type === 'exam' ? (x.score >= x.pass ? 'b' : 'd') : 'a'}" style="width:40px;height:40px;border-radius:11px;display:grid;place-items:center">${ic(x.type === 'exam' ? 'timer' : 'book')}</div>
      <div class="grow"><b>${x.type === 'exam' ? 'Thi thử' : 'Luyện tập'}</b> <span class="chip ${x.type === 'exam' ? (x.score >= x.pass ? 'ok' : 'bad') : ''}">${x.type === 'exam' ? (x.score >= x.pass ? 'Đạt' : 'Chưa đạt') : x.answered + '/' + x.qids.length + ' câu'}</span><div class="muted sm">${fdate(x.end)} · ${x.correct}/${x.qids.length} câu đúng · ${mmss((x.end - x.start) / 1000)}</div></div>
      <div class="score">${x.score}</div>${ic('right')}</div>`).join('')}</div></div>`
    : `<div class="card empty">${ic('clock')}<p>Chưa có lịch sử làm bài.<br>Hoàn thành một phiên luyện tập hoặc bài thi để xem tại đây.</p></div>`;
  return page('Lịch sử', 'Các bài thi thử và phiên luyện tập đã hoàn thành.', body,
    h.length ? `<button class="btn sm dng" data-a="clear-history">${ic('trash', 15)} Xoá lịch sử</button>` : '');
}

function topicBreakdown(h) {
  const g = {};
  h.qids.forEach(id => { const k = BY[id].topic, x = g[k] = g[k] || { n: 0, c: 0 }; x.n++; if (isRight(BY[id], h.ans[id] || [])) x.c++; });
  const rows = Object.entries(g); if (rows.length < 2) return '';
  return `<div class="card" style="margin-bottom:20px"><h2>${ic('layers')} Kết quả theo chủ đề</h2><div class="list">${rows.map(([k, x]) => { const p = Math.round(x.c / x.n * 100), t = topicOf(k); return `<div class="li"><div class="grow"><b>${esc(t ? t.t : k)}</b><div class="prog" style="margin-top:6px"><i style="width:${p}%;${p < 50 ? 'background:var(--bad)' : ''}"></i></div></div><div style="min-width:86px;text-align:right"><b>${x.c}/${x.n}</b> <span class="muted sm">${p}%</span></div></div>`; }).join('')}</div><p class="muted sm" style="margin-top:10px">Chủ đề dưới 50% là phần cần ôn lại trước.</p></div>`;
}
let RF = 'all';
function vResult(h) {
  const total = h.qids.length, wrong = h.qids.filter(id => (h.ans[id] || []).length && !isRight(BY[id], h.ans[id])).length;
  const skip = h.qids.filter(id => !(h.ans[id] || []).length).length;
  const passed = h.score >= h.pass, circ = 2 * Math.PI * 70, col = passed ? 'var(--ok)' : 'var(--bad)';
  const kinds = [['all', 'Tất cả', total], ['bad', 'Sai', wrong], ['skip', 'Bỏ trống', skip], ['flag', 'Đã đánh dấu', h.qids.filter(id => S.flags[id]).length]];
  const items = h.qids.map((id, n) => ({ id, n })).filter(({ id }) => {
    const a = h.ans[id] || [], ok = isRight(BY[id], a);
    return RF === 'all' || (RF === 'bad' && a.length && !ok) || (RF === 'skip' && !a.length) || (RF === 'flag' && S.flags[id]);
  });
  return page(h.type === 'exam' ? 'Kết quả bài thi' : 'Kết quả luyện tập', fdate(h.end), `
    <div class="card" style="margin-bottom:20px"><div class="res">
      <div class="ring"><svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" stroke="var(--line)"/><circle cx="85" cy="85" r="70" stroke="${col}" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - h.score / 10)}"/></svg><div class="c"><b>${h.score}</b><span>trên thang 10</span></div></div>
      <div><div class="row"><h2 style="font-size:22px;margin:0">${h.type === 'exam' ? (passed ? 'Chúc mừng, bạn đã đạt!' : 'Chưa đạt, cố gắng thêm nhé!') : 'Hoàn thành phiên luyện tập'}</h2>${h.type === 'exam' ? `<span class="chip ${passed ? 'ok' : 'bad'}">${passed ? 'Đạt' : 'Chưa đạt'} · mốc ${h.pass}</span>` : ''}</div>
      <p class="muted" style="margin-top:4px">${h.correct}/${total} câu đúng${h.limit ? ` · giới hạn ${Math.round(h.limit / 60)} phút` : ''}</p>
      <div class="stats"><div><b style="color:var(--ok)">${h.correct}</b><span>Đúng</span></div><div><b style="color:var(--bad)">${wrong}</b><span>Sai</span></div><div><b>${skip}</b><span>Bỏ trống</span></div><div><b>${mmss((h.end - h.start) / 1000)}</b><span>Thời gian</span></div></div>
      <div class="row" style="margin-top:18px"><button class="btn pri" data-a="retry-wrong" data-id="${h.id}" ${wrong + skip ? '' : 'disabled'}>${ic('refresh', 16)} Luyện lại câu sai</button><button class="btn" data-a="nav" data-h="#/exam">${ic('timer', 16)} Làm đề mới</button></div></div></div></div>
    ${topicBreakdown(h)}
    <div class="row" style="justify-content:space-between;margin-bottom:14px"><h2 style="font-size:18px">Xem lại bài làm</h2><div class="tabs" style="flex-wrap:wrap">${kinds.map(([k, l, n]) => `<button class="tab ${RF === k ? 'on' : ''}" data-a="rf" data-f="${k}">${l} <span class="muted">${n}</span></button>`).join('')}</div></div>
    <div class="grid">${items.length ? items.map(({ id, n }) => `<div class="card qcard" style="padding:22px">${qBody(BY[id], h.opts[id], h.ans[id] || [], true, n + 1, total, id)}</div>`).join('') : `<div class="card empty">${ic('check')}<p>Không có câu nào trong mục này.</p></div>`}</div>`);
}

/* ---------- views: settings ---------- */
function vSettings() {
  const st = S.settings;
  const th = [['auto', 'Tự động'], ['light', 'Sáng'], ['paper', 'Sáng ấm'], ['dark', 'Tối']];
  return page('Cài đặt', 'Tuỳ chỉnh giao diện và quản lý dữ liệu học tập.', `
    <div class="grid g2" style="align-items:start"><div class="card"><h2>Giao diện & làm bài</h2>
      <div class="field"><span class="lbl">Chủ đề</span><div class="tabs" style="align-self:flex-start">${th.map(([k, l]) => `<button class="tab ${st.theme === k ? 'on' : ''}" data-a="theme" data-t="${k}">${l}</button>`).join('')}</div></div>
      <div class="switch"><div><b>Xáo trộn đáp án</b><div class="muted sm">Áp dụng cho phiên mới</div></div><button class="tg ${st.shuffle ? 'on' : ''}" data-a="tg-shuffle" role="switch" aria-checked="${st.shuffle}" aria-label="Xáo trộn đáp án"></button></div>
      <div class="switch"><div><b>Âm thanh</b><div class="muted sm">Tiếng đúng / sai khi chọn đáp án</div></div><button class="tg ${st.sound ? 'on' : ''}" data-a="tg-sound" role="switch" aria-checked="${st.sound}" aria-label="Âm thanh"></button></div>
      <div class="switch"><div><b>Chế độ nghiêm túc</b><div class="muted sm">Khi bắt đầu làm bài: toàn màn hình, viền đỏ; rời chuột khỏi màn hình hoặc chuyển tab sẽ bị tính vi phạm</div></div><button class="tg ${st.strict ? 'on' : ''}" data-a="tg" data-k="strict" role="switch" aria-checked="${st.strict}" aria-label="Chế độ nghiêm túc"></button></div>
      <div class="switch"><div><b>Điểm đạt</b><div class="muted sm">Thang điểm 10</div></div><input id="sp" type="number" min="1" max="10" step="0.5" value="${st.pass}" style="width:80px"></div></div>
      <div class="card"><h2>Dữ liệu</h2><p class="muted sm" style="margin-bottom:16px">Tiến độ được lưu trong trình duyệt của bạn. Hãy xuất file để sao lưu hoặc chuyển sang thiết bị khác.</p>
      <div class="row"><button class="btn" data-a="export">${ic('dl', 16)} Xuất tiến độ</button><button class="btn" data-a="import">${ic('ul', 16)} Nhập tiến độ</button><button class="btn dng" data-a="reset">${ic('trash', 16)} Xoá toàn bộ</button></div>
      <input type="file" id="imp" accept="application/json" hidden></div></div>`);
}

/* ---------- runner ---------- */
/* Định dạng code trong đề: dòng giống code -> khối <pre>, thụt lề theo { } */
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const isCodeLine = l => /^\s*(else|do|try|finally)\s*$|[;{}]\s*$|^\s*[{}]|<\?|\?>|\$\w|=>|^\s*<\/?\w|^\s*\w[\w.]*\s*\(.*\)\s*;?$/.test(l) || (!VI.test(l) && /[=<>()]/.test(l) && !/\?$/.test(l));
function fmtCode(lines) {
  let d = 0;
  return lines.map(l => {
    l = l.trim();
    const close = /^[}\])]|^<\/|^\?>/.test(l) ? 1 : 0;
    const open = (l.match(/[{\[(]/g) || []).length - (l.match(/[}\])]/g) || []).length;
    const ind = Math.max(0, d - close);
    d = Math.max(0, d + open);
    return '  '.repeat(ind) + l;
  }).join('\n');
}
const KW = new Set(('if else elseif endif for foreach endforeach while endwhile do switch case default break continue return function class new extends implements interface public private protected static final void int long double float char boolean string var let const try catch finally throw throws import package echo print require require_once include include_once isset empty unset array null true false NULL TRUE FALSE this self as in of typeof instanceof select from where insert into values update set delete join inner left right on group by order having limit and or not like create table drop alter primary key').split(' '));
const HL = /(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<!:)\/\/[^\n]*|(?:^|(?<=\s))#(?=\s|$)[^\n]*|--\s[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`[^`]*`)|(<\?php|<\?=|\?>|<%[=!@-]?|%>)|(<\/?[A-Za-z][\w:-]*|\/?>)|(\$\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)(?=(\())?/g;
function hl(src) {
  let out = '', last = 0, m; HL.lastIndex = 0;
  const w = (c, t) => `<span class="tk-${c}">${esc(t)}</span>`;
  while ((m = HL.exec(src))) {
    out += esc(src.slice(last, m.index)); last = HL.lastIndex;
    const t = m[0];
    out += m[1] ? w('c', t) : m[2] ? w('s', t) : m[3] ? w('p', t) : m[4] ? w('t', t) : m[5] ? w('v', t) : m[6] ? w('n', t)
      : m[7] ? (KW.has(t) ? w('k', t) : m[8] ? w('f', t) : esc(t)) : esc(t);
    if (!t) HL.lastIndex++;
  }
  return out + esc(src.slice(last));
}
function langOf(c) {
  if (/<\?php|<\?=|\$\w+\s*=|echo\s|\$_(GET|POST|SESSION)/.test(c)) return 'PHP';
  if (/<%|System\.out|import\s+java|Class\.forName|\bString\s+\w+\s*=|jsp:/.test(c)) return 'JSP / Java';
  if (/\b(SELECT|INSERT INTO|UPDATE|DELETE FROM)\b/i.test(c)) return 'SQL';
  if (/<\/?(html|form|table|div|input|body|head|p|a|ul|style|script)\b/i.test(c)) return /function|document\./.test(c) ? 'HTML + JS' : 'HTML';
  if (/\b(function|let|const|var|document|alert|console)\b/.test(c)) return 'JavaScript';
  if (/[.#]?[\w-]+\s*\{[^}]*:[^}]*\}/.test(c)) return 'CSS';
  return 'Code';
}
const codeBlock = c => `<div class="cb"><div class="cb-h"><span class="cb-l">${langOf(c)}</span><button class="cb-c" data-a="copy" data-code="${encodeURIComponent(c)}" title="Sao chép code">${ic('copy', 14)}<span>Sao chép</span></button></div><pre class="code"><code>${hl(c)}</code></pre></div>`;
function fmtQ(t) {
  const lines = String(t).split('\n'); if (lines.length < 2) return esc(t);
  const out = []; let buf = [], dep = 0;
  const flush = () => { if (buf.length) { out.push(codeBlock(fmtCode(buf))); buf = []; } };
  lines.forEach((l, i) => {
    if ((i > 0 || (isCodeLine(l) && isCodeLine(lines[1] || ''))) && (isCodeLine(l) || (buf.length && dep > 0))) {
      buf.push(l); dep += (l.match(/[{\[(]/g) || []).length - (l.match(/[}\])]/g) || []).length;
    } else { flush(); dep = 0; out.push(`<div>${esc(l)}</div>`); }
  });
  flush();
  return out.join('');
}
const monoOpt = t => !VI.test(t) && /[;{}$<>=()\[\]'"]/.test(t) && t.length < 120;
function qBody(q, order, sel, reveal, no, total, id) {
  const opts = order.map(k => q.opts.find(o => o.k === k));
  const ok = isRight(q, sel);
  return `<div class="qmeta"><span class="no">Câu ${no}/${total}</span><span class="chip">#${q.id}</span>${q.multi ? `<span class="chip brand">Chọn ${q.ans.length} đáp án</span>` : ''}
    ${reveal && sel.length ? `<span class="chip ${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : 'Sai'}</span>` : reveal ? '<span class="chip warn">Bỏ trống</span>' : ''}
    <button class="btn sm flagb ${S.flags[id] ? 'on' : ''}" data-a="flag" data-id="${id}" title="Phím F">${ic('flag', 15)} Đánh dấu</button></div>
    <div class="qtext">${fmtQ(q.q)}</div>
    ${q.img ? `<img class="qimg" src="${q.img}" alt="Hình minh hoạ câu ${q.id}" data-a="zoom" data-src="${q.img}">` : ''}
    ${!reveal ? `<div class="hint">${q.multi ? `Chọn ${q.ans.length} đáp án đúng` : 'Chọn 1 đáp án đúng'}</div>` : '<div style="height:12px"></div>'}
    ${opts.map((o, i) => {
      const picked = sel.includes(o.k), right = q.ans.includes(o.k);
      const cls = reveal ? (right ? 'right' : picked ? 'wrong' : '') + ' lock' : picked ? 'picked' : '';
      return `<button class="ans ${cls}" ${reveal ? 'tabindex="-1"' : `data-a="pick" data-k="${o.k}" aria-pressed="${picked}"`}><span class="k">${LET[i]}</span><span class="t${monoOpt(o.t) ? ' mono' : ''}">${monoOpt(o.t) ? hl(o.t) : esc(o.t)}</span>${reveal && (right || picked) ? `<span class="m">${ic(right ? 'check' : 'x')}</span>` : ''}</button>`;
    }).join('')}
    ${reveal ? `<div class="expl ${sel.length ? (ok ? 'ok' : 'bad') : ''}"><div class="h">${ic(ok ? 'check' : 'target')} Đáp án đúng: ${q.opts.filter(o => q.ans.includes(o.k)).map(o => LET[order.indexOf(o.k)]).sort().join(', ')}</div>${esc(q.ex)}</div>` : ''}`;
}

function runView(s) {
  const id = s.qids[s.idx], q = BY[id], sel = s.ans[id] || [];
  const exam = s.type === 'exam', practice = !exam;
  const reveal = practice && s.checked[id];
  const done = s.qids.filter(i => (s.ans[i] || []).length).length;
  const checkedN = Object.keys(s.checked).length;
  const flagged = s.qids.filter(i => S.flags[i]).length;
  const palette = s.qids.map((i, n) => {
    const a = s.ans[i] || []; let c = 'pc';
    if (practice && s.checked[i]) c += isRight(BY[i], a) ? ' ok' : ' no'; else if (a.length) c += ' done';
    if (n === s.idx) c += ' cur'; if (S.flags[i]) c += ' fl';
    return `<button class="${c}" data-a="goto" data-n="${n}" aria-label="Câu ${n + 1}">${n + 1}</button>`;
  }).join('');
  const last = s.idx === s.qids.length - 1;
  return `<div class="run-top"><div class="in">
    <div class="ttl">${ic(exam ? 'timer' : 'book')}<span class="lb">${exam ? 'Thi thử' : esc(s.title || 'Luyện tập')}</span></div>
    <div class="prog" role="progressbar" aria-valuenow="${done}" aria-valuemax="${s.qids.length}"><i style="width:${(exam ? done : checkedN) / s.qids.length * 100}%"></i></div>
    ${exam && !s.limit ? '' : `<div class="timer" id="tm" title="${exam ? 'Thời gian còn lại' : 'Thời gian đã luyện tập'}">${ic('clock', 16)}<span id="tmv">--:--</span></div>`}
    ${S.settings.strict ? `<span class="viol" id="viol" title="Số lần vi phạm (rời chuột / rời tab / thoát toàn màn hình)">${ic('alert', 14)}<b id="violn">${s.viol || 0}</b>/${MAX_VIOL}</span>` : ''}
    <button class="btn sm ghost" data-a="exit-run" title="Thoát, tiến độ vẫn được lưu">Thoát</button>
    <button class="btn pri sm" data-a="finish">${exam ? 'Nộp bài' : 'Kết thúc'}</button></div></div>
  <div class="page" style="padding-top:22px"><div class="run">
    <div class="card qcard">${qBody(q, s.opts[id], sel, reveal, s.idx + 1, s.qids.length, id)}
      <div class="qnav"><button class="btn" data-a="prev" ${s.idx === 0 ? 'disabled' : ''}>${ic('left')} Câu trước</button>
        ${practice && q.multi && !reveal ? `<button class="btn pri" data-a="check" ${sel.length ? '' : 'disabled'}>${ic('check')} Kiểm tra</button>` : ''}
        ${last ? `<button class="btn pri" data-a="finish">${exam ? 'Nộp bài' : 'Kết thúc'} ${ic('check')}</button>` : `<button class="btn ${reveal || exam ? 'pri' : ''}" data-a="next">Câu sau ${ic('right')}</button>`}</div></div>
    <aside class="card pal"><h2>Danh sách câu <span class="muted sm" style="font-weight:500">${exam ? `${done}/${s.qids.length}` : `${checkedN}/${s.qids.length}`}</span></h2><div class="pgrid">${palette}</div>
      <div class="pleg">${exam ? '<span><i style="background:var(--brand-100);border-color:var(--brand)"></i>Đã trả lời</span>' : '<span><i style="background:var(--ok);border-color:var(--ok)"></i>Đúng</span><span><i style="background:var(--bad);border-color:var(--bad)"></i>Sai</span>'}<span><i></i>Chưa làm</span><span><i style="background:var(--warn);border-color:var(--warn);border-radius:50%"></i>Đánh dấu</span></div>
      <div class="pstat"><span>${flagged} câu đánh dấu</span><span><span class="kbd">F</span> đánh dấu</span></div></aside>
  </div></div>`;
}
function startTimer(s) {
  if (s.type === 'practice') {
    const u = () => { const el = $('#tmv'); if (el) el.textContent = mmss((Date.now() - s.start) / 1000); };
    u(); tick = setInterval(u, 1000); return;
  }
  if (!s.limit) return;
  const upd = () => {
    const left = s.limit - (Date.now() - s.start) / 1000, el = $('#tmv');
    if (left <= 0) { clearInterval(tick); const f = finalize(S.session || s); toast('Hết giờ — bài thi đã được nộp tự động'); go('#/result/' + f.id); return; }
    if (el) { el.textContent = mmss(left); $('#tm').classList.toggle('low', left < 300); }
  };
  upd(); tick = setInterval(upd, 500);
}

/* ---------- chế độ nghiêm túc ---------- */
const LOCK_SEC = 120; /* thời gian bị khoá sau khi bị đuổi */
const MAX_VIOL = 4; /* vi phạm quá số lần này thì bị đuổi khỏi bài */
let strictOn = false, wasFs = false, lastViol = 0;
const inFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function enterFs() {
  const el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!f) return Promise.resolve();
  try { return Promise.resolve(f.call(el)).catch(() => {}); } catch (e) { return Promise.resolve(); }
}
function strictSync(on) {
  document.body.classList.toggle('strict', on);
  const old = $('#strict-ov');
  if (on === strictOn) { if (on) strictGate(); return; }
  strictOn = on;
  if (on) { enterFs().then(strictGate); strictGate(); }
  else { old?.remove(); wasFs = false; if (inFs()) (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); }
}
/* Chưa toàn màn hình (vd. tải lại trang): chặn bằng lớp phủ, bấm để vào lại */
function strictGate() {
  if (!strictOn) return;
  const has = $('#strict-ov');
  if (inFs() || !(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) { has?.remove(); wasFs = inFs(); return; }
  if (has) return;
  const o = document.createElement('div'); o.id = 'strict-ov';
  o.innerHTML = `<div><h2>Chế độ nghiêm túc</h2><p>Bài làm cần chạy toàn màn hình. Giữ chuột trong màn hình, không chuyển tab.</p><button class="btn pri lg" data-a="strict-go">${ic('play')} Vào chế độ nghiêm túc</button></div>`;
  document.body.appendChild(o);
}
function alertSound() { /* tiếng cảnh báo 3 nốt, phát mỗi lần vi phạm (không phụ thuộc cài đặt âm thanh) */
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.state === 'suspended') _ac.resume();
    const t0 = _ac.currentTime;
    [[784, 0], [587, .17], [784, .34]].forEach(([f, d]) => {
      const o = _ac.createOscillator(), g = _ac.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(.3, t0 + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + .15);
      o.connect(g); g.connect(_ac.destination); o.start(t0 + d); o.stop(t0 + d + .17);
    });
  } catch (e) {}
}
function violate(why) {
  const s = S.session;
  if (!strictOn || !s || document.querySelector('.ov')) return;
  const now = Date.now(); if (now - lastViol < 2500) return; lastViol = now;
  s.viol = (s.viol || 0) + 1; save();
  const n = $('#violn'); if (n) n.textContent = Math.min(s.viol, MAX_VIOL);
  const v = $('#viol'); if (v) { v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit'); }
  document.body.classList.remove('alarm'); void document.body.offsetWidth; document.body.classList.add('alarm');
  alertSound();
  if (s.viol > MAX_VIOL) {
    const exam = s.type === 'exam';
    S.lockUntil = Date.now() + LOCK_SEC * 1000; save();
    if (!exam && !Object.keys(s.ans).length) { S.session = null; save(); go('#/practice'); }
    else { RF = 'all'; const f = finalize(s); go('#/result/' + f.id); }
    lockCheck(); return;
  }
  toast(`Vi phạm ${s.viol}/${MAX_VIOL}: ${why}` + (s.viol === MAX_VIOL ? ' — lần nữa là bị đuổi!' : ''));
}
document.addEventListener('mouseleave', () => violate('chuột rời khỏi màn hình'));
document.documentElement.addEventListener('mouseleave', () => violate('chuột rời khỏi màn hình'));
document.addEventListener('mouseout', e => { if (!e.relatedTarget && !e.toElement && (e.clientX <= 0 || e.clientY <= 0 || e.clientX >= innerWidth || e.clientY >= innerHeight)) violate('chuột rời khỏi màn hình'); });
window.addEventListener('blur', () => violate('rời khỏi cửa sổ'));
document.addEventListener('visibilitychange', () => { if (document.hidden) violate('chuyển tab'); });
const onFs = () => { const f = inFs(); if (wasFs && !f) violate('thoát toàn màn hình'); wasFs = f; strictGate(); };
document.addEventListener('fullscreenchange', onFs); document.addEventListener('webkitfullscreenchange', onFs);

/* Khoá thao tác sau khi bị đuổi: lưu thời điểm mở khoá nên tải lại trang cũng không né được */
let lockTimer = null, lockLast = 0;
function beep(f, len, vol) {
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.state === 'suspended') _ac.resume();
    const t0 = _ac.currentTime, o = _ac.createOscillator(), g = _ac.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
    o.connect(g); g.connect(_ac.destination); o.start(t0); o.stop(t0 + len + .02);
  } catch (e) {}
}
function lockCheck() {
  const left = Math.ceil(((S.lockUntil || 0) - Date.now()) / 1000);
  let o = $('#lock-ov');
  if (left <= 0) { if (lockLast > 0) { beep(660, .15, .25); setTimeout(() => beep(880, .35, .25), 160); } lockLast = 0; clearInterval(lockTimer); lockTimer = null; o?.remove(); if (S.lockUntil) { S.lockUntil = 0; save(); } return; }
  if (!o) {
    o = document.createElement('div'); o.id = 'lock-ov';
    o.innerHTML = `<div><h2>Bạn đã bị đuổi khỏi bài làm</h2><p>Vi phạm quá ${MAX_VIOL} lần. Mọi thao tác bị khoá, hãy ngồi yên và nghĩ lại nhé.</p><div class="cd" id="lock-cd"></div></div>`;
    document.body.appendChild(o); document.activeElement?.blur?.();
  }
  $('#lock-cd').textContent = mmss(left);
  if (left !== lockLast) { /* tích tắc mỗi giây; 10 giây cuối cao và to hơn */
    if (lockLast > 0) beep(left <= 10 ? 1000 : 520, left <= 10 ? .12 : .05, left <= 10 ? .3 : .12);
    lockLast = left;
  }
  if (!lockTimer) lockTimer = setInterval(lockCheck, 500);
}
['keydown', 'keyup', 'keypress', 'contextmenu'].forEach(t => document.addEventListener(t, e => { if ((S.lockUntil || 0) > Date.now()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true));

/* ---------- actions ---------- */
function startSession(sess) { S.session = sess; save(); if (S.settings.strict) enterFs(); go('#/run'); }
const A = {
  'strict-go': () => enterFs().then(strictGate),
  menu: () => { const m = $('#msheet'); if (!m) return; m.hidden = !m.hidden; const b = $('.bn.mid'); if (b) b.setAttribute('aria-expanded', String(!m.hidden)); },
  nav: d => { if (d.h === '#/practice') { TSEL.clear(); PF = 'all'; PM = 'free'; PORDER = 'random'; } go(d.h); },
  course: d => {
    if (d.c === CRS.id) return;
    try { localStorage.setItem('onthi.course', d.c); } catch (e) {}
    location.hash = ''; location.reload();
  },
  pf: d => { PF = d.f; render(); },
  pm: d => { PM = d.m; render(); },
  'step-start': d => { const ids = stepsOf()[+d.i]; if (!ids) return; replaceThen(() => { const x = newSession('practice', ids); x.title = 'Chặng ' + (+d.i + 1); startSession(x); }); },
  copy: d => { const t = decodeURIComponent(d.code); const ok = () => toast('Đã sao chép code'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(ok, () => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); }); },
  tg: d => { S.settings[d.k] = !S.settings[d.k]; save(); render(); },
  po: d => { PORDER = d.o; render(); },
  bf: d => { BF = d.f; render(); },
  rf: d => { RF = d.f; render(); },
  quick: d => { PF = d.f; if (d.all) TSEL.clear(); startPracticeFrom(d.f); },
  tp: d => { if (d.k === 'all') TSEL.clear(); else if (TSEL.has(d.k)) TSEL.delete(d.k); else TSEL.add(d.k); render(); },
  'topic-practice': d => { const ids = byDiff(inTopic(d.t).map(q => q.id)); if (!ids.length) return; replaceThen(() => { const x = newSession('practice', ids); x.title = topicOf(d.t).t; startSession(x); }); },
  'topic-bad': d => { const ids = inTopic(d.t).filter(q => status(q.id) === 'bad').map(q => q.id); replaceThen(() => startSession(newSession('practice', shuf(ids)))); },
  'topic-exam': d => { TSEL = new Set([d.t]); const n = tCount(d.t), st = S.settings, cnt = Math.min(n, 20); st.examCount = cnt; st.examMin = Math.max(5, Math.round(cnt * 1.2)); save(); go('#/exam'); },
  'start-practice': () => startPracticeFrom(PF),
  'bank-practice': () => { const ids = bankIds(); if (!ids.length) return toast('Không có câu nào để luyện tập'); startSession(newSession('practice', PORDER === 'seq' ? ids : shuf(ids))); },
  'start-exam': async () => {
    const pool = scoped(); if (!pool.length) return toast('Chưa có câu hỏi trong phạm vi đã chọn');
    const cnt = clamp(parseInt($('#ec').value) || 50, 1, pool.length), min = clamp(parseInt($('#em').value) || 60, 5, 300);
    S.settings.examCount = cnt; S.settings.examMin = min; save();
    if (S.session && !(await confirmBox({ title: 'Thay thế phiên đang làm?', text: 'Bài làm dở hiện tại sẽ bị xoá.', ok: 'Bắt đầu mới', danger: true }))) return;
    let ids = S.settings.examBal ? pickBalanced(pool, cnt) : shuf(pool.map(q => q.id)).slice(0, cnt);
    if (S.settings.examSort) ids = byDiff(ids);
    startSession(newSession('exam', ids, min * 60));
  },
  'tg-sound': () => { S.settings.sound = !S.settings.sound; save(); render(); sfx('ok'); },
  'tg-shuffle': () => { S.settings.shuffle = !S.settings.shuffle; save(); render(); },
  theme: d => { S.settings.theme = d.t; save(); theme(); render(); },
  pick: d => {
    const s = S.session, id = s.qids[s.idx], q = BY[id];
    if (s.type === 'practice' && s.checked[id]) return;
    let a = s.ans[id] || [];
    if (q.multi) a = a.includes(d.k) ? a.filter(x => x !== d.k) : [...a, d.k]; else a = [d.k];
    s.ans[id] = a;
    if (s.type === 'practice' && !q.multi) { s.checked[id] = 1; record(id, isRight(q, a)); sfx(isRight(q, a) ? 'ok' : 'bad'); }
    else if (s.type === 'exam') sfx('tick');
    save(); render();
  },
  check: () => { const s = S.session, id = s.qids[s.idx]; if (!(s.ans[id] || []).length) return; s.checked[id] = 1; record(id, isRight(BY[id], s.ans[id])); sfx(isRight(BY[id], s.ans[id]) ? 'ok' : 'bad'); save(); render(); },
  flag: d => { const id = +d.id; if (S.flags[id]) delete S.flags[id]; else S.flags[id] = true; save(); render(); },
  'bank-flag': d => { const id = +d.id; if (S.flags[id]) delete S.flags[id]; else S.flags[id] = true; save(); bankList(); },
  'bank-toggle': (d, e) => { if (e.target.closest('[data-stop]')) return; const id = +d.id; bankOpen.has(id) ? bankOpen.delete(id) : bankOpen.add(id); bankList(); },
  goto: d => { S.session.idx = +d.n; save(); render(); },
  next: () => { const s = S.session; s.idx = Math.min(s.qids.length - 1, s.idx + 1); save(); render(); },
  prev: () => { const s = S.session; s.idx = Math.max(0, s.idx - 1); save(); render(); },
  zoom: d => { modal(`<img src="${esc(d.src)}" alt="Hình phóng to">`, 'img'); },
  'exit-run': () => go('#/'),
  finish: async () => {
    const s = S.session, un = s.qids.filter(id => !(s.ans[id] || []).length).length;
    const exam = s.type === 'exam';
    if (!exam && !Object.keys(s.ans).length) { if (await confirmBox({ title: 'Thoát phiên luyện tập?', text: 'Bạn chưa trả lời câu nào nên phiên này sẽ không được lưu.', ok: 'Thoát' })) { S.session = null; save(); go('#/practice'); } return; }
    const ok = await confirmBox({ title: exam ? 'Nộp bài thi?' : 'Kết thúc luyện tập?', text: un ? `Bạn còn <b>${un}</b> câu chưa trả lời.` : 'Bạn đã trả lời tất cả các câu hỏi.', ok: exam ? 'Nộp bài' : 'Kết thúc' });
    if (!ok) return;
    RF = 'all'; const f = finalize(s); go('#/result/' + f.id);
  },
  'retry-wrong': d => {
    const h = S.history.find(x => x.id === d.id);
    const ids = h.qids.filter(id => !isRight(BY[id], h.ans[id] || []));
    if (ids.length) startSession(newSession('practice', shuf(ids)));
  },
  'clear-history': async () => { if (await confirmBox({ title: 'Xoá lịch sử?', text: 'Toàn bộ lịch sử làm bài sẽ bị xoá. Tiến độ từng câu vẫn được giữ.', ok: 'Xoá', danger: true })) { S.history = []; save(); render(); } },
  export: () => {
    const b = new Blob([JSON.stringify({ app: APP_NAME, v: 1, data: S }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${CRS.id}exam-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  import: () => $('#imp').click(),
  reset: async () => { if (await confirmBox({ title: 'Xoá toàn bộ dữ liệu?', text: 'Tiến độ, lịch sử, đánh dấu và cài đặt sẽ bị xoá vĩnh viễn.', ok: 'Xoá tất cả', danger: true })) { S = DEF(); save(); theme(); toast('Đã xoá dữ liệu'); render(); } }
};
function replaceThen(fn) {
  if (S.session) confirmBox({ title: 'Thay thế phiên đang làm?', text: 'Bài làm dở hiện tại sẽ bị xoá.', ok: 'Bắt đầu mới', danger: true }).then(v => v && fn()); else fn();
}
/* Lấy cnt câu, chia đều theo chủ đề (vòng tròn) rồi xáo trộn. */
function pickBalanced(pool, cnt) {
  const g = {}; shuf(pool.map(q => q)).forEach(q => (g[q.topic] = g[q.topic] || []).push(q.id));
  const lists = shuf(Object.values(g)), out = [];
  while (out.length < cnt && lists.some(l => l.length)) lists.forEach(l => { if (l.length && out.length < cnt) out.push(l.shift()); });
  return shuf(out);
}
function startPracticeFrom(f) {
  const ids = poolFor(f); if (!ids.length) return toast('Không có câu nào trong nhóm này');
  const go_ = () => startSession(newSession('practice', PORDER === 'seq' ? ids : shuf(ids)));
  if (S.session) confirmBox({ title: 'Thay thế phiên đang làm?', text: 'Bài làm dở hiện tại sẽ bị xoá.', ok: 'Bắt đầu mới', danger: true }).then(v => v && go_()); else go_();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = A[el.dataset.a]; if (f) f(el.dataset, e);
});
document.addEventListener('input', e => {
  if (e.target.id === 'bq') { BQ = e.target.value; bankList(); }
  if (e.target.id === 'stp') { const v = parseInt(e.target.value); if (v >= 5 && v <= 50) { S.settings.step = v; save(); const el = $('#stp').closest('.grid').children[1]; if (el) el.querySelector('.list,.empty').outerHTML = stepsList(); } }
  if (e.target.id === 'sp') { const v = parseFloat(e.target.value); if (v >= 1 && v <= 10) { S.settings.pass = v; save(); } }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  const r = new FileReader();
  r.onload = () => {
    try { const j = JSON.parse(r.result); if (!j.data || !j.data.stats) throw 0; S = { ...DEF(), ...j.data, settings: { ...DEF().settings, ...j.data.settings } }; save(); theme(); toast('Đã nhập tiến độ'); render(); }
    catch (_) { toast('File không hợp lệ'); }
  };
  r.readAsText(e.target.files[0]);
});
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.ov')) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (route()[0] !== 'run' || !S.session) return;
  const s = S.session, id = s.qids[s.idx], k = e.key.toLowerCase();
  if (k === 'arrowright') A.next(); else if (k === 'arrowleft') A.prev();
  else if (k === 'f') A.flag({ id });
  else if (k === 'enter') { const q = BY[id]; if (s.type === 'practice' && q.multi && !s.checked[id]) A.check(); else A.next(); }
  else if (k.length === 1 && LET.toLowerCase().includes(k)) {
    const key = s.opts[id][LET.toLowerCase().indexOf(k)]; if (key) A.pick({ k: key });
  }
});

theme();
render();
lockCheck();
})();
