/* 愛情小窩：早安圖排版編輯器（多張照片、文字、貼紙、背景、版型；打開時才載入） */
const FONTS = {
  hei: { n: '黑體', css: '"PingFang TC","Noto Sans TC","Heiti TC",sans-serif' },
  ming: { n: '明體', css: '"Songti TC","Noto Serif TC","PMingLiU",serif' },
  round: { n: '粉圓', css: '"Huninn","PingFang TC",sans-serif', url: 'https://cdn.jsdelivr.net/npm/@fontsource/huninn@5.3.2/400.css' },
  kai: { n: '文楷', css: '"LXGW WenKai TC","Kaiti TC",serif', url: 'https://cdn.jsdelivr.net/npm/@fontsource/lxgw-wenkai-tc@5.3.2/400.css' },
};
const COLORS = ['#ffffff', '#222222', '#e8706a', '#f6b7c1', '#ffcf5a', '#ff8a3d', '#7cc48a', '#5aa9e6', '#8e7cc3', '#8b5e3c'];
const BG_C = ['#ffffff', '#fbf3ea', '#ffe4ea', '#e3f2fd', '#e6f6ec', '#fff6d6', '#1d2340', '#111111'];
const BG_G = [['#ffd6a5', '#ff8fab'], ['#fbc2eb', '#a6c1ee'], ['#a1c4fd', '#c2e9fb'], ['#d4fc79', '#96e6a1'], ['#f6d365', '#fda085'], ['#2b3a67', '#e8706a']];
const EMO = ['❤️', '💕', '💗', '💘', '😘', '🥰', '☀️', '🌤️', '🌈', '🌸', '🌷', '🌻', '🍀', '⭐', '✨', '🌙', '☕', '🥐', '🍓', '🎀', '🎈', '🐱', '🐶', '🐻', '🐰', '💌', '📷', '🎶', '💤', '👑'];
const RATIOS = { '1:1': 1, '4:5': 1.25, '9:16': 16 / 9 };
const uid = () => Math.random().toString(36).slice(2, 9);
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* 草稿：存在這支手機（IndexedDB），關掉 App 再打開還在 */
let dbp = null;
function db() { if (!dbp) dbp = new Promise(ok => { try { const q = indexedDB.open('ll-draft', 1); q.onupgradeneeded = () => q.result.createObjectStore('d'); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null) } catch { ok(null) } }); return dbp }
async function dGet(k) { const d = await db(); if (!d) return null; return new Promise(ok => { try { const q = d.transaction('d').objectStore('d').get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null) } catch { ok(null) } }) }
async function dPut(k, v) { const d = await db(); if (!d) return; try { d.transaction('d', 'readwrite').objectStore('d').put(v, k) } catch { } }
async function dDel(k) { const d = await db(); if (!d) return; try { d.transaction('d', 'readwrite').objectStore('d').delete(k) } catch { } }

const fontReady = {};
function loadFont(k) {
  const f = FONTS[k]; if (!f || !f.url) return Promise.resolve();
  if (!fontReady[k]) fontReady[k] = new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f.url; l.onload = () => ok(); l.onerror = () => ok(); document.head.appendChild(l); setTimeout(ok, 6000) });
  return fontReady[k];
}
function loadImg(src) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src }) }
async function shrink(file, max = 1600) {
  const u = URL.createObjectURL(file);
  try { const im = await loadImg(u), k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); return { src: cv.toDataURL('image/jpeg', 0.88), ar: cv.height / cv.width } }
  finally { URL.revokeObjectURL(u) }
}

const CSS = `
.meV{position:fixed;inset:0;z-index:9000;background:#1b1720;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);touch-action:none;-webkit-user-select:none;user-select:none}
.meTop{display:flex;align-items:center;gap:6px;padding:8px 10px}
.meTop b{flex:1;text-align:center;font-size:16px}
.meTop button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:99px;min-width:40px;height:36px;padding:0 12px;font-size:15px}
.meTop button:disabled{opacity:.35}
.meTop .ok{background:#e8706a;font-weight:700}
.meWrap{flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;min-height:0}
.meStage{position:relative;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.5);background:#fff}
.meBg{position:absolute;inset:0;background-size:cover;background-position:center}
.meEl{position:absolute;left:0;top:0;transform-origin:50% 50%}
.meEl img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.meEl.txt{white-space:pre;line-height:1.3;padding:.08em .25em;pointer-events:auto}
.meEl.sel{outline:2px dashed #ffd36e;outline-offset:3px}
.meH{position:absolute;width:30px;height:30px;border-radius:50%;background:#ffd36e;color:#333;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 6px rgba(0,0,0,.4);transform:translate(-50%,-50%);z-index:5}
.meGd{position:absolute;background:#ff5fa2;opacity:.8;pointer-events:none;z-index:4}
.meBar{display:flex;gap:4px;padding:8px 8px 6px;overflow-x:auto}
.meBar button{flex:1 0 auto;background:rgba(255,255,255,.08);border:0;color:#fff;border-radius:12px;padding:8px 8px;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:54px}
.meBar button i{font-style:normal;font-size:20px}
.meBar button.on{background:#e8706a}
.meP{background:#262130;border-radius:16px 16px 0 0;padding:10px 12px;max-height:38vh;overflow-y:auto;touch-action:pan-y}
.meP:empty{display:none}
.meP h4{margin:4px 0 8px;font-size:13px;color:#cfc6d8;font-weight:600}
.meRow{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center}
.meRow button{background:rgba(255,255,255,.1);border:0;color:#fff;border-radius:10px;padding:8px 10px;font-size:13px}
.meRow button.on{background:#e8706a}
.meSw{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.5);padding:0}
.meSw.on{border-color:#ffd36e;box-shadow:0 0 0 2px #ffd36e}
.meRow input[type=range]{flex:1;accent-color:#e8706a}
.meRow textarea{flex:1;min-height:64px;border-radius:10px;border:0;padding:8px;font-size:16px;background:#fff;color:#222}
.meGrid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.meGrid button{background:rgba(255,255,255,.08);border:0;border-radius:10px;aspect-ratio:1;font-size:24px;padding:4px;color:#fff}
.meGrid img{width:100%;height:100%;object-fit:contain}
.meTpl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.meTpl button{background:rgba(255,255,255,.08);border:0;border-radius:12px;padding:8px;color:#fff;font-size:12px}
.meTpl svg{width:100%;height:auto;display:block;margin-bottom:4px}
.meTip{font-size:12px;color:#a99fb4;margin:0 0 8px}
.meBusy{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-size:16px;z-index:10}
`;

export async function openEditor(X) {
  if (document.getElementById('meV')) return;
  if (!document.getElementById('meCss')) { const st = document.createElement('style'); st.id = 'meCss'; st.textContent = CSS; document.head.appendChild(st) }
  const KEY = 'morning-' + (X.uid || 'me');
  let D = { ar: '4:5', bg: { t: 'c', c: '#ffffff', g: BG_G[0], p: '' }, els: [] };
  const saved = await dGet(KEY);
  if (saved && saved.els && saved.els.length) { if (await X.ask('上次有沒做完的早安圖草稿，要繼續編輯嗎？', '繼續編輯', '重新開始')) D = saved; else dDel(KEY) }
  let sel = null, tool = '', H = [clone(D)], hi = 0, W = 300, Hh = 375;

  const V = document.createElement('div'); V.id = 'meV'; V.className = 'meV';
  V.innerHTML = `<div class="meTop"><button id="meX" type="button">✕</button><button id="meU" type="button">↶</button><button id="meR" type="button">↷</button><b>早安圖排版</b><button id="meOk" class="ok" type="button">完成</button></div>
  <div class="meWrap" id="meW"><div class="meStage" id="meSt"><div class="meBg" id="meBg"></div></div></div>
  <div class="meP" id="meP"></div>
  <div class="meBar" id="meB">${[['photo', '📷', '照片'], ['text', '🔤', '文字'], ['stk', '⭐', '貼紙'], ['bg', '🖼️', '背景'], ['tpl', '🧩', '版型'], ['ratio', '📐', '比例']].map(([k, i, l]) => `<button type="button" data-tool="${k}"><i>${i}</i>${l}</button>`).join('')}</div>`;
  document.body.appendChild(V);
  const $ = s => V.querySelector(s), St = $('#meSt'), P = $('#meP');
  const R = () => RATIOS[D.ar] || 1;

  /* ---------- 存檔與復原 ---------- */
  let saveT = 0;
  const commit = () => { H = H.slice(0, hi + 1); H.push(clone(D)); if (H.length > 40) H.shift(); hi = H.length - 1; clearTimeout(saveT); saveT = setTimeout(() => dPut(KEY, D), 600); undoUi() };
  const undoUi = () => { $('#meU').disabled = hi <= 0; $('#meR').disabled = hi >= H.length - 1 };
  $('#meU').onclick = () => { if (hi > 0) { D = clone(H[--hi]); if (sel && !D.els.find(e => e.id === sel)) sel = null; render(); panel(); dPut(KEY, D); undoUi() } };
  $('#meR').onclick = () => { if (hi < H.length - 1) { D = clone(H[++hi]); render(); panel(); dPut(KEY, D); undoUi() } };
  undoUi();

  /* ---------- 畫面大小 ---------- */
  function layout() { const w = $('#meW'), mw = w.clientWidth - 24, mh = w.clientHeight - 24; W = Math.max(120, Math.min(mw, mh / R())); Hh = W * R(); St.style.width = W + 'px'; St.style.height = Hh + 'px'; render() }
  const ro = new ResizeObserver(() => layout()); ro.observe($('#meW'));

  /* ---------- 畫出每個元素 ---------- */
  const elOf = id => D.els.find(e => e.id === id);
  const shadowTxt = e => { const a = []; if (e.st) { const w = Math.max(1, e.sw * W); for (let k = 0; k < 16; k++) { const t = k / 16 * Math.PI * 2; a.push(`${(Math.cos(t) * w).toFixed(1)}px ${(Math.sin(t) * w).toFixed(1)}px 0 ${e.st}`) } } if (e.shd) a.push(`0 ${0.006 * W}px ${0.02 * W}px rgba(0,0,0,.45)`); return a.join(',') || 'none' };
  function bgCss() { const b = D.bg; if (b.t === 'g') return `background:linear-gradient(160deg,${b.g[0]},${b.g[1]})`; if (b.t === 'p') { const p = elOf(b.p); if (p) return `background:#000 url(${p.src}) center/cover;filter:blur(${0.03 * W}px) brightness(.9);transform:scale(1.15)` } return `background:${b.c}` }
  function render() {
    $('#meBg').setAttribute('style', bgCss());
    St.querySelectorAll('.meEl,.meH').forEach(n => n.remove());
    const list = [...D.els].sort((a, b) => a.z - b.z);
    for (const e of list) {
      const n = document.createElement('div'); n.className = 'meEl ' + e.t + (e.id === sel ? ' sel' : ''); n.dataset.id = e.id;
      let w, h;
      if (e.t === 'txt') {
        n.textContent = e.s || ' '; const f = FONTS[e.f] || FONTS.hei;
        n.style.cssText = `font-family:${f.css};font-size:${e.sz * W}px;font-weight:${e.b ? 700 : 400};color:${e.c};text-align:${e.al};text-shadow:${shadowTxt(e)};${e.bgc ? `background:${e.bgc};border-radius:${0.2 * e.sz * W}px;` : ''}`;
        St.appendChild(n); w = n.offsetWidth; h = n.offsetHeight;
      } else {
        w = e.w * W; h = w * e.ar;
        const fr = (e.fr || 0) * W, rad = (e.rad || 0) * Math.min(w, h);
        n.style.cssText = `width:${w}px;height:${h}px;${e.fr ? `padding:${fr}px ${fr}px ${fr * (e.pol ? 3.2 : 1)}px;background:#fff;box-sizing:content-box;` : ''}border-radius:${rad}px;${e.sh ? `box-shadow:0 ${0.01 * W}px ${0.03 * W}px rgba(0,0,0,.4);` : ''}`;
        if (e.t === 'stk' && e.e) { n.style.cssText += `display:flex;align-items:center;justify-content:center;font-size:${w * 0.86}px;line-height:1`; n.textContent = e.e }
        else { const im = document.createElement('img'); im.src = e.src; im.style.borderRadius = Math.max(0, rad - fr) + 'px'; if (e.t === 'stk') im.style.objectFit = 'contain'; n.appendChild(im) }
        St.appendChild(n); w = n.offsetWidth; h = n.offsetHeight;
      }
      n.style.transform = `translate(${e.x * W - w / 2}px,${e.y * Hh - h / 2}px) rotate(${e.r || 0}deg)`;
      if (e.id === sel) {
        const rr = (e.r || 0) * Math.PI / 180, hx = e.x * W + (w / 2 + 8) * Math.cos(rr) - (h / 2 + 8) * Math.sin(rr), hy = e.y * Hh + (w / 2 + 8) * Math.sin(rr) + (h / 2 + 8) * Math.cos(rr);
        const hd = document.createElement('div'); hd.className = 'meH'; hd.textContent = '⤡'; hd.style.left = hx + 'px'; hd.style.top = hy + 'px'; hd.dataset.h = e.id; St.appendChild(hd);
      }
    }
  }

  /* ---------- 手勢：拖曳、雙指縮放旋轉、角落把手 ---------- */
  const pts = new Map(); let G = null;
  const pos = ev => { const r = St.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top } };
  const guide = (gx, gy) => { St.querySelectorAll('.meGd').forEach(n => n.remove()); if (gx) { const g = document.createElement('div'); g.className = 'meGd'; g.style.cssText = `left:${W / 2 - 0.5}px;top:0;width:1px;height:100%`; St.appendChild(g) } if (gy) { const g = document.createElement('div'); g.className = 'meGd'; g.style.cssText = `top:${Hh / 2 - 0.5}px;left:0;height:1px;width:100%`; St.appendChild(g) } };
  St.addEventListener('pointerdown', ev => {
    const p = pos(ev); pts.set(ev.pointerId, p); St.setPointerCapture?.(ev.pointerId);
    const hd = ev.target.closest('.meH');
    if (hd) { const e = elOf(hd.dataset.h); G = { m: 'h', e, cx: e.x * W, cy: e.y * Hh, d0: Math.hypot(p.x - e.x * W, p.y - e.y * Hh), a0: Math.atan2(p.y - e.y * Hh, p.x - e.x * W), w0: e.t === 'txt' ? e.sz : e.w, r0: e.r || 0, moved: false }; return }
    const nEl = ev.target.closest('.meEl');
    if (pts.size === 2 && sel) { const [a, b] = [...pts.values()], e = elOf(sel); G = { m: 'p', e, d0: Math.hypot(a.x - b.x, a.y - b.y), a0: Math.atan2(b.y - a.y, b.x - a.x), w0: e.t === 'txt' ? e.sz : e.w, r0: e.r || 0, moved: true }; return }
    if (nEl) { const id = nEl.dataset.id; if (sel !== id) { sel = id; render(); panel() } const e = elOf(id); G = { m: 'd', e, sx: p.x, sy: p.y, x0: e.x, y0: e.y, moved: false, t0: Date.now() } }
    else if (pts.size === 1) { if (sel) { sel = null; render(); panel() } G = null }
  });
  St.addEventListener('pointermove', ev => {
    if (!pts.has(ev.pointerId)) return; const p = pos(ev); pts.set(ev.pointerId, p); if (!G) return; const e = G.e; if (!e) return;
    if (G.m === 'd' && pts.size === 1) { let nx = G.x0 + (p.x - G.sx) / W, ny = G.y0 + (p.y - G.sy) / Hh; const gx = Math.abs(nx - 0.5) < 0.012, gy = Math.abs(ny - 0.5) < 0.012; if (gx) nx = 0.5; if (gy) ny = 0.5; if (Math.abs(p.x - G.sx) + Math.abs(p.y - G.sy) > 3) G.moved = true; e.x = Math.max(-0.2, Math.min(1.2, nx)); e.y = Math.max(-0.2, Math.min(1.2, ny)); guide(gx, gy); render() }
    else if (G.m === 'p' && pts.size >= 2) { const [a, b] = [...pts.values()], k = Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, G.d0), da = (Math.atan2(b.y - a.y, b.x - a.x) - G.a0) * 180 / Math.PI; setSize(e, G.w0 * k); e.r = snapR(G.r0 + da); render() }
    else if (G.m === 'h') { const k = Math.hypot(p.x - G.cx, p.y - G.cy) / Math.max(1, G.d0), da = (Math.atan2(p.y - G.cy, p.x - G.cx) - G.a0) * 180 / Math.PI; setSize(e, G.w0 * k); e.r = snapR(G.r0 + da); G.moved = true; render() }
  });
  const up = ev => {
    pts.delete(ev.pointerId); guide(false, false);
    if (G && G.moved && pts.size === 0) { commit(); }
    if (pts.size === 0) G = null; else if (G && G.m === 'p') G = null;
  };
  St.addEventListener('pointerup', up); St.addEventListener('pointercancel', up);
  St.addEventListener('dblclick', ev => { const n = ev.target.closest('.meEl.txt'); if (n) { sel = n.dataset.id; tool = ''; panel(true) } });
  const setSize = (e, v) => { if (e.t === 'txt') e.sz = Math.max(0.02, Math.min(0.4, v)); else e.w = Math.max(0.06, Math.min(1.6, v)) };
  const snapR = r => { r = ((r + 180) % 360 + 360) % 360 - 180; for (const s of [-90, 0, 90, 180, -180]) if (Math.abs(r - s) < 3) return s; return Math.round(r * 10) / 10 };

  /* ---------- 新增元素 ---------- */
  const topZ = () => D.els.reduce((m, e) => Math.max(m, e.z || 0), 0) + 1;
  const photos = () => D.els.filter(e => e.t === 'img');
  async function addPhotos(files) {
    const room = 6 - photos().length; if (room <= 0) return X.toast('最多放 6 張照片');
    const busy = document.createElement('div'); busy.className = 'meBusy'; busy.textContent = '照片處理中…'; $('#meW').appendChild(busy);
    try { let k = photos().length; for (const f of [...files].slice(0, room)) { const r = await shrink(f); const e = { id: uid(), t: 'img', src: r.src, ar: r.ar, x: 0.5 + (k % 3 - 1) * 0.08, y: 0.45 + (k % 3 - 1) * 0.06, w: 0.62, r: 0, z: topZ(), rad: 0.04, fr: 0, sh: true }; D.els.push(e); sel = e.id; k++ } commit(); render(); panel() }
    catch { X.toast('照片讀取失敗，請換一張試試') } finally { busy.remove() }
  }
  function pickPhotos() { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0'; document.body.appendChild(i); i.onchange = () => { const fs = i.files; i.remove(); if (fs && fs.length) addPhotos(fs) }; i.click() }
  function addText(s, o = {}) { const e = { id: uid(), t: 'txt', s: s || '早安', x: 0.5, y: 0.18, r: 0, z: topZ(), f: 'hei', c: '#ffffff', sz: 0.1, b: true, st: 'rgba(0,0,0,.35)', sw: 0.004, shd: true, al: 'center', bgc: '', ...o }; D.els.push(e); sel = e.id; tool = ''; commit(); render(); panel(true); loadFont(e.f).then(render) }
  function addStk(o) { const e = { id: uid(), t: 'stk', x: 0.78, y: 0.82, w: 0.18, ar: o.ar || 1, r: 0, z: topZ(), ...o }; D.els.push(e); sel = e.id; tool = ''; commit(); render(); panel() }

  /* ---------- 版型 ---------- */
  const TPL = [
    ['單張滿版', 1, R => [[0.5, 0.5, 1, R]]],
    ['左右兩張', 2, R => [[0.26, 0.5, 0.44, 0.8 * R / 0.44], [0.74, 0.5, 0.44, 0.8 * R / 0.44]]],
    ['上大下二', 3, R => [[0.5, 0.31, 0.9, 0.5 * R / 0.9], [0.27, 0.77, 0.43, 0.36 * R / 0.43], [0.73, 0.77, 0.43, 0.36 * R / 0.43]]],
    ['四宮格', 4, R => [[0.27, 0.27, 0.44, R], [0.73, 0.27, 0.44, R], [0.27, 0.73, 0.44, R], [0.73, 0.73, 0.44, R]]],
    ['照片在上、下面寫字', 1, R => [[0.5, 0.36, 0.86, 0.6 * R / 0.86]]],
    ['拍立得散放', 3, R => [[0.3, 0.3, 0.42, 1, -8], [0.7, 0.42, 0.42, 1, 7], [0.42, 0.72, 0.42, 1, -3]], { fr: 0.022, pol: true, rad: 0 }],
  ];
  function tplSvg(t) { const R = RATIOS[D.ar] || 1, list = t[2](R), w = 60, h = 60 * R; return `<svg viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="4" fill="rgba(255,255,255,.15)"/>${list.map(([x, y, ww, ar, r]) => { const pw = ww * w, ph = ww * w * (ar / 1); return `<rect x="${x * w - pw / 2}" y="${y * h - ph / 2}" width="${pw}" height="${ph}" rx="2" fill="#e8706a" opacity=".85" transform="rotate(${r || 0} ${x * w} ${y * h})"/>` }).join('')}</svg>` }
  function applyTpl(i) {
    const t = TPL[i], R = RATIOS[D.ar] || 1, slots = t[2](R), ps = photos();
    if (!ps.length) { X.toast('先加照片，再套用版型'); return }
    ps.slice(0, slots.length).forEach((e, k) => { const [x, y, w, ar, r] = slots[k]; Object.assign(e, { x, y, w, ar, r: r || 0, rad: t[3]?.rad ?? (w >= 0.99 ? 0 : 0.03), fr: t[3]?.fr || 0, pol: !!t[3]?.pol, sh: w < 0.99 }) });
    if (ps.length < slots.length) X.toast(`這個版型可以放 ${slots.length} 張，再加 ${slots.length - ps.length} 張就會補滿`);
    commit(); render();
  }

  /* ---------- 下方面板 ---------- */
  function panel(focusText) {
    V.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === tool && !sel));
    const e = sel && elOf(sel);
    if (e) return elPanel(e, focusText);
    if (tool === 'photo') { P.innerHTML = `<h4>📷 照片（最多 6 張）</h4><div class="meRow"><button type="button" id="mpAdd">＋ 從相簿選照片</button></div><p class="meTip">點照片可以選取；單指拖曳移動，雙指或拖黃色把手 ⤡ 放大縮小、旋轉。</p>`; $('#mpAdd').onclick = pickPhotos; return }
    if (tool === 'text') { const d = new Date(), wk = '日一二三四五六'[d.getDay()]; const opts = [`${d.getMonth() + 1}月${d.getDate()}日 星期${wk}`, `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`, `${['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getDay()]} ${d.getMonth() + 1}/${d.getDate()}`];
      P.innerHTML = `<h4>🔤 文字</h4><div class="meRow"><button type="button" id="mtAdd">＋ 新增文字</button><button type="button" data-q="早安">早安</button><button type="button" data-q="早安，愛你 ❤️">早安，愛你 ❤️</button></div><h4>📅 插入日期（按了才會加）</h4><div class="meRow">${opts.map(o => `<button type="button" data-q="${esc(o)}" data-date="1">${esc(o)}</button>`).join('')}</div>`;
      $('#mtAdd').onclick = () => addText('輸入文字'); P.querySelectorAll('[data-q]').forEach(b => b.onclick = () => addText(b.dataset.q, b.dataset.date ? { sz: 0.05, b: false, y: 0.27 } : {})); return }
    if (tool === 'stk') { const g = (X.stickers?.() || []).filter(Boolean);
      P.innerHTML = `<h4>⭐ 貼紙</h4>${g.length ? `<div class="meGrid">${g.map((s, i) => `<button type="button" data-gs="${i}"><img src="${s}" alt=""></button>`).join('')}</div><h4 style="margin-top:12px">表情符號</h4>` : `<p class="meTip">在「Gemini 圖上傳中心 → 全部時代共用 → 早安圖貼紙」匯入後，這裡會出現你們專屬的貼紙。</p>`}<div class="meGrid">${EMO.map(x => `<button type="button" data-em="${x}">${x}</button>`).join('')}</div>`;
      P.querySelectorAll('[data-gs]').forEach(b => b.onclick = async () => { const s = g[+b.dataset.gs]; let ar = 1; try { const im = await loadImg(s); ar = im.naturalHeight / im.naturalWidth } catch { } addStk({ src: s, ar, w: 0.26 }) });
      P.querySelectorAll('[data-em]').forEach(b => b.onclick = () => addStk({ e: b.dataset.em })); return }
    if (tool === 'bg') { const ps = photos();
      P.innerHTML = `<h4>🖼️ 背景顏色</h4><div class="meRow">${BG_C.map(c => `<button type="button" class="meSw ${D.bg.t === 'c' && D.bg.c === c ? 'on' : ''}" style="background:${c}" data-bc="${c}"></button>`).join('')}<input type="color" id="mbC" value="${D.bg.c}" style="width:36px;height:32px;border:0;background:none"></div>
      <h4>漸層</h4><div class="meRow">${BG_G.map((g, i) => `<button type="button" class="meSw ${D.bg.t === 'g' && D.bg.g[0] === g[0] ? 'on' : ''}" style="background:linear-gradient(160deg,${g[0]},${g[1]})" data-bg="${i}"></button>`).join('')}</div>
      ${ps.length ? `<h4>用照片當背景（自動模糊）</h4><div class="meGrid">${ps.map(p => `<button type="button" data-bp="${p.id}" style="padding:0;overflow:hidden;${D.bg.t === 'p' && D.bg.p === p.id ? 'outline:2px solid #ffd36e' : ''}"><img src="${p.src}" style="object-fit:cover"></button>`).join('')}</div>` : ''}`;
      P.querySelectorAll('[data-bc]').forEach(b => b.onclick = () => { D.bg = { ...D.bg, t: 'c', c: b.dataset.bc }; commit(); render(); panel() });
      $('#mbC').oninput = ev => { D.bg = { ...D.bg, t: 'c', c: ev.target.value }; render() }; $('#mbC').onchange = () => { commit(); panel() };
      P.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => { D.bg = { ...D.bg, t: 'g', g: BG_G[+b.dataset.bg] }; commit(); render(); panel() });
      P.querySelectorAll('[data-bp]').forEach(b => b.onclick = () => { D.bg = { ...D.bg, t: 'p', p: b.dataset.bp }; commit(); render(); panel() }); return }
    if (tool === 'tpl') { P.innerHTML = `<h4>🧩 版型（套用後還可以自己再調整）</h4><div class="meTpl">${TPL.map((t, i) => `<button type="button" data-tp="${i}">${tplSvg(t)}${esc(t[0])}</button>`).join('')}</div>`; P.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => applyTpl(+b.dataset.tp)); return }
    if (tool === 'ratio') { P.innerHTML = `<h4>📐 畫面比例</h4><div class="meRow">${[['1:1', '1:1 方形'], ['4:5', '4:5 直式'], ['9:16', '9:16 全螢幕']].map(([k, l]) => `<button type="button" class="${D.ar === k ? 'on' : ''}" data-ar="${k}">${l}</button>`).join('')}</div>`; P.querySelectorAll('[data-ar]').forEach(b => b.onclick = () => { D.ar = b.dataset.ar; commit(); layout(); panel() }); return }
    P.innerHTML = '';
  }
  function elPanel(e, focusText) {
    const layer = `<button type="button" data-ly="up">⬆️ 上一層</button><button type="button" data-ly="down">⬇️ 下一層</button><button type="button" data-ly="dup">📄 複製</button><button type="button" data-ly="del" style="background:#7a2d2d">🗑️ 刪除</button>`;
    if (e.t === 'txt') {
      P.innerHTML = `<div class="meRow"><textarea id="mtS" maxlength="120">${esc(e.s)}</textarea></div>
      <h4>字體</h4><div class="meRow">${Object.entries(FONTS).map(([k, f]) => `<button type="button" class="${e.f === k ? 'on' : ''}" data-ft="${k}" style="font-family:${f.css}">${f.n}</button>`).join('')}</div>
      <h4>顏色</h4><div class="meRow">${COLORS.map(c => `<button type="button" class="meSw ${e.c === c ? 'on' : ''}" style="background:${c}" data-tc="${c}"></button>`).join('')}<input type="color" id="mtC" value="${/^#/.test(e.c) ? e.c : '#ffffff'}" style="width:36px;height:32px;border:0;background:none"></div>
      <h4>大小</h4><div class="meRow"><input type="range" id="mtZ" min="2" max="30" step="0.5" value="${e.sz * 100}"></div>
      <h4>樣式</h4><div class="meRow"><button type="button" class="${e.b ? 'on' : ''}" data-tg="b">粗體</button><button type="button" class="${e.st ? 'on' : ''}" data-tg="st">描邊</button><button type="button" class="${e.shd ? 'on' : ''}" data-tg="shd">陰影</button><button type="button" class="${e.bgc ? 'on' : ''}" data-tg="bgc">底色</button></div>
      <h4>對齊</h4><div class="meRow">${[['left', '靠左'], ['center', '置中'], ['right', '靠右']].map(([k, l]) => `<button type="button" class="${e.al === k ? 'on' : ''}" data-al="${k}">${l}</button>`).join('')}</div>
      <div class="meRow">${layer}</div>`;
      const ta = $('#mtS'); ta.oninput = () => { e.s = ta.value; render() }; ta.onchange = commit; if (focusText) setTimeout(() => { ta.focus(); ta.select() }, 50);
      P.querySelectorAll('[data-ft]').forEach(b => b.onclick = async () => { e.f = b.dataset.ft; commit(); panel(); render(); if (FONTS[e.f].url) { X.toast('下載字體中…'); await loadFont(e.f); try { await document.fonts.load(`40px ${FONTS[e.f].css}`, e.s) } catch { } render() } });
      P.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { e.c = b.dataset.tc; e.st = e.st ? autoStroke(e.c) : ''; commit(); render(); panel() });
      $('#mtC').oninput = ev => { e.c = ev.target.value; render() }; $('#mtC').onchange = () => { e.st = e.st ? autoStroke(e.c) : ''; commit(); panel() };
      $('#mtZ').oninput = ev => { e.sz = ev.target.value / 100; render() }; $('#mtZ').onchange = commit;
      P.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { const k = b.dataset.tg; if (k === 'b') e.b = !e.b; if (k === 'shd') e.shd = !e.shd; if (k === 'st') { e.st = e.st ? '' : autoStroke(e.c); e.sw = e.sw || 0.004 } if (k === 'bgc') e.bgc = e.bgc ? '' : (lum(e.c) > 0.6 ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.75)'); commit(); render(); panel() });
      P.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { e.al = b.dataset.al; commit(); render(); panel() });
    } else if (e.t === 'img') {
      P.innerHTML = `<h4>圓角</h4><div class="meRow"><input type="range" id="miR" min="0" max="50" value="${(e.rad || 0) * 100}"></div>
      <h4>樣式</h4><div class="meRow"><button type="button" class="${e.fr && !e.pol ? 'on' : ''}" data-st="fr">白邊</button><button type="button" class="${e.pol ? 'on' : ''}" data-st="pol">拍立得</button><button type="button" class="${e.sh ? 'on' : ''}" data-st="sh">陰影</button><button type="button" data-st="ar">${e.arN ? '恢復原比例' : '裁成方形'}</button></div>
      <p class="meTip">單指拖曳移動；雙指或拖黃色把手 ⤡ 放大縮小、旋轉。</p><div class="meRow">${layer}</div>`;
      $('#miR').oninput = ev => { e.rad = ev.target.value / 100; render() }; $('#miR').onchange = commit;
      P.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const k = b.dataset.st; if (k === 'fr') { e.pol = false; e.fr = e.fr ? 0 : 0.015 } if (k === 'pol') { e.pol = !e.pol; e.fr = e.pol ? 0.022 : 0; e.rad = e.pol ? 0 : e.rad } if (k === 'sh') e.sh = !e.sh; if (k === 'ar') { if (e.arN) { e.ar = e.arN; e.arN = 0 } else { e.arN = e.ar; e.ar = 1 } } commit(); render(); panel() });
    } else {
      P.innerHTML = `<p class="meTip">單指拖曳移動；雙指或拖黃色把手 ⤡ 放大縮小、旋轉。</p><div class="meRow">${layer}</div>`;
    }
    P.querySelectorAll('[data-ly]').forEach(b => b.onclick = () => { const k = b.dataset.ly; const srt = [...D.els].sort((a, c) => a.z - c.z), i = srt.findIndex(x => x.id === e.id);
      if (k === 'up' && i < srt.length - 1) { const o = srt[i + 1];[e.z, o.z] = [o.z, e.z] } if (k === 'down' && i > 0) { const o = srt[i - 1];[e.z, o.z] = [o.z, e.z] }
      if (k === 'dup') { const c = { ...clone(e), id: uid(), x: e.x + 0.04, y: e.y + 0.04, z: topZ() }; D.els.push(c); sel = c.id }
      if (k === 'del') { D.els = D.els.filter(x => x.id !== e.id); if (D.bg.p === e.id) D.bg = { ...D.bg, t: 'c' }; sel = null }
      commit(); render(); panel() });
  }
  const lum = c => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(c || ''); if (!m) return 1; const [r, g, b] = m.slice(1).map(x => parseInt(x, 16) / 255); return 0.299 * r + 0.587 * g + 0.114 * b };
  const autoStroke = c => lum(c) > 0.6 ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.9)';

  V.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { sel = null; tool = tool === b.dataset.tool ? '' : b.dataset.tool; render(); panel(); if (tool === 'photo' && !photos().length) pickPhotos() });

  /* ---------- 輸出成一張圖 ---------- */
  async function exportImg() {
    const OW = 1080, OH = Math.round(OW * R()), cv = document.createElement('canvas'); cv.width = OW; cv.height = OH; const c = cv.getContext('2d');
    const b = D.bg;
    if (b.t === 'g') { const gr = c.createLinearGradient(0, 0, OW * 0.35, OH); gr.addColorStop(0, b.g[0]); gr.addColorStop(1, b.g[1]); c.fillStyle = gr; c.fillRect(0, 0, OW, OH) }
    else if (b.t === 'p' && elOf(b.p)) { const im = await loadImg(elOf(b.p).src), s = Math.max(OW / im.naturalWidth, OH / im.naturalHeight) * 1.15; c.fillStyle = '#000'; c.fillRect(0, 0, OW, OH); c.filter = `blur(${0.03 * OW}px) brightness(.9)`; c.drawImage(im, (OW - im.naturalWidth * s) / 2, (OH - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s); c.filter = 'none' }
    else { c.fillStyle = b.c || '#fff'; c.fillRect(0, 0, OW, OH) }
    for (const e of [...D.els].sort((a, b2) => a.z - b2.z)) {
      c.save(); c.translate(e.x * OW, e.y * OH); c.rotate((e.r || 0) * Math.PI / 180);
      if (e.t === 'txt') {
        const f = FONTS[e.f] || FONTS.hei; if (f.url) { await loadFont(e.f); try { await document.fonts.load(`${Math.round(e.sz * OW)}px ${f.css}`, e.s) } catch { } }
        const fs = e.sz * OW, lh = fs * 1.3, lines = String(e.s || '').split('\n'); c.font = `${e.b ? 700 : 400} ${fs}px ${f.css}`; c.textBaseline = 'middle';
        const mw = Math.max(...lines.map(l => c.measureText(l).width)), padX = fs * 0.25, padY = fs * 0.08, bw = mw + padX * 2, bh = lines.length * lh + padY * 2;
        if (e.bgc) { c.fillStyle = e.bgc; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, fs * 0.2); c.fill() }
        c.textAlign = e.al === 'left' ? 'left' : e.al === 'right' ? 'right' : 'center'; const tx = e.al === 'left' ? -bw / 2 + padX : e.al === 'right' ? bw / 2 - padX : 0;
        lines.forEach((l, i) => { const ty = -bh / 2 + padY + lh * (i + 0.5);
          if (e.shd) { c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 0.02 * OW; c.shadowOffsetY = 0.006 * OW; c.fillStyle = e.c; c.fillText(l, tx, ty); c.restore() }
          if (e.st) { c.lineJoin = 'round'; c.strokeStyle = e.st; c.lineWidth = Math.max(2, e.sw * OW * 2); c.strokeText(l, tx, ty) }
          c.fillStyle = e.c; c.fillText(l, tx, ty) });
      } else if (e.t === 'stk' && e.e) {
        const w = e.w * OW; c.font = `${w * 0.86}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e.e, 0, w * 0.04);
      } else {
        const im = await loadImg(e.src), w = e.w * OW, h = w * e.ar, fr = (e.fr || 0) * OW, fb = fr * (e.pol ? 3.2 : 1), ow = w + fr * 2, oh = h + fr + fb, rad = (e.rad || 0) * Math.min(w, h);
        const x0 = -ow / 2, y0 = -oh / 2;
        if (e.sh || fr) { c.save(); if (e.sh) { c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 0.03 * OW; c.shadowOffsetY = 0.01 * OW } c.fillStyle = fr ? '#fff' : '#000'; c.beginPath(); c.roundRect(x0, y0, ow, oh, rad); c.fill(); c.restore() }
        c.save(); c.beginPath(); c.roundRect(x0 + fr, y0 + fr, w, h, Math.max(0, rad - fr)); c.clip();
        if (e.t === 'stk') { c.drawImage(im, x0 + fr, y0 + fr, w, h) }
        else { const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s; c.drawImage(im, x0 + fr + (w - dw) / 2, y0 + fr + (h - dh) / 2, dw, dh) }
        c.restore();
      }
      c.restore();
    }
    let q = 0.9, out = cv.toDataURL('image/jpeg', q); while (out.length > 760000 && q > 0.45) { q -= 0.07; out = cv.toDataURL('image/jpeg', q) }
    return out;
  }

  const close = () => { ro.disconnect(); V.remove() };
  $('#meX').onclick = () => { dPut(KEY, D); close(); if (D.els.length) X.toast('草稿已保存，下次打開可以繼續') };
  $('#meOk').onclick = async () => {
    if (!D.els.length) return X.toast('先加一張照片或一段文字吧');
    const busy = document.createElement('div'); busy.className = 'meBusy'; busy.textContent = '輸出中…'; $('#meW').appendChild(busy);
    try { sel = null; render(); const src = await exportImg(); await X.save(src); await dDel(KEY); close(); X.toast('已換成今天的早安圖 ☀️') }
    catch (er) { console.warn(er); X.toast('輸出失敗，請再試一次'); busy.remove() }
  };
  for (const e of D.els) if (e.t === 'txt' && FONTS[e.f]?.url) loadFont(e.f).then(render);
  layout(); panel();
  if (!D.els.length) { tool = 'photo'; panel() }
  return { exportImg, get D() { return D } };
}
