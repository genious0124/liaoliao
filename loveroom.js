/* 愛情小窩：情色小窩（從小窩室內的黑洞進入；打開時才下載）
   所有圖都由 Gemini 畫、從上傳中心匯入；沒匯入時用程式畫的替代畫面 */

export const THEMES = [
  { k: 'rose', n: '浪漫玫瑰房', need: 0, c1: '#3a0d1f', c2: '#a8325a', d: '紅玫瑰花瓣灑滿的心形圓床、酒紅色絲絨牆、垂墜的紗簾、燭光' },
  { k: 'neon', n: '夜店霓虹房', need: 60, c1: '#120a2e', c2: '#6a1b9a', d: '紫粉色霓虹燈管、黑色亮面地板、鏡面球、圓床有 LED 燈帶' },
  { k: 'onsen', n: '日式溫泉房', need: 150, c1: '#1d1410', c2: '#7a4e2a', d: '榻榻米和木格窗、冒著熱氣的檜木湯池、紙燈籠、窗外竹林夜景' },
  { k: 'island', n: '海島度假房', need: 280, c1: '#06243a', c2: '#1f8a9e', d: '面海的落地窗、白紗帳四柱床、戶外無邊際泳池、夕陽和椰子樹' },
  { k: 'space', n: '太空艙房', need: 450, c1: '#04050f', c2: '#28307a', d: '圓形舷窗外是星雲和地球、銀白色流線型艙壁、漂浮感的圓形床、藍色光帶' },
];
/* 設施（位置是畫面比例，可以在「🛠️ 擺放」裡拖曳，每間房各自存） */
const SPOTS = [
  { k: 'bed', n: '心形圓床', ic: '🛏️', x: .5, y: .63, poses: [0, 1, 2, 3, 15] },
  { k: 'tub', n: '按摩浴缸', ic: '🛁', x: .18, y: .74, poses: [4] },
  { k: 'chair', n: '情趣椅', ic: '🪑', x: .83, y: .7, poses: [5, 13] },
  { k: 'mirror', n: '鏡面牆', ic: '🪞', x: .86, y: .36, poses: [6] },
  { k: 'bar', n: '小吧台', ic: '🍷', x: .14, y: .44, poses: [7, 8] },
  { k: 'cab', n: '助興玩具櫃', ic: '🎁', x: .34, y: .32, poses: [11] },
  { k: 'light', n: '氣氛燈', ic: '💡', x: .5, y: .1, poses: [12, 10] },
  { k: 'exit', n: '黑洞出口', ic: '🌀', x: .08, y: .9, poses: [] },
];
export const POSES = ['依偎在床上', '躺著聊天', '枕頭大戰', '公主抱', '一起泡澡（泡泡遮住身體）', '坐在對方腿上', '在鏡子前自拍', '舉杯乾杯', '互餵草莓', '緊緊擁抱', '親額頭', '幫對方按摩肩膀', '貼身慢舞', '從背後擁抱', '牽手看夜景', '相擁入睡'];
export const TOYS = [
  { e: '🙈', n: '絲質眼罩', how: '幫對方戴上眼罩，看不見的時候，每一個觸碰都會被放大。', dare: '戴上眼罩，讓對方在你身上任選三個地方親一下，猜猜親在哪裡，猜錯一次就脫一件。' },
  { e: '🪶', n: '羽毛', how: '用羽毛沿著脖子、手臂、背慢慢滑過，越慢越好。', dare: '用羽毛在對方身上寫一個字，對方猜不出來就要接受你一個要求。' },
  { e: '⛓️', n: '毛絨手銬', how: '把對方的手輕輕銬在床頭，今晚由你主導。', dare: '銬住對方的雙手 5 分鐘，這段時間對方只能任你擺佈、不能亂動。' },
  { e: '🧴', n: '按摩油', how: '先在手心搓熱，從肩膀一路按到腰，力道由輕到重。', dare: '幫對方全身按摩 10 分鐘，最後 1 分鐘的地點由你決定。' },
  { e: '🕯️', n: '香氛蠟燭', how: '關掉大燈只點蠟燭，讓房間只剩下彼此的輪廓。', dare: '在燭光下為對方跳一段 30 秒的性感舞蹈。' },
  { e: '👔', n: '領帶', how: '可以綁手、可以蒙眼，也可以拉著對方靠近你。', dare: '用領帶把對方拉近，在離嘴唇 1 公分的地方停住 10 秒才吻下去。' },
  { e: '🧊', n: '冰塊', how: '含一顆冰塊再親對方，冷熱交替最刺激。', dare: '用嘴含著冰塊，沿著對方的鎖骨慢慢滑過去。' },
  { e: '🍦', n: '鮮奶油', how: '抹在想被親的地方，讓對方慢慢吃乾淨。', dare: '在自己身上抹一點鮮奶油，讓對方找到並吃掉。' },
  { e: '🧣', n: '絲巾', how: '輕輕纏繞、拂過皮膚，柔軟又帶點束縛感。', dare: '用絲巾矇住對方的眼睛，帶他走到床邊，接下來 3 分鐘由你作主。' },
  { e: '👙', n: '情趣內衣', how: '今晚換上一套對方沒看過的，讓他自己拆禮物。', dare: '換上情趣內衣走一圈給對方看，對方只能看、不能碰，撐過 1 分鐘才有獎勵。' },
  { e: '⏳', n: '計時沙漏', how: '翻轉沙漏，在沙子流完之前，誰先忍不住誰就輸。', dare: '沙漏流完前只能接吻、手不能亂動，誰先犯規誰今晚聽對方的。' },
  { e: '🎟️', n: '親吻券', how: '一張券可以兌換一個你指定地點的吻。', dare: '送對方 3 張親吻券，地點由對方指定，今晚之內要全部兌現。' },
];
const DICE_A = ['親吻', '輕咬', '舔一下', '吹氣', '按摩', '撫摸', '慢慢親', '用鼻尖蹭', '用嘴唇輕碰', '十秒深吻', '輕輕吸吮', '用手指畫圈'];
const DICE_B = ['脖子', '耳朵', '嘴唇', '鎖骨', '腰', '大腿內側', '背', '肚臍', '手指', '胸口', '屁股', '腳踝'];
const TRUTH = ['說出你第一次對我有衝動是什麼時候。', '你最想跟我在哪個地方親熱？', '我身上哪個部位最讓你著迷？', '說出一個你一直不敢跟我說的幻想。', '你最喜歡我穿什麼？或什麼都不穿？', '我們之間最讓你臉紅的回憶是哪一次？', '如果今晚由你決定一切，你會怎麼安排？', '你最喜歡我怎麼親你？', '說出一個你想跟我嘗試的新花樣。', '你偷偷想過我的哪個畫面？', '你覺得自己最性感的時候是什麼時候？', '說出一句你最想在我耳邊講的悄悄話。', '你最想被我親哪裡？', '如果可以角色扮演，你想演什麼？', '我做什麼事最讓你受不了？', '今晚你最想要我做的一件事？'];
const DARE = ['用嘴幫對方脫掉一件衣服。', '在對方耳邊用最誘惑的聲音說「我想要你」。', '幫對方按摩 5 分鐘，手只能往下不能往上。', '讓對方蒙上眼睛，你親他身上三個地方。', '坐到對方腿上，深吻 30 秒。', '只穿一件衣服陪對方聊 3 分鐘。', '用嘴唇沿著對方的脖子一路親到耳朵。', '跳一段 30 秒的性感舞給對方看。', '讓對方在你身上任選一個地方留下吻痕。', '和對方十指緊扣，接吻到其中一方喘不過氣。', '用手指在對方背上慢慢寫「愛你」。', '把對方壓在床上，盯著他的眼睛 10 秒再吻下去。', '今晚接下來 10 分鐘，對方說什麼你都要照做。', '用冰塊或冷飲輕輕碰對方的鎖骨。', '從背後抱住對方，親他的後頸 10 下。', '脫掉一件衣服，換對方也脫一件。', '幫對方解開一顆鈕扣，每解一顆就親一下。', '咬著對方的耳朵說你今晚的計畫。', '用最慢的速度吻對方一分鐘。', '讓對方決定你接下來要脫掉哪一件。'];
const INV_T = ['今晚早點上床', '一起泡澡', '幫我按摩', '角色扮演', '燭光晚餐後', '來玩骰子', '試試新玩具', '整晚不准睡'];
const LIGHTS = [['粉紅', 'rgba(255,70,160,.22)'], ['紫色', 'rgba(140,60,255,.24)'], ['紅色', 'rgba(255,30,60,.24)'], ['燭光', 'rgba(255,150,60,.22)'], ['星空', 'rgba(20,30,90,.42)']];
const MUSIC = [['浪漫', [261.6, 329.6, 392, 493.9]], ['慵懶', [220, 261.6, 329.6, 392]], ['爵士', [196, 246.9, 293.7, 349.2]]];
const HEART = { spot: 3, dice: 5, card: 5, toy: 4, inv: 8 };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];

export function bgPrompt(t, S3D, SPEC) { return `請畫一張直式（9:16）的情侶主題房間插畫，${t.n}：${t.d}。\n${S3D}。房間裡擺放（位置盡量照這樣）：正中間偏下是一張大圓床；左下角是按摩浴缸；右下是一張情趣貴妃椅；右上牆面是一整面鏡子；左上是小吧台和紅酒；左中是一個玩具櫃；天花板有氣氛燈。\n房間裡不要有任何人物。氣氛性感、浪漫、有質感，燈光柔和昏暗，色調以 ${t.c1} 和 ${t.c2} 為主。不要裸露、不要任何文字或浮水印。\n${SPEC}` }
export function holePrompt(S3D) { return `請畫一個小小的「漩渦黑洞傳送門」，放在純白色背景（#FFFFFF）正中間，四周留白，不要有任何文字。\n${S3D}。黑洞中心是深邃的黑紫色，外圈是旋轉的粉紅、紫色、桃紅色光帶，帶著一點星塵和愛心形狀的光點，看起來神秘又曖昧。整體是圓形、正面俯視，大小佔畫面約 70%。` }
export function posePrompt(S3D, REF) { return `我上傳的圖：老公照片、老婆照片（如果有「人物設定圖」也一起附上）。請畫一張正方形圖片，平均分成 4×4 共 16 格，整張是純白色背景（#FFFFFF），格子之間不要畫線，不要有任何文字。\n${S3D}，Q 版 3 頭身。每格是老公和老婆兩個人的互動全身圖，穿著性感的睡衣或浴袍，氣氛曖昧甜蜜，不要裸露。\n16 格依序：\n${POSES.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n每格的人物大小一致、置中，兩個人的臉要和照片一樣。\n${REF}` }
export function toyPrompt() { return `請畫一張正方形圖片，平均分成 4×4 共 16 格，每格正中間一個可愛的物品圖示，整張是純白色背景（#FFFFFF），格子之間不要畫線、不要有任何文字。\n風格：3D 黏土質感、圓潤可愛、柔和的左上方打光，配色以酒紅、桃粉、紫色、金色為主，帶點性感又不低俗的感覺；每個圖示周圍留白、不要互相碰到。\n前 12 格依序：${TOYS.map((t, i) => `${i + 1}. ${t.n}`).join('、')}；13. 兩顆粉紅色骰子、14. 愛心撲克牌、15. 封著唇印的情書、16. 粉紅色愛心。` }
export function photoPrompt(t, S3D, REF) { return `我上傳的圖：老公照片、老婆照片（如果有「人物設定圖」也一起附上）。請畫一張直式的兩人合照：兩個人在「${t.n}」（${t.d}）的鏡子前自拍，老公拿著手機，兩個人穿著性感的睡衣或浴袍親密地靠在一起。\n${S3D}，Q 版 3 頭身。氣氛曖昧浪漫、燈光柔和，不要裸露、不要任何文字。\n${REF}` }

export async function openLove(X) {
  if (document.getElementById('lrV')) return;
  const me = X.uid, pt = X.partner;
  const css = document.createElement('style'); css.id = 'lrCss'; css.textContent = `
  .lrV{position:fixed;inset:0;z-index:8800;background:#0b0610;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);touch-action:none}
  .lrTop{display:flex;align-items:center;gap:6px;padding:8px 10px}.lrTop b{flex:1;font-size:16px}.lrTop button,.lrBar button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:99px;height:36px;padding:0 12px;font-size:14px}
  .lrHeart{display:flex;align-items:center;gap:6px;font-size:12px;padding:0 12px 6px;color:#ffc6dc}.lrHeart i{flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.15);overflow:hidden}.lrHeart i em{display:block;height:100%;background:linear-gradient(90deg,#ff6fae,#ff3d6e)}
  .lrWrap{flex:1;position:relative;overflow:hidden;min-height:0}.lrWrap canvas{position:absolute;inset:0;width:100%;height:100%}
  .lrBar{display:flex;gap:6px;padding:8px;overflow-x:auto}.lrBar button{flex:none;height:44px;border-radius:14px;padding:0 12px;font-size:13px}.lrBar .dot{background:#ff3d6e}
  .lrP{position:absolute;left:8px;right:8px;bottom:8px;max-height:62%;overflow-y:auto;background:rgba(28,12,26,.94);border:1px solid rgba(255,120,180,.35);border-radius:18px;padding:14px;touch-action:pan-y;box-shadow:0 10px 40px rgba(0,0,0,.6)}
  .lrP h3{margin:0 0 8px;font-size:17px}.lrP p{margin:6px 0;line-height:1.55}.lrP small{color:#d9b3c8}.lrP .row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
  .lrP button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:12px;padding:10px 12px;font-size:14px}.lrP button.go{background:linear-gradient(135deg,#ff5fa2,#c2185b);font-weight:700}.lrP button.on{outline:2px solid #ff8fc3}
  .lrP .x{float:right;background:none;font-size:18px;padding:2px 6px}.lrGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.lrGrid button{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;padding:8px 4px}.lrGrid img{width:44px;height:44px;object-fit:contain}.lrGrid span{font-size:28px}
  .lrDice{display:flex;gap:12px;justify-content:center;margin:12px 0}.lrDice div{width:104px;height:104px;border-radius:22px;background:linear-gradient(145deg,#ff8fc3,#c2185b);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:18px;box-shadow:0 8px 20px rgba(255,60,140,.4);padding:6px}
  .lrDice.roll div{animation:lrRoll .5s linear infinite}@keyframes lrRoll{0%{transform:rotate(0) scale(.95)}50%{transform:rotate(180deg) scale(1.05)}100%{transform:rotate(360deg) scale(.95)}}
  .lrCard{border-radius:18px;padding:18px;background:linear-gradient(150deg,#4a1030,#1d0a1a);border:1px solid #ff6fae;font-size:17px;line-height:1.6;margin:10px 0}
  .lrLog{font-size:13px;color:#e8c9d8;border-top:1px solid rgba(255,255,255,.1);padding-top:8px;margin-top:8px}.lrLog div{margin:4px 0}
  .lrSwirl{position:fixed;inset:0;z-index:9200;pointer-events:none;background:radial-gradient(circle at 50% 50%,#000 0,#1a0026 30%,transparent 70%);animation:lrSw 1s ease-in forwards}@keyframes lrSw{0%{transform:scale(.1) rotate(0);opacity:0}40%{opacity:1}100%{transform:scale(3) rotate(540deg);opacity:1}}
  .lrSwirl.out{animation:lrSwO .8s ease-out forwards}@keyframes lrSwO{0%{transform:scale(3) rotate(0);opacity:1}100%{transform:scale(.1) rotate(-360deg);opacity:0}}
  @media (prefers-reduced-motion:reduce){.lrSwirl,.lrDice.roll div{animation:none}}`;
  document.head.appendChild(css);
  const V = document.createElement('div'); V.id = 'lrV'; V.className = 'lrV';
  V.innerHTML = `<div class="lrTop"><button id="lrX" type="button">🌀 離開</button><b id="lrT">情色小窩</b><button id="lrTheme" type="button">🏩 換房間</button><button id="lrEd" type="button">🛠️</button></div>
  <div class="lrHeart">💗 心動值<i><em id="lrHv"></em></i><span id="lrHt"></span></div>
  <div class="lrWrap" id="lrW"><canvas id="lrC"></canvas></div>
  <div class="lrBar"><button data-a="dice" type="button">🎲 骰子</button><button data-a="card" type="button" id="lrCardB">🃏 真心話大冒險</button><button data-a="cab" type="button">🎁 玩具櫃</button><button data-a="inv" type="button" id="lrInvB">💌 今晚的邀請</button><button data-a="light" type="button">💡 燈光</button><button data-a="music" type="button">🎵 音樂</button><button data-a="mirror" type="button">🪞 自拍</button></div>`;
  document.body.appendChild(V);
  const $ = s => V.querySelector(s), W = $('#lrW'), cv = $('#lrC'), c = cv.getContext('2d');
  let D = { theme: 'rose', light: 0, heart: 0, lay: {}, log: [], cards: {}, inv: [], cur: null };
  let seen0 = false, edit = false, panel = null, run = true, tubT = 0, audio = null;
  /* ---------- 共用狀態（加密存在 users/dy_lr） ---------- */
  const save = async (patch) => { Object.assign(D, patch); try { await X.F.setDoc(X.F.doc(X.fs, 'users', 'dy_lr'), { x: D, ts: Date.now() }) } catch (e) { X.toast('儲存失敗：' + (e.message || e)) } };
  const addHeart = n => { const h = Math.min(9999, (D.heart || 0) + n), un = THEMES.filter(t => t.need > (D.heart || 0) && t.need <= h); save({ heart: h }); un.forEach(t => X.toast(`🎉 心動值 ${h}，解鎖「${t.n}」！`)); };
  const log = (t) => { const l = [{ t, by: me, ts: Date.now() }, ...(D.log || [])].slice(0, 40); return l };
  const unsub = X.F.onSnapshot(X.F.doc(X.fs, 'users', 'dy_lr'), d => { const v = d.exists() ? d.data().x : null; if (v && typeof v === 'object') { D = { ...D, ...v }; ui() } if (!seen0) { seen0 = true; if (((D.cards || {})[me] || []).length) setTimeout(showCard, 600) } }, () => { });
  const theme = () => THEMES.find(t => t.k === D.theme) || THEMES[0];
  const spotsOf = () => SPOTS.map(s => ({ ...s, ...((D.lay || {})[D.theme] || {})[s.k] || {} }));
  function ui() {
    const t = theme(), h = D.heart || 0, next = THEMES.find(x => x.need > h);
    $('#lrT').textContent = '情色小窩・' + t.n; $('#lrHv').style.width = Math.min(100, next ? h / next.need * 100 : 100) + '%'; $('#lrHt').textContent = next ? `${h}／${next.need} 解鎖${next.n}` : `${h}・全部解鎖`;
    const pc = ((D.cards || {})[me] || []).length, pi = (D.inv || []).filter(i => i.to === me && !i.ans).length;
    $('#lrCardB').classList.toggle('dot', pc > 0); $('#lrCardB').textContent = pc ? `🃏 對方留了 ${pc} 張` : '🃏 真心話大冒險';
    $('#lrInvB').classList.toggle('dot', pi > 0); $('#lrInvB').textContent = pi ? '💌 有新邀請' : '💌 今晚的邀請';
  }
  /* ---------- 畫面 ---------- */
  function size() { const r = W.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dp; cv.height = r.height * dp; c.setTransform(dp, 0, 0, dp, 0, 0) }
  const ro = new ResizeObserver(size); ro.observe(W); size();
  const imgCache = {}; const img = src => { if (!src) return null; if (!imgCache[src]) { const i = new Image(); i.src = src; imgCache[src] = i } const i = imgCache[src]; return i.complete && i.naturalWidth ? i : null };
  const stars = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]);
  const bub = Array.from({ length: 24 }, () => [Math.random(), Math.random(), 2 + Math.random() * 6]);
  function draw(t) {
    if (!run) return; requestAnimationFrame(draw);
    const w = W.clientWidth, h = W.clientHeight, th = theme(), bg = X.doc1('lrbg_' + th.k, '__lr_bg_' + th.k);
    const bi = bg && bg.s ? img(bg.s) : null;
    if (bi) { const s = Math.max(w / bi.naturalWidth, h / bi.naturalHeight); c.drawImage(bi, (w - bi.naturalWidth * s) / 2, (h - bi.naturalHeight * s) / 2, bi.naturalWidth * s, bi.naturalHeight * s) }
    else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, th.c1); g.addColorStop(1, th.c2); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, h * .55, w, h * .45) }
    const sp = spotsOf();
    // 兩個人：在用的設施上顯示雙人動作圖，沒有就站在房間中間
    const ps = X.sheet16('lrpose', '__lr_pose'), cur = D.cur && sp.find(s => s.k === D.cur.k);
    if (cur && ps && ps.s && ps.s[D.cur.p]) { const pi = img(ps.s[D.cur.p]); if (pi) { const sz = w * .42; c.drawImage(pi, cur.x * w - sz / 2, cur.y * h - sz * .78, sz, sz) } }
    else { const [hi, wi] = X.sprites(); const sz = w * .26, cx = (cur ? cur.x : .5) * w, cy = (cur ? cur.y : .78) * h; [[hi, -0.42], [wi, 0.42]].forEach(([im, dx]) => { if (im) c.drawImage(im, cx + dx * sz - sz / 2, cy - sz * .9 + Math.sin(t / 600 + dx) * 2, sz, sz) }); if (cur) { c.font = '22px serif'; c.textAlign = 'center'; c.fillText('💕', cx, cy - sz * 1.0 - Math.sin(t / 400) * 4) } }
    // 浴缸泡泡和花瓣
    if (D.cur && D.cur.k === 'tub') { const tb = sp.find(s => s.k === 'tub'); for (const b of bub) { const y = (b[1] - (t / 6000)) % 1; const yy = (y < 0 ? y + 1 : y); c.beginPath(); c.fillStyle = 'rgba(255,255,255,.55)'; c.arc(tb.x * w + (b[0] - .5) * w * .3, tb.y * h - yy * h * .25, b[2], 0, 7); c.fill() } }
    // 燈光
    const L = LIGHTS[D.light || 0]; c.save(); c.globalCompositeOperation = 'source-over'; c.fillStyle = L[1]; if ((D.light || 0) === 3) c.globalAlpha = .85 + .15 * Math.sin(t / 180) * Math.sin(t / 77); c.fillRect(0, 0, w, h); c.restore();
    if ((D.light || 0) === 4) { c.fillStyle = '#fff'; for (const s of stars) { c.globalAlpha = .3 + .7 * Math.abs(Math.sin(t / 900 + s[2] * 9)); c.fillRect(s[0] * w, s[1] * h * .6, 1.6, 1.6) } c.globalAlpha = 1 }
    const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .35, w / 2, h / 2, Math.max(w, h) * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,0,10,.55)'); c.fillStyle = v; c.fillRect(0, 0, w, h);
    if (!bi || edit) for (const s of sp) { c.save(); c.globalAlpha = edit ? .95 : .8; c.font = `${Math.round(w * .09)}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.ic, s.x * w, s.y * h); if (edit) { c.strokeStyle = '#ff8fc3'; c.setLineDash([5, 4]); c.beginPath(); c.arc(s.x * w, s.y * h, w * .08, 0, 7); c.stroke(); c.setLineDash([]); c.font = '12px sans-serif'; c.fillStyle = '#fff'; c.fillText(s.n, s.x * w, s.y * h + w * .1) } c.restore() }
  }
  requestAnimationFrame(draw);
  /* ---------- 點設施 ---------- */
  let drag = null;
  cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, sp = spotsOf(); const hit = sp.map(s => [s, Math.hypot((s.x - x) * r.width, (s.y - y) * r.height)]).sort((a, b) => a[1] - b[1])[0]; if (!hit || hit[1] > r.width * .12) return; if (edit) { drag = hit[0].k; cv.setPointerCapture(e.pointerId); return } use(hit[0]) });
  cv.addEventListener('pointermove', e => { if (!drag) return; const r = cv.getBoundingClientRect(), x = Math.max(.03, Math.min(.97, (e.clientX - r.left) / r.width)), y = Math.max(.05, Math.min(.97, (e.clientY - r.top) / r.height)); const lay = { ...(D.lay || {}) }; lay[D.theme] = { ...(lay[D.theme] || {}), [drag]: { x, y } }; D.lay = lay });
  cv.addEventListener('pointerup', () => { if (drag) { drag = null; save({ lay: D.lay }) } });
  $('#lrEd').onclick = () => { edit = !edit; $('#lrEd').textContent = edit ? '✅ 存好' : '🛠️'; X.toast(edit ? '拖曳圖示，對準房間圖上的家具' : '位置已儲存'); };
  function use(s) {
    if (s.k === 'exit') return close();
    if (s.k === 'cab') return showCab(); if (s.k === 'light') return showLight(); if (s.k === 'mirror') { setPose(s); return showMirror() }
    setPose(s); addHeart(HEART.spot);
    const msg = { bed: '在圓床上依偎 💞', tub: '一起泡澡 🛁 泡泡和花瓣都放好了', chair: '坐在情趣椅上 😏', bar: '乾杯 🍷' }[s.k] || s.n; X.toast(msg);
  }
  function setPose(s) { if (!s.poses.length) return; const p = D.cur && D.cur.k === s.k ? s.poses[(s.poses.indexOf(D.cur.p) + 1) % s.poses.length] : s.poses[0]; save({ cur: { k: s.k, p } }) }
  /* ---------- 面板 ---------- */
  function open(html, bind) { closeP(); panel = document.createElement('div'); panel.className = 'lrP'; panel.innerHTML = `<button class="x" type="button">✕</button>` + html; W.appendChild(panel); panel.querySelector('.x').onclick = closeP; bind && bind(panel) }
  function closeP() { panel?.remove(); panel = null }
  const logHtml = (f) => { const l = (D.log || []).filter(f).slice(0, 6); return l.length ? `<div class="lrLog">${l.map(x => `<div>${x.by === me ? '我' : esc(X.name(x.by))}：${esc(x.t)}</div>`).join('')}</div>` : '' };
  function showDice() {
    open(`<h3>🎲 情趣骰子</h3><small>擲出來的組合會留給對方，今晚照做</small><div class="lrDice" id="dz"><div>動作</div><div>部位</div></div><div class="row"><button class="go" type="button" id="dr">擲骰子</button></div>${logHtml(x => x.t.startsWith('🎲'))}`, p => {
      p.querySelector('#dr').onclick = async () => { const dz = p.querySelector('#dz'); dz.classList.add('roll'); const tm = setInterval(() => { dz.children[0].textContent = pick(DICE_A); dz.children[1].textContent = pick(DICE_B) }, 90); await new Promise(r => setTimeout(r, 1300)); clearInterval(tm); dz.classList.remove('roll'); const a = pick(DICE_A), b = pick(DICE_B); dz.children[0].textContent = a; dz.children[1].textContent = b; await save({ log: log(`🎲 ${b}・${a}`) }); addHeart(HEART.dice); X.push() };
    })
  }
  function showCard() {
    const mine = (D.cards || {})[me] || [];
    const pend = mine.length ? `<h3>🃏 對方留給你的卡（${mine.length}）</h3>${mine.map((k, i) => `<div class="lrCard">${k.ty === 't' ? '💬 真心話' : '🔥 大冒險'}<br>${esc(k.q)}</div><div class="row"><button class="go" type="button" data-done="${i}">完成了 ✔</button></div>`).join('')}` : '';
    open(`${pend}<h3>🃏 真心話大冒險・火辣</h3><small>抽一張留給對方，下次他進來就會看到</small><div class="row"><button class="go" type="button" data-ty="t">💬 抽真心話</button><button class="go" type="button" data-ty="d">🔥 抽大冒險</button></div><div id="cd"></div>${logHtml(x => x.t.startsWith('🃏'))}`, p => {
      p.querySelectorAll('[data-ty]').forEach(b => b.onclick = async () => { const ty = b.dataset.ty, q = pick(ty === 't' ? TRUTH : DARE); p.querySelector('#cd').innerHTML = `<div class="lrCard">${ty === 't' ? '💬 真心話' : '🔥 大冒險'}<br>${esc(q)}</div><small>已經留給${esc(X.name(pt))}了 💌</small>`; const cards = { ...(D.cards || {}) }; cards[pt] = [...(cards[pt] || []), { ty, q, ts: Date.now() }].slice(-10); await save({ cards, log: log(`🃏 留了一張${ty === 't' ? '真心話' : '大冒險'}`) }); addHeart(HEART.card); X.push() });
      p.querySelectorAll('[data-done]').forEach(b => b.onclick = async () => { const i = +b.dataset.done, cards = { ...(D.cards || {}) }; const k = (cards[me] || [])[i]; cards[me] = (cards[me] || []).filter((_, j) => j !== i); await save({ cards, log: log(`🃏 完成了：${k ? k.q : ''}`) }); addHeart(HEART.card); showCard() });
    })
  }
  function showCab() {
    const ts = X.sheet16('lrtoy', '__lr_toy'); setPose(SPOTS.find(s => s.k === 'cab'));
    open(`<h3>🎁 助興玩具櫃</h3><div class="lrGrid">${TOYS.map((t, i) => `<button type="button" data-t="${i}">${ts && ts.s && ts.s[i] ? `<img src="${ts.s[i]}" alt="">` : `<span>${t.e}</span>`}${esc(t.n)}</button>`).join('')}</div><div id="ty"></div>`, p => {
      p.querySelectorAll('[data-t]').forEach(b => b.onclick = async () => { const t = TOYS[+b.dataset.t]; p.querySelector('#ty').innerHTML = `<div class="lrCard"><b>${t.e} ${esc(t.n)}</b><p>${esc(t.how)}</p><p>🔥 挑戰：${esc(t.dare)}</p></div><div class="row"><button class="go" type="button" id="tg">留給對方挑戰</button></div>`; p.querySelector('#tg').onclick = async () => { const cards = { ...(D.cards || {}) }; cards[pt] = [...(cards[pt] || []), { ty: 'd', q: `${t.e} ${t.n}：${t.dare}`, ts: Date.now() }].slice(-10); await save({ cards, log: log(`🎁 挑了「${t.n}」`) }); addHeart(HEART.toy); X.push(); X.toast('已經留給對方了 💌') } });
    })
  }
  function showInv() {
    const inc = (D.inv || []).filter(i => i.to === me && !i.ans), out = (D.inv || []).filter(i => i.by === me).slice(0, 3);
    open(`${inc.map(i => `<div class="lrCard">💌 ${esc(X.name(i.by))}的邀請<br><b>${esc(i.th)}</b>・${esc(i.tm)}${i.note ? `<br><small>${esc(i.note)}</small>` : ''}</div><div class="row"><button class="go" type="button" data-ok="${i.id}">💗 接受</button><button type="button" data-no="${i.id}">🙈 撒嬌拒絕</button></div>`).join('')}
      <h3>💌 寄一封今晚的邀請</h3><div class="row">${INV_T.map((t, i) => `<button type="button" data-th="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="row">${['今晚 9 點', '今晚 10 點', '今晚 11 點', '等等就來', '週末'].map(t => `<button type="button" data-tm="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <div class="row"><button class="go" type="button" id="is">寄出邀請</button></div>
      ${out.length ? `<div class="lrLog">${out.map(i => `<div>我邀請：${esc(i.th)}・${esc(i.tm)} → ${i.ans === 'ok' ? '💗 接受了' : i.ans === 'no' ? '🙈 撒嬌拒絕' : '等待回覆'}</div>`).join('')}</div>` : ''}`, p => {
      let th = '', tm = '';
      p.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { th = INV_T[+b.dataset.th]; p.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x === b)) });
      p.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { tm = b.dataset.tm; p.querySelectorAll('[data-tm]').forEach(x => x.classList.toggle('on', x === b)) });
      p.querySelector('#is').onclick = async () => { if (!th || !tm) return X.toast('選一個主題和時間'); const inv = [{ id: Date.now().toString(36), by: me, to: pt, th, tm, ts: Date.now() }, ...(D.inv || [])].slice(0, 20); await save({ inv, log: log(`💌 寄出邀請：${th}`) }); X.push(); X.toast('邀請寄出了 💌'); closeP() };
      const ans = async (id, a) => { const inv = (D.inv || []).map(i => i.id === id ? { ...i, ans: a } : i); await save({ inv, log: log(a === 'ok' ? '💗 接受了今晚的邀請' : '🙈 撒嬌拒絕了邀請') }); if (a === 'ok') addHeart(HEART.inv); X.push(); showInv() };
      p.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => ans(b.dataset.ok, 'ok')); p.querySelectorAll('[data-no]').forEach(b => b.onclick = () => ans(b.dataset.no, 'no'));
    })
  }
  function showLight() { open(`<h3>💡 氣氛燈</h3><small>兩支手機會一起換</small><div class="row">${LIGHTS.map((l, i) => `<button type="button" data-l="${i}" class="${(D.light || 0) === i ? 'on' : ''}">${l[0]}</button>`).join('')}</div>`, p => p.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { save({ light: +b.dataset.l }); showLight() })) }
  function showMusic() { open(`<h3>🎵 背景音樂</h3><div class="row">${MUSIC.map((m, i) => `<button type="button" data-m="${i}" class="${audio && audio.i === i ? 'on' : ''}">${m[0]}</button>`).join('')}<button type="button" data-m="-1">⏹ 關掉</button></div><small>音樂只在自己的手機播放</small>`, p => p.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { music(+b.dataset.m); showMusic() })) }
  function music(i) {
    try { if (audio) { audio.stop(); audio = null } if (i < 0) return; const A = new (window.AudioContext || window.webkitAudioContext)(), out = A.createGain(); out.gain.value = .0; out.connect(A.destination); out.gain.linearRampToValueAtTime(.12, A.currentTime + 2);
      const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(out); const lfo = A.createOscillator(), lg = A.createGain(); lfo.frequency.value = .08; lg.gain.value = 400; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
      const osc = MUSIC[i][1].map((f, k) => { const o = A.createOscillator(), g = A.createGain(); o.type = k % 2 ? 'triangle' : 'sine'; o.frequency.value = f / 2; o.detune.value = (k - 1.5) * 6; g.gain.value = .25; o.connect(g); g.connect(lp); o.start(); return o });
      let n = 0; const tick = setInterval(() => { n++; osc.forEach((o, k) => o.frequency.setTargetAtTime(MUSIC[i][1][(k + n) % 4] / (n % 2 ? 2 : 1.5), A.currentTime, 1.2)) }, 4000);
      audio = { i, stop: () => { clearInterval(tick); try { out.gain.linearRampToValueAtTime(0, A.currentTime + .4); setTimeout(() => A.close(), 500) } catch { } } } } catch { X.toast('這支手機沒辦法播放音樂') }
  }
  function showMirror() {
    const t = theme(), ph = X.doc1('lrph_' + t.k, '__lr_ph_' + t.k);
    open(`<h3>🪞 鏡面自拍・${esc(t.n)}</h3>${ph && ph.s ? `<img src="${ph.s}" alt="" style="width:100%;border-radius:14px"><div class="row"><button class="go" type="button" id="mv">🔒 存進淫水成河</button></div>` : `<p>這間房的兩人合照還沒畫。老公可以到「🎨 Gemini 圖上傳中心 → 💋 情色小窩」匯入「${esc(t.n)}・鏡子自拍」。</p>`}`, p => { p.querySelector('#mv')?.addEventListener('click', async () => { try { await X.saveVault(ph.s); X.toast('已存進淫水成河 🔒') } catch (e) { X.toast('存檔失敗') } }) });
  }
  function showTheme() { const h = D.heart || 0; open(`<h3>🏩 換房間</h3><div class="row">${THEMES.map(t => `<button type="button" data-th="${t.k}" class="${D.theme === t.k ? 'on' : ''}" ${h < t.need ? 'disabled style="opacity:.45"' : ''}>${esc(t.n)}${h < t.need ? `（💗${t.need}）` : ''}</button>`).join('')}</div><small>一起使用房間裡的設施、骰子、卡片、邀請，會累積心動值解鎖新房間</small>`, p => p.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { if (b.disabled) return; save({ theme: b.dataset.th, cur: null }); closeP() })) }
  V.querySelectorAll('[data-a]').forEach(b => b.onclick = () => ({ dice: showDice, card: showCard, cab: showCab, inv: showInv, light: showLight, music: showMusic, mirror: () => { setPose(SPOTS.find(s => s.k === 'mirror')); showMirror() } })[b.dataset.a]());
  $('#lrTheme').onclick = showTheme;
  /* ---------- 離開、自動上鎖 ---------- */
  function close() { const sw = document.createElement('div'); sw.className = 'lrSwirl'; document.body.appendChild(sw); setTimeout(() => { run = false; music(-1); unsub(); ro.disconnect(); V.remove(); css.remove(); sw.classList.add('out'); setTimeout(() => sw.remove(), 800); X.onClose && X.onClose() }, 700) }
  $('#lrX').onclick = close;
  const lk = setInterval(() => { if (!document.getElementById('lrV')) return clearInterval(lk); if (!X.unlocked()) { clearInterval(lk); X.toast('🔒 5 分鐘沒動作，情色小窩已上鎖'); close() } }, 15000);
  V.addEventListener('pointerdown', () => X.touch && X.touch(), true);
  ui();
  return { close };
}
