/* 愛情小窩：情色小窩 2.0
   入口：星空山丘的望遠鏡 → 宇宙 → 黑洞 → 房間（打開時才下載這個檔）
   圖片全部由 Gemini 畫、從上傳中心匯入；還沒匯入時用程式畫的替代畫面 */

export const THEMES = [
  { k: 'rose', n: '浪漫玫瑰房', need: 0, c1: '#3a0d1f', c2: '#a8325a', pc: '#ff4d7d', d: '紅玫瑰花瓣灑滿的心形圓床、酒紅色絲絨牆、垂墜的紗簾、燭光' },
  { k: 'neon', n: '夜店霓虹房', need: 60, c1: '#120a2e', c2: '#6a1b9a', pc: '#d36bff', d: '紫粉色霓虹燈管、黑色亮面地板、鏡面球、圓床有 LED 燈帶' },
  { k: 'onsen', n: '日式溫泉房', need: 150, c1: '#1d1410', c2: '#7a4e2a', pc: '#ffb7c5', d: '榻榻米和木格窗、冒著熱氣的檜木湯池、紙燈籠、窗外竹林夜景' },
  { k: 'island', n: '海島度假房', need: 280, c1: '#06243a', c2: '#1f8a9e', pc: '#ffa8cf', d: '面海的落地窗、白紗帳四柱床、戶外無邊際泳池、夕陽和椰子樹' },
  { k: 'space', n: '太空艙房', need: 450, c1: '#04050f', c2: '#28307a', pc: '#8fd3ff', d: '圓形舷窗外是星雲和地球、銀白色流線型艙壁、漂浮感的圓形床、藍色光帶' },
  { k: 'honey', n: '見面之夜・星光蜜月房', need: 0, meet: true, c1: '#2a1a05', c2: '#b8862b', pc: '#ffe08a', d: '金色星光、香檳塔、玫瑰花瓣鋪成的大愛心、超大圓床、落地窗外滿天煙火' },
];
const SPOTS = [
  { k: 'bed', n: '圓床', ic: '🛏️', x: .5, y: .63, poses: [0, 1, 2, 3, 15] },
  { k: 'tub', n: '按摩浴缸', ic: '🛁', x: .18, y: .74, poses: [4] },
  { k: 'chair', n: '情趣椅', ic: '🪑', x: .83, y: .7, poses: [5, 13] },
  { k: 'mirror', n: '鏡面牆', ic: '🪞', x: .86, y: .36, poses: [6] },
  { k: 'bar', n: '小吧台', ic: '🍸', x: .14, y: .44, poses: [7, 8] },
  { k: 'cab', n: '情趣飛鏢', ic: '🎯', x: .34, y: .32, poses: [] },
  { k: 'shelf', n: '書櫃・淫水成河', ic: '📚', x: .62, y: .3, poses: [] },
  { k: 'light', n: '氣氛燈', ic: '💡', x: .5, y: .1, poses: [12, 10] },
  { k: 'exit', n: '黑洞出口', ic: '🌀', x: .09, y: .09, poses: [] },
];
export const POSES = ['依偎在床上', '躺著聊天', '枕頭大戰', '公主抱', '一起泡澡（泡泡遮住身體）', '坐在對方腿上', '在鏡子前自拍', '舉杯乾杯', '互餵草莓', '緊緊擁抱', '親額頭', '幫對方按摩肩膀', '貼身慢舞', '從背後擁抱', '牽手看夜景', '相擁入睡'];
export const WEAR_W = [['蕾絲睡衣', '👙'], ['絲質吊帶睡裙', '👗'], ['兔女郎', '🐰'], ['女僕裝', '🎀'], ['護士服', '💉'], ['空姐制服', '✈️'], ['開衩旗袍', '🏮'], ['浴衣', '👘'], ['比基尼', '🩱'], ['貓耳睡衣', '🐱'], ['男友襯衫', '👔'], ['黑色馬甲', '🖤'], ['啦啦隊服', '📣'], ['聖誕裝', '🎄'], ['天使睡衣', '😇'], ['小惡魔裝', '😈']];
export const WEAR_H = [['浴袍', '🛁'], ['襯衫領帶', '👔'], ['白襯衫解開扣子', '😏'], ['西裝背心', '🎩'], ['管家裝', '🍷'], ['醫生袍', '🩺'], ['機長制服', '✈️'], ['消防員', '🚒'], ['警察制服', '👮'], ['浴衣', '👘'], ['海灘短褲', '🩳'], ['拳擊手', '🥊'], ['絲質睡衣褲', '🌙'], ['聖誕老公公', '🎅'], ['吸血鬼伯爵', '🧛'], ['王子裝', '🤴']];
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
const WHEEL = ['脖子', '耳朵', '嘴唇', '鎖骨', '腰', '大腿', '背', '胸口'];
const TIMES = ['10 秒', '30 秒', '1 分鐘', '3 分鐘'];
const TRUTH = ['說出你第一次對我有衝動是什麼時候。', '你最想跟我在哪個地方親熱？', '我身上哪個部位最讓你著迷？', '說出一個你一直不敢跟我說的幻想。', '你最喜歡我穿什麼？或什麼都不穿？', '我們之間最讓你臉紅的回憶是哪一次？', '如果今晚由你決定一切，你會怎麼安排？', '你最喜歡我怎麼親你？', '說出一個你想跟我嘗試的新花樣。', '你偷偷想過我的哪個畫面？', '你覺得自己最性感的時候是什麼時候？', '說出一句你最想在我耳邊講的悄悄話。', '你最想被我親哪裡？', '如果可以角色扮演，你想演什麼？', '我做什麼事最讓你受不了？', '今晚你最想要我做的一件事？'];
const DARE = ['用嘴幫對方脫掉一件衣服。', '在對方耳邊用最誘惑的聲音說「我想要你」。', '幫對方按摩 5 分鐘，手只能往下不能往上。', '讓對方蒙上眼睛，你親他身上三個地方。', '坐到對方腿上，深吻 30 秒。', '只穿一件衣服陪對方聊 3 分鐘。', '用嘴唇沿著對方的脖子一路親到耳朵。', '跳一段 30 秒的性感舞給對方看。', '讓對方在你身上任選一個地方留下吻痕。', '和對方十指緊扣，接吻到其中一方喘不過氣。', '用手指在對方背上慢慢寫「愛你」。', '把對方壓在床上，盯著他的眼睛 10 秒再吻下去。', '接下來 10 分鐘，對方說什麼你都要照做。', '用冰塊或冷飲輕輕碰對方的鎖骨。', '從背後抱住對方，親他的後頸 10 下。', '脫掉一件衣服，換對方也脫一件。', '幫對方解開一顆鈕扣，每解一顆就親一下。', '咬著對方的耳朵說你今晚的計畫。', '用最慢的速度吻對方一分鐘。', '讓對方決定你接下來要脫掉哪一件。'];
const REMOTE = ['傳一張你現在嘴唇的特寫照。', '寫一段悄悄話，說你現在最想對我做的事。', '拍一張只露出鎖骨的照片。', '寫下你心中最完美的約會夜晚。', '拍一張你穿著睡衣躺在床上的照片。', '用最撒嬌的語氣打一句「我想你」，可以加表情符號。', '拍一張你身上最喜歡被我親的地方。', '寫一段 50 字的情話，要讓我臉紅。', '拍一張你現在的表情：想我的樣子。', '拍一張你枕頭的照片，告訴我你希望誰在旁邊。', '傳一首你現在想唱給我聽的歌名，說說為什麼。', '用三個表情符號形容你今晚想對我做的事，再解釋給我聽。', '拍一張換上性感衣服的鏡子自拍（可以只拍一半）。', '拍一張你運動完滿身大汗的照片 😏', '寫下下次見面你第一件想做的事，越詳細越好。', '拍一張你現在的手，想像它正牽著我。'];
const SPECIAL = ['今天睡前傳一張你躺在床上的照片，配一句只有我看得懂的話。', '拍一張你對著鏡頭嘟嘴的晚安吻照片。', '說出今天你最想我的那一刻，是在做什麼？', '拍一張今天的穿搭，但要擺一個勾引我的姿勢。', '寫下你對我身體最喜歡的三個地方，一個比一個害羞。', '用最性感的方式寫下我的名字，可以加任何你想加的字。', '傳一張你剛洗完澡的照片（毛巾要在）。', '告訴我：下次見面你想穿哪一套給我看？', '拍一張配上「今晚只屬於你」的照片。', '拍一張你咬嘴唇的照片。', '寫一段我們下次見面的劇本，從開門那一刻開始。', '說出一個你最近做過、跟我有關的夢。', '拍一張你現在最放鬆的樣子給我看。', '寫一段你最想在我耳邊說的悄悄話。'];
const COCKTAILS = [['初吻馬丁尼', '#ff8fc3', '下次見面的第一個吻，要持續 30 秒不准停。'], ['午夜危險', '#7b2cff', '喝到的人今晚主導一切，對方只能說「好」。'], ['蜜桃誘惑', '#ffb38a', '用嘴餵對方吃一口水果，最後一口要搶回來。'], ['紅唇烈焰', '#e0103a', '在對方身上留下三個唇印，地點自己選。'], ['冰火九重天', '#7fd8ff', '含一口冰水親對方的脖子，再換溫熱的吻。'], ['甜心莫希托', '#9be37a', '在對方耳邊說 10 句甜話，說到他臉紅為止。'], ['黑夜玫瑰', '#5a0b2b', '關燈 3 分鐘，只能用手和嘴認識對方。'], ['香檳泡泡', '#ffe08a', '一起泡澡，幫對方洗頭髮。'], ['藍色月光', '#3e5bff', '牽著手看夜景，然後從背後抱住對方 1 分鐘。'], ['巧克力之吻', '#7a4a2a', '巧克力放嘴裡，用接吻把它分給對方。'], ['禁忌蘋果', '#ff3d3d', '說出一個你從來沒說過的小幻想。'], ['夢幻粉紅', '#ff9ad5', '幫對方按摩 5 分鐘，最後要給一個驚喜的吻。'], ['龍舌蘭日出', '#ff9a3d', '明天早上醒來，第一件事是親對方。'], ['薄荷挑逗', '#bff5e6', '用鼻尖從對方的耳朵蹭到嘴唇。'], ['深夜威士忌', '#b5651d', '用最低沉的聲音唸一段情話給對方聽。'], ['草莓牛奶', '#ffc4d6', '互餵草莓，最後一顆要用嘴傳。']];
const WISH = [
  ['💋 親密', ['在耳邊說悄悄話直到臉紅', '蒙眼親吻', '全身精油按摩', '一起洗澡', '早上賴床親熱', '在對方身上留下吻痕', '慢慢幫對方脫衣服', '整晚抱著睡', '接吻十分鐘不停', '吃掉對方身上的鮮奶油']],
  ['🎭 角色扮演', ['醫生與病人', '老師與學生', '主管與秘書', '陌生人搭訕', '女僕與主人', '警察與犯人', '空姐與乘客', '吸血鬼與獵物']],
  ['🌙 情境', ['汽車旅館過夜', '溫泉包廂', '浴室鏡子前', '沙發上看電影看到一半', '在廚房裡', '陽台看夜景', '帳篷露營', '飯店落地窗前']],
  ['🎁 道具', ['眼罩', '毛絨手銬', '羽毛', '按摩油', '冰塊', '情趣內衣', '領帶', '香氛蠟燭']],
  ['📱 遠距', ['睡前視訊不掛斷', '互傳性感自拍', '傳訊息說情話', '一起看同一部電影', '傳晚安吻的自拍', '視訊時換衣服給對方看', '寫一封情書寄過去', '約好同一時間想對方']],
];
const INV_T = ['今晚早點上床', '一起泡澡', '幫我按摩', '角色扮演', '燭光晚餐後', '來玩骰子', '試試新玩具', '整晚不准睡'];
const LIGHTS = [['粉紅', 'rgba(255,70,160,.22)'], ['紫色', 'rgba(140,60,255,.24)'], ['紅色', 'rgba(255,30,60,.24)'], ['燭光', 'rgba(255,150,60,.22)'], ['星空', 'rgba(20,30,90,.42)']];
const MUSIC = [['浪漫', [261.6, 329.6, 392, 493.9]], ['慵懶', [220, 261.6, 329.6, 392]], ['爵士', [196, 246.9, 293.7, 349.2]]];
const STK = ['💋', '❤️', '🔥', '😘', '🍑', '🍒', '💦', '🌹', '👅', '✨', '🐰', '😈'];
const TYN = { t: '💬 真心話', d: '🔥 大冒險', r: '📱 遠距任務', x: '🌙 今日限定', c: '🍸 今晚特調', w: '🎡 命令轉盤', toy: '🎁 玩具挑戰', dice: '🎲 骰子' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const uid6 = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
const dayDiff = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number), a = new Date(y, m - 1, d), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((a - n) / 864e5) };
const wishId = (g, i) => `w${g}_${i}`;
const isRemote = ty => ['t', 'r', 'x'].includes(ty);

/* ---------- 提示詞（上傳中心用） ---------- */
export function bgPrompt(t, S3D, SPEC) { return `請畫一張直式（9:16）的情侶主題房間插畫，${t.n}：${t.d}。\n${S3D}。\n重要構圖：像「人站在房間裡」看到的視角，整張圖從上到下、從左到右都是房間內部（牆、地板、家具），畫面要被房間塞滿；不要畫成漂浮在背景上的立體方塊或剖面模型、不要外框、四周不要留任何空白或深色背景。房間裡擺放（位置盡量照這樣）：正中間偏下是一張大圓床；左下角是按摩浴缸；右下是一張情趣貴妃椅；右上牆面是一整面鏡子；左上是小吧台和調酒用具；左中是一個玩具櫃；中上方靠牆是一個放滿相簿的小書櫃；天花板有氣氛燈。\n房間裡不要有任何人物。氣氛性感、浪漫、有質感，燈光柔和昏暗，色調以 ${t.c1} 和 ${t.c2} 為主。不要裸露、不要任何文字或浮水印。\n${SPEC}` }
export function holePrompt(S3D) { return `請畫一個小小的「漩渦黑洞傳送門」，放在純白色背景（#FFFFFF）正中間，四周留白，不要有任何文字。\n${S3D}。黑洞中心是深邃的黑紫色，外圈是旋轉的粉紅、紫色、桃紅色光帶，帶著一點星塵和愛心形狀的光點，看起來神秘又曖昧。整體是圓形、正面俯視，大小佔畫面約 70%。` }
export function cosmosPrompt(S3D) { return `請畫一張橫式（寬:高 = 2:1）的宇宙全景插畫，這是從望遠鏡看出去的夜空。\n${S3D}。深藍到黑紫色的宇宙，有粉紅、紫色、桃紅色的星雲、閃爍的星星、幾顆可愛的小行星和一條淡淡的銀河；整體浪漫、神秘、帶點曖昧的粉紫色調。\n畫面右邊三分之一處、高度中間偏上，要留一塊比較暗、比較乾淨的區域（App 會在那裡畫一個旋轉的黑洞）。左右兩邊的邊緣要能自然接起來（可以左右無限捲動）。不要任何文字、人物或浮水印。` }
export function posePrompt(S3D, REF) { return `我上傳的圖：老公照片、老婆照片（如果有「人物設定圖」也一起附上）。請畫一張正方形圖片，平均分成 4×4 共 16 格，整張是純白色背景（#FFFFFF），格子之間不要畫線，不要有任何文字。\n${S3D}，Q 版 3 頭身。每格是老公和老婆兩個人的互動全身圖，穿著性感的睡衣或浴袍，氣氛曖昧甜蜜，不要裸露。\n16 格依序：\n${POSES.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n每格的人物大小一致、置中，兩個人的臉要和照片一樣。\n${REF}` }
export function wardPrompt(isWife, S3D, REF) { const L = isWife ? WEAR_W : WEAR_H; return `我上傳的圖：${isWife ? '老婆' : '老公'}的照片（如果有「人物設定圖」也一起附上）。請畫一張正方形圖片，平均分成 4×4 共 16 格，整張是純白色背景（#FFFFFF），格子之間不要畫線，不要有任何文字。\n${S3D}，Q 版 3 頭身。每格是${isWife ? '老婆' : '老公'}一個人的全身正面站姿，換上不同的性感服裝，表情${isWife ? '害羞又帶點放電' : '自信、帶點壞壞的笑'}，姿勢可愛撩人；性感但不裸露、不露點。\n16 格依序：\n${L.map((p, i) => `${i + 1}. ${p[0]}`).join('\n')}\n每格人物大小一致、腳底對齊、置中，臉要和照片一樣，四周留白不要碰到格子邊。\n${REF}` }
export function cardPrompt(S3D) { return `請畫一張正方形圖片，平均分成 2×2 共 4 格，每格是一張直式撲克牌卡面的插畫（畫滿整格），格子之間不要畫線，不要有任何文字或數字。\n${S3D}，精緻、性感、有質感。\n1. 左上「真心話」卡面：粉紅色調，愛心、對話泡泡、柔和光暈\n2. 右上「大冒險」卡面：紅黑色調，火焰、唇印、玫瑰\n3. 左下「遠距任務」卡面：紫藍色調，手機、星星、愛心訊號\n4. 右下「卡背」：酒紅色絲絨、金色花紋邊框，正中間一個金色唇印\n前三張的中間要留一大塊比較乾淨、顏色淡的區域（App 會在那裡放文字）。` }
export function pkFacePrompt(S3D) { return `請畫一張正方形圖片，平均分成 2×2 共 4 格，每格是一張直式撲克牌牌面的插畫（畫滿整格），格子之間不要畫線，不要有任何文字、數字或花色符號。\n${S3D}，精緻、性感、浪漫，不要人物裸露。\n1. 左上「紅心」：粉紅與紅色的愛心、玫瑰花瓣、柔和光暈\n2. 右上「方塊」：香檳色的鑽石、珍珠、金色緞帶\n3. 左下「梅花」：酒紅色絲絨、黑色蕾絲、燭光\n4. 右下「黑桃」：黑色與紫色、火焰、唇印、霓虹光\n每格的中間到下半部要留一大塊比較乾淨、顏色淡的區域（App 會在那裡放文字）。` }
export function pkBackPrompt(S3D) { return `請畫一張直式（2:3）的撲克牌牌背，畫滿整張，不要任何文字。\n${S3D}。酒紅色絲絨底、金色對稱的花紋邊框，正中間是一個金色唇印和小愛心，四個角落有小小的金色玫瑰；精緻、性感、有質感。` }
export function dboardPrompt(S3D) { return `請畫一個正面、正圓形的「情趣飛鏢靶」，放在純白色背景（#FFFFFF）正中間，四周留白，不要任何文字或數字。\n${S3D}。靶面平均分成 16 個扇形格子（像披薩切 16 片），酒紅色和黑色交錯，格子之間有細細的金色分隔線；正中間是一個小小的紅心形靶心；最外圈是一圈黑色絨布邊框，上面鑲著小小的金色愛心和水鑽。格子裡面不要畫任何圖案（App 會自己放玩具圖示）。整個靶佔畫面約 90%，正對鏡頭、不要傾斜。` }
export function dartPrompt(S3D) { return `請畫一支「愛神之箭」，放在純白色背景（#FFFFFF）正中間，四周留白，不要任何文字。\n${S3D}。箭筆直地「垂直朝上」：最上面是粉紅色的愛心形箭頭，中間是細長的金色箭桿，最下面是白色和粉紅色的羽毛；整支細長、置中，高度佔畫面約 85%。` }
export function cupidBowPrompt(S3D) { return `我上傳的圖：邱比特石像（如果有）。請畫一個可愛的 Q 版「愛神邱比特」正在拉弓，放在純白色背景（#FFFFFF）正中間，四周留白，不要任何文字。\n${S3D}。邱比特是金髮捲毛的小天使，有一對白色小翅膀，臉紅紅的帶著壞壞的笑；正面朝向畫面、身體微微抬頭，雙手把金色的弓舉高「朝正上方」拉滿，箭還沒射出（箭頭是粉紅愛心）。全身入鏡、置中，佔畫面約 80%。` }
export function toyPrompt() { return `請畫一張正方形圖片，平均分成 4×4 共 16 格，每格正中間一個可愛的物品圖示，整張是純白色背景（#FFFFFF），格子之間不要畫線、不要有任何文字。\n風格：3D 黏土質感、圓潤可愛、柔和的左上方打光，配色以酒紅、桃粉、紫色、金色為主，帶點性感又不低俗的感覺；每個圖示周圍留白、不要互相碰到。\n前 12 格依序：${TOYS.map((t, i) => `${i + 1}. ${t.n}`).join('、')}；13. 兩顆粉紅色骰子、14. 愛心撲克牌、15. 封著唇印的情書、16. 粉紅色愛心。` }
export function photoPrompt(t, S3D, REF) { return `我上傳的圖：老公照片、老婆照片（如果有「人物設定圖」也一起附上）。請畫一張直式的兩人合照：兩個人在「${t.n}」（${t.d}）的鏡子前自拍，老公拿著手機，兩個人穿著性感的睡衣或浴袍親密地靠在一起。\n${S3D}，Q 版 3 頭身。氣氛曖昧浪漫、燈光柔和，不要裸露、不要任何文字。\n${REF}` }

export const SKY = ['太陽', '滿月', '彎月', '土星（有光環）', '地球', '木星', '火星', '粉紅色愛心星球', '紫色冰晶星球', '小行星', '閃亮的金色恆星（十字光芒）', '藍白色恆星', '彗星（帶長尾巴）', '流星（斜斜劃過、長長的光尾）', '閃爍的星團', '粉紫色螺旋銀河'];
export function skyPrompt(S3D) { return `請畫一張正方形圖片，平均分成 4×4 共 16 格，每格正中間一個宇宙天體，整張是純白色背景（#FFFFFF），格子之間不要畫線、不要有任何文字。\n${S3D}，夢幻、浪漫、帶點粉紫色的光暈；每個天體周圍留白、不要碰到格子邊。\n16 格依序：\n${SKY.map((s, i) => `${i + 1}. ${s}`).join('\n')}` }
export function walkPrompt(isWife, S3D, REF) { const L = isWife ? WEAR_W : WEAR_H; return `我上傳的圖：${isWife ? '老婆' : '老公'}的「情趣衣櫃」那張 4×4 圖（請照它的服裝和順序）。請再畫一張一樣排列的正方形圖片，4×4 共 16 格，純白色背景（#FFFFFF），格子之間不要畫線、不要有任何文字。\n${S3D}，Q 版 3 頭身。每格是同一套服裝的「走路中」全身側面圖：面向右邊、一隻腳往前跨、手自然擺動，表情開心。\n16 格依序：\n${L.map((p, i) => `${i + 1}. ${p[0]}`).join('\n')}\n每格人物大小和衣櫃那張一致、腳底對齊、置中，四周留白。\n${REF}` }
export function cupidPrompt(gold, S3D) { return gold ? `我上傳的圖：邱比特石像。請把「同一尊」邱比特雕像畫成發光的版本：整尊變成閃亮的金色，周圍有溫暖的金色光芒、愛心和星星光點，翅膀微微展開、像活過來一樣，弓箭上的箭頭是粉紅色愛心。構圖、大小、姿勢和石像完全一樣，純白色背景（#FFFFFF），不要任何文字。\n${S3D}` : `請畫一尊小小的「愛神邱比特」石像，放在純白色背景（#FFFFFF）正中間，四周留白、不要任何文字。\n${S3D}。灰白色大理石質感、帶一點青苔和裂紋，邱比特是可愛的 Q 版小天使，有翅膀，拿著弓箭，站在圓形石台上，表情像在睡覺；整體是全身正面、佔畫面約 75%。` }

/* ---------- 小工具 ---------- */
const IMC = {};
function img(src) { if (!src) return null; if (!IMC[src]) { const i = new Image(); i.src = src; IMC[src] = i } const i = IMC[src]; return i.complete && i.naturalWidth ? i : null }
const KEY = new WeakMap();
/* 黑洞：去白底＋圓形淡出（舊圖沒去背也能用） */
function keyed(im) {
  if (!im) return null; let k = KEY.get(im); if (k) return k;
  const n = 256, cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, n, n);
  try { const d = g.getImageData(0, 0, n, n), p = d.data; for (let i = 0; i < p.length; i += 4) { const mn = Math.min(p[i], p[i + 1], p[i + 2]); if (mn > 205) p[i + 3] = Math.min(p[i + 3], Math.round((255 - mn) / 50 * 255)) } g.putImageData(d, 0, 0) } catch { }
  g.globalCompositeOperation = 'destination-in'; const rg = g.createRadialGradient(n / 2, n / 2, n * .3, n / 2, n / 2, n * .5); rg.addColorStop(0, '#000'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, n, n);
  KEY.set(im, cv); return cv;
}
function drawHole(c, X, x, y, r, t) {
  const g = c.createRadialGradient(x, y, r * .2, x, y, r * 1.8); g.addColorStop(0, 'rgba(200,70,255,.5)'); g.addColorStop(1, 'rgba(255,80,170,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.8, 0, 7); c.fill();
  const o = X.doc1('lrhole', '__lr_hole'), k = keyed(o && o.s ? img(o.s) : null);
  c.save(); c.translate(x, y);
  if (k) { c.rotate(t / 1300); c.drawImage(k, -r * 1.25, -r * 1.25, r * 2.5, r * 2.5) }
  else { for (let i = 0; i < 5; i++) { c.rotate(t / 1600 + i * 1.25); c.strokeStyle = ['#ff5fa2', '#b84dff', '#ff8fc3', '#7b2cff', '#ff3d8b'][i]; c.lineWidth = r * .16; c.globalAlpha = .85; c.beginPath(); c.arc(0, 0, r * (.95 - i * .14), 0, Math.PI * 1.25); c.stroke() } c.globalAlpha = 1; const h = c.createRadialGradient(0, 0, 0, 0, 0, r * .5); h.addColorStop(0, '#000'); h.addColorStop(1, 'rgba(20,0,30,0)'); c.fillStyle = h; c.beginPath(); c.arc(0, 0, r * .5, 0, 7); c.fill() }
  c.restore();
  for (let i = 0; i < 14; i++) { const a = t / 700 + i * .45, rr = r * (1.7 - ((t / 2200 + i / 14) % 1) * 1.4); c.fillStyle = i % 3 ? 'rgba(255,190,230,.8)' : 'rgba(190,140,255,.8)'; c.beginPath(); c.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8, 1.6, 0, 7); c.fill() }
}
async function compress(src, maxLen = 300000, maxSide = 1280) {
  const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src }); let k = Math.min(1, maxSide / Math.max(im.naturalWidth, im.naturalHeight)), out = '';
  for (let n = 0; n < 7; n++) { const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); out = cv.toDataURL('image/jpeg', .82 - n * .06); if (out.length < maxLen) break; k *= .82 } return out;
}
function pickFile(accept, capture) { return new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; if (capture) i.setAttribute('capture', capture); i.style.display = 'none'; document.body.appendChild(i); i.onchange = () => { const f = i.files && i.files[0]; i.remove(); if (!f) return ok(null); const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ok(null); r.readAsDataURL(f) }; i.click(); setTimeout(() => i.remove(), 120000) }) }
async function motionOK() { try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') return (await DeviceMotionEvent.requestPermission()) === 'granted'; return 'DeviceMotionEvent' in window } catch { return false } }
function onShake(cb) { let last = 0; const f = e => { const a = e.accelerationIncludingGravity || e.acceleration; if (!a) return; const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0); if (m > 21 && Date.now() - last > 220) { last = Date.now(); cb() } }; addEventListener('devicemotion', f); return () => removeEventListener('devicemotion', f) }
let AC = null; function beep(f = 660, d = .08, type = 'sine', v = .08) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.value = v; g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + d) } catch { } }
/* 刮刮樂：手指刮開蓋住的那一層 */
function scratch(cv, { label = '用手指刮開 💋', color = ['#c9c9d6', '#9a9ab0'], pct = .5, foam = false, done }) {
  const r = cv.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dp; cv.height = r.height * dp; const c = cv.getContext('2d', { willReadFrequently: true }); c.scale(dp, dp); const W = r.width, H = r.height;
  if (foam) { c.fillStyle = 'rgba(255,255,255,.92)'; c.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { const x = Math.random() * W, y = Math.random() * H, rr = 8 + Math.random() * 26, g = c.createRadialGradient(x - rr * .3, y - rr * .3, rr * .1, x, y, rr); g.addColorStop(0, '#fff'); g.addColorStop(.8, 'rgba(235,240,255,.95)'); g.addColorStop(1, 'rgba(200,210,240,.9)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill() } }
  else { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, color[0]); g.addColorStop(.5, '#eee'); g.addColorStop(1, color[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(90,40,70,.75)'; c.font = '700 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, W / 2, H / 2) }
  let fin = false, last = null, n = 0;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] };
  const rub = (e) => { if (fin) return; const [x, y] = pos(e); c.globalCompositeOperation = 'destination-out'; c.lineWidth = foam ? 46 : 38; c.lineCap = 'round'; c.beginPath(); c.moveTo(...(last || [x, y])); c.lineTo(x, y); c.stroke(); last = [x, y]; if (++n % 6 === 0) { if (foam) beep(900 + Math.random() * 600, .05, 'sine', .03); chk() } };
  const chk = () => { const d = c.getImageData(0, 0, cv.width, cv.height).data; let a = 0, t = 0; for (let i = 3; i < d.length; i += 4 * 97) { t++; if (d[i] < 40) a++ } if (a / t > pct) { fin = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = '0'; setTimeout(() => cv.remove(), 520); done && done() } };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); last = null; rub(e) }); cv.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') rub(e) }); cv.addEventListener('pointerup', () => { last = null; chk() });
}

/* ================= 資料 =================
   每個人只寫自己的一份 dy_lrs_<uid>（不會互相蓋掉），畫面上看到的是兩份合起來的結果 */
const CAP = { cards: 40, proofs: 30, coupons: 40, album: 80, hide: 20, inv: 20, log: 30, wishC: 40 };
export function blankU() { return { mig: 1, cards: [], proofs: [], coupons: [], album: [], hide: [], inv: [], done: {}, ans: {}, set: {}, wear: {}, hug: null, wishC: [], log: [], day: null, aiUsed: {} } }
export function trimU(U) { for (const k in CAP) if (Array.isArray(U[k])) U[k] = U[k].slice(-CAP[k]); const dk = Object.entries(U.done || {}); if (dk.length > 400) U.done = Object.fromEntries(dk.sort((a, b) => a[1] - b[1]).slice(-400)); const ak = Object.keys(U.aiUsed || {}); if (ak.length > 200) U.aiUsed = Object.fromEntries(ak.slice(-200).map(k => [k, 1])); return U }
/* 舊版（一份共用的 dy_lr）搬到新版：誰先打開就幫兩個人都搬好 */
export async function migrate(F, fs, me, pt) {
  const ref = id => F.doc(fs, 'users', id);
  const [o, a, b] = await Promise.all([F.getDoc(ref('dy_lr')), F.getDoc(ref('dy_lrs_' + me)), pt ? F.getDoc(ref('dy_lrs_' + pt)) : null]);
  const D = o.exists() ? o.data().x : null, has = { [me]: a.exists() && a.data().x, [pt]: b && b.exists() && b.data().x };
  if (!D || D.migrated || typeof D !== 'object') return has;
  const U = { [me]: blankU(), [pt]: blankU() }, other = u => u === me ? pt : me, by = (x, k = 'by') => x[k] && U[x[k]] ? x[k] : me;
  for (const [t, arr] of Object.entries(D.cards || {})) for (const c of arr || []) { const f = c.from && U[c.from] ? c.from : other(t); U[f].cards.push({ ...c, from: f, to: t }) }
  for (const p of D.proofs || []) U[by(p)].proofs.push(p);
  for (const p of D.coupons || []) U[by(p, 'doer')].coupons.push(p);
  for (const p of D.album || []) U[by(p)].album.push(p);
  for (const p of D.hide || []) { U[by(p)].hide.push(p); if (p.found && U[p.to]) U[p.to].done[p.id] = p.found }
  for (const p of D.inv || []) { U[by(p)].inv.push(p); if (p.ans && U[p.to]) U[p.to].ans[p.id] = p.ans }
  for (const p of D.wishC || []) U[by(p)].wishC.push(p);
  for (const p of D.log || []) U[by(p)].log.unshift(p);
  if (D.hug && U[D.hug.by]) U[D.hug.by].hug = D.hug;
  U[me].set = { theme: { v: D.theme || 'rose', ts: 1 }, light: { v: D.light || 0, ts: 1 }, lay: { v: D.lay || {}, ts: 1 }, meet: { v: D.meet || null, ts: 1 } };
  for (const [k, i] of Object.entries(D.wear || {})) U[D.wearBy && U[D.wearBy] ? D.wearBy : me].wear[k] = { i, ts: 1 };
  for (const u of [me, pt]) if (u && !has[u]) { trimU(U[u]); await F.setDoc(ref('dy_lrs_' + u), { x: U[u], ts: Date.now() }); has[u] = U[u] }
  await F.setDoc(ref('dy_lr'), { x: { ...D, migrated: Date.now() }, ts: Date.now() });
  return has;
}
/* 合起來的畫面狀態 */
export function view(me, pt, A, B) {
  A = A || blankU(); B = B || blankU();
  const lt = k => { const a = (A.set || {})[k], b = (B.set || {})[k]; return (!b || (a && a.ts >= b.ts)) ? a : b };
  const v = k => (lt(k) || {}).v, doneAll = { ...(A.done || {}), ...(B.done || {}) };
  const wear = {}, wearBy = {}; for (const u of [me, pt]) { const a = (A.wear || {})[u], b = (B.wear || {})[u], x = !b || (a && a.ts >= b.ts) ? a : b; if (x) { wear[u] = x.i; wearBy[u] = x === a ? me : pt; wear[u + '_ts'] = x.ts } }
  const td = today(), cnt = U => U.day && U.day.d === td ? U.day.n : 0;
  return {
    theme: v('theme') || 'rose', light: v('light') || 0, zoom: v('zoom') || {}, lay: v('lay') || {}, cur: v('cur') || null, meet: v('meet') || null, wear, wearBy,
    cardsIn: (B.cards || []).filter(c => c.to === me && !(A.done || {})[c.id]), cardsOut: (A.cards || []).filter(c => !(B.done || {})[c.id]),
    proofsIn: (B.proofs || []).filter(p => p.to === me && !(A.done || {})[p.id]), proofsOut: (A.proofs || []).filter(p => !(B.done || {})[p.id]),
    coupons: [...(A.coupons || []), ...(B.coupons || [])].filter(x => !doneAll[x.id]).sort((a, b) => b.ts - a.ts),
    album: [...(A.album || []), ...(B.album || [])].sort((a, b) => b.ts - a.ts),
    hideIn: (B.hide || []).filter(x => x.to === me && !(A.done || {})[x.id]), hideOut: (A.hide || []).map(x => ({ ...x, found: (B.done || {})[x.id] })).reverse(),
    invIn: (B.inv || []).filter(x => x.to === me && !(A.ans || {})[x.id]), invOut: (A.inv || []).map(x => ({ ...x, ans: (B.ans || {})[x.id] })).reverse(),
    hug: B.hug && B.hug.to === me ? B.hug : null,
    wishC: [...(A.wishC || []), ...(B.wishC || [])],
    log: [...(A.log || []), ...(B.log || [])].sort((a, b) => b.ts - a.ts).slice(0, 30),
    candles: cnt(A) + cnt(B),
  };
}
/* 星空山丘的邱比特：有沒有東西在等我 */
export function matchCount(a, b, wishC) { a = a || {}; b = b || {}; const ids = [...WISH.flatMap((g, gi) => g[1].map((t, i) => wishId(gi, i))), ...(wishC || []).map(x => x.id)]; return ids.filter(id => a[id] === 1 && b[id] === 1).length }
export function cupidOf(me, pt, A, B, L, WA, WB, seenMatch, seenWear) { const V = view(me, pt, A, B), m = matchCount((WA || {}).a, (WB || {}).a, V.wishC), n = { online: L && L.at && Date.now() - L.at < 50000 ? 1 : 0, match: Math.max(0, m - (seenMatch || 0)), wear: V.wearBy[me] === pt && (V.wear[me + '_ts'] || 0) > (seenWear || 0) ? 1 : 0 }; n.total = n.online + n.match + n.wear; return n }
export function pending(me, pt, A, B, hugSeen) { const V = view(me, pt, A, B), n = { cards: V.cardsIn.length, proofs: V.proofsIn.length, hide: V.hideIn.length, inv: V.invIn.length, hug: V.hug && V.hug.ts > (hugSeen || 0) ? 1 : 0 }; n.total = n.cards + n.proofs + n.hide + n.inv + n.hug; return n }

/* ================= 🔭 望遠鏡裡的宇宙 ================= */
/* 天體擺放：x、y 是在全景裡的位置，z 是大小（相對畫面高度），p 是視差（越大越近、移動越快） */
const SKYPOS = [[0, .06, .26, .3, .6], [1, .3, .17, .15, .75], [2, .9, .72, .09, 1.2], [3, .44, .64, .2, 1.1], [4, .18, .72, .13, 1.25], [5, .55, .2, .17, .85], [6, .8, .26, .07, 1], [7, .97, .42, .11, 1.15], [8, .37, .86, .08, 1.3], [9, .63, .82, .06, 1.35], [10, .14, .1, .06, .7], [11, .74, .1, .05, .8], [14, .52, .47, .12, .55], [15, .25, .44, .22, .5]];
function skyFallback(c, i, x, y, r, t) {
  if (i === 0) { r *= .55; const g = c.createRadialGradient(x, y, r * .1, x, y, r * 1.6); g.addColorStop(0, '#fff6c8'); g.addColorStop(.35, '#ffc24d'); g.addColorStop(.6, 'rgba(255,120,60,.35)'); g.addColorStop(1, 'rgba(255,90,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.6, 0, 7); c.fill(); return }
  if (i === 1 || i === 2) { c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(x, y, r * .5, 0, 7); c.fill(); if (i === 2) { c.fillStyle = '#0b0618'; c.beginPath(); c.arc(x + r * .22, y - r * .08, r * .45, 0, 7); c.fill() } else { c.fillStyle = 'rgba(180,170,150,.5)';[[-.15, -.1, .1], [.15, .12, .07], [.05, -.22, .05]].forEach(([a, b, s]) => { c.beginPath(); c.arc(x + a * r, y + b * r, s * r, 0, 7); c.fill() }) } return }
  if (i === 3) { c.fillStyle = '#e8c48a'; c.beginPath(); c.arc(x, y, r * .35, 0, 7); c.fill(); c.strokeStyle = 'rgba(240,215,160,.85)'; c.lineWidth = r * .07; c.beginPath(); c.ellipse(x, y, r * .62, r * .17, -.35, 0, 7); c.stroke(); return }
  if (i === 4) { c.fillStyle = '#3d7bff'; c.beginPath(); c.arc(x, y, r * .45, 0, 7); c.fill(); c.fillStyle = '#5fd07a'; c.beginPath(); c.ellipse(x - r * .1, y - r * .08, r * .18, r * .12, .5, 0, 7); c.fill(); return }
  if (i === 5 || i === 6 || i === 7 || i === 8 || i === 9) { c.fillStyle = ['', '', '', '', '', '#d9a77a', '#d8553a', '#ff7fb6', '#b9a2ff', '#8a7d74'][i]; c.beginPath(); c.arc(x, y, r * .42, 0, 7); c.fill(); return }
  if (i === 10 || i === 11) { const s = r * (.35 + .1 * Math.sin(t / 300 + i)); c.fillStyle = i === 10 ? '#ffe9a0' : '#cfe6ff'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? s * .25 : s; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) } c.fill(); return }
  if (i === 14 || i === 15) { const g = c.createRadialGradient(x, y, 0, x, y, r * .6); g.addColorStop(0, 'rgba(255,220,255,.7)'); g.addColorStop(1, 'rgba(160,90,255,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * .6, r * .3, -.4, 0, 7); c.fill() }
}
export async function openCosmos(X) {
  if (document.getElementById('lrCos')) return;
  document.body.classList.add('lrOn');
  const V = document.createElement('div'); V.id = 'lrCos';
  V.style.cssText = 'position:fixed;inset:0;z-index:8700;background:#000;touch-action:none;color:#fff';
  V.innerHTML = `<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><button type="button" id="lcX" style="position:absolute;top:calc(env(safe-area-inset-top) + 10px);left:12px;background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:99px;height:38px;padding:0 14px;font-size:14px">✕ 放下望遠鏡</button><div id="lcH" style="position:absolute;bottom:calc(env(safe-area-inset-bottom) + 28px);left:0;right:0;text-align:center;color:#ffd6ea;font-size:15px;pointer-events:none;text-shadow:0 1px 6px #000">👆 左右滑動看看宇宙，找到那個黑洞…</div>`;
  document.body.appendChild(V);
  const cv = V.querySelector('canvas'), c = cv.getContext('2d'); let w = 0, h = 0, run = true, fb = null;
  const size = () => { const dp = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * dp; cv.height = h * dp; c.setTransform(dp, 0, 0, dp, 0, 0); fb = null }; addEventListener('resize', size); size();
  const stars = Array.from({ length: 160 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + .4, Math.random() * 9]);
  let off = w * .2, vel = 0, drag = null, moved = 0, zoom = null, t0 = performance.now(), mets = [], nextMet = performance.now() + 800;
  function pano() {
    const o = X.doc1('lrcos', '__lr_cosmos'), im = o && o.s ? img(o.s) : null;
    if (im) { const s = h / im.naturalHeight, pw = Math.max(im.naturalWidth * s, w * 1.3); return { pw, draw: x => c.drawImage(im, x, 0, pw, h) } }
    const pw = w * 2.6;
    if (!fb || fb.width !== Math.round(pw)) { fb = document.createElement('canvas'); fb.width = Math.round(pw); fb.height = Math.round(h); const g = fb.getContext('2d'); const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#05030f'); bg.addColorStop(1, '#1a0830'); g.fillStyle = bg; g.fillRect(0, 0, pw, h); [[.15, .3, '#ff4fa0'], [.4, .7, '#7b2cff'], [.62, .25, '#ff6fc8'], [.85, .6, '#4a3cff'], [.97, .35, '#ff4fa0']].forEach(([x, y, col]) => { const r = h * .5, rg = g.createRadialGradient(x * pw, y * h, 0, x * pw, y * h, r); rg.addColorStop(0, col + '55'); rg.addColorStop(1, col + '00'); g.fillStyle = rg; g.fillRect(0, 0, pw, h) }); g.save(); g.translate(0, h * .55); g.rotate(-.18); const mw = g.createLinearGradient(0, -h * .12, 0, h * .12); mw.addColorStop(0, 'rgba(255,230,255,0)'); mw.addColorStop(.5, 'rgba(255,230,255,.18)'); mw.addColorStop(1, 'rgba(255,230,255,0)'); g.fillStyle = mw; g.fillRect(-pw * .1, -h * .12, pw * 1.3, h * .24); g.restore(); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .8})`; g.fillRect(Math.random() * pw, Math.random() * h, 1.2, 1.2) } }
    return { pw, draw: x => c.drawImage(fb, x, 0, pw, h) };
  }
  const wrapX = (x, L) => { x = ((x % L) + L) % L; return x > L - w * .3 ? x - L : x };
  function draw(t) {
    if (!run) return; requestAnimationFrame(draw);
    const P = pano(), pw = P.pw; if (!drag && !zoom) { off += vel; vel *= .94 } off = ((off % pw) + pw) % pw;
    c.save();
    if (zoom) { const k = Math.min(1, (t - zoom.t) / 1100), s = 1 + k * k * 9; c.translate(zoom.x, zoom.y); c.scale(s, s); c.rotate(k * 1.2); c.translate(-zoom.x, -zoom.y); if (k >= 1 && !zoom.done) { zoom.done = 1; X.enter(); setTimeout(close, 900) } }
    P.draw(-off); P.draw(pw - off); if (pw - off < w) P.draw(2 * pw - off);
    for (const s of stars) { c.globalAlpha = .25 + .75 * Math.abs(Math.sin(t / 800 + s[3])); c.fillStyle = '#fff'; c.fillRect(s[0] * w, s[1] * h, s[2], s[2]) } c.globalAlpha = 1;
    // 天體：太陽、月亮、行星、恆星、星團、銀河（有視差，滑動時有遠近感）
    const sk = X.sheet16('lrsky', '__lr_sky');
    for (const [i, fx, fy, fz, p] of SKYPOS) { const L = pw * p, x = wrapX(fx * L - off * p, L), y = fy * h + Math.sin(t / 3000 + i) * 4, r = fz * h; if (x < -r * 2 || x > w + r * 2) continue; const im = sk && sk.s && sk.s[i] ? img(sk.s[i]) : null;
      if (i === 0) { const g = c.createRadialGradient(x, y, r * .2, x, y, r * .95); g.addColorStop(0, 'rgba(255,210,120,.4)'); g.addColorStop(1, 'rgba(255,140,80,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * .95 * (1 + .03 * Math.sin(t / 700)), 0, 7); c.fill() }
      if (im) { c.save(); c.translate(x, y); if (i === 10 || i === 11) { const k = 1 + .15 * Math.sin(t / 260 + i); c.scale(k, k) } else if (i === 15 || i === 14) c.rotate(t / 20000); else if (i === 9) c.rotate(t / 4000); c.drawImage(im, -r / 2, -r / 2, r, r); c.restore() } else skyFallback(c, i, x, y, r, t) }
    // 彗星慢慢飄過
    { const L = pw * .9, x = wrapX(.85 * L - off * .9 + t * .006, L), y = h * .1, r = h * .14, im = sk && sk.s && sk.s[12] ? img(sk.s[12]) : null; if (x > -r && x < w + r) { if (im) c.drawImage(im, x - r / 2, y - r / 2, r, r); else { const g = c.createLinearGradient(x, y, x + r, y - r * .3); g.addColorStop(0, 'rgba(200,240,255,.9)'); g.addColorStop(1, 'rgba(200,240,255,0)'); c.strokeStyle = g; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r, y - r * .3); c.stroke() } } }
    // 常態流星：每 1.5～3.5 秒一顆
    if (t > nextMet) { mets.push({ x: Math.random() * w * 1.1, y: Math.random() * h * .5, t, s: .7 + Math.random() * .6 }); nextMet = t + 1500 + Math.random() * 2000 }
    const mi = sk && sk.s && sk.s[13] ? img(sk.s[13]) : null;
    mets = mets.filter(m => { const k = (t - m.t) / 900; if (k > 1) return false; const x = m.x - k * 260 * m.s, y = m.y + k * 140 * m.s; c.globalAlpha = 1 - k; if (mi) { c.save(); c.translate(x, y); c.rotate(Math.atan2(140, -260) + Math.PI); const r = h * .12 * m.s; c.drawImage(mi, -r / 2, -r / 2, r, r); c.restore() } else { c.strokeStyle = '#fff0fa'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 70 * m.s, y - 38 * m.s); c.stroke() } c.globalAlpha = 1; return true });
    let hx = pw * .68 - off; if (hx < -pw / 2) hx += pw; if (hx > pw / 2 + w) hx -= pw; const hy = h * .42, r = Math.min(w, h) * .1 * (1 + .06 * Math.sin(t / 500));
    drawHole(c, X, hx, hy, r, t); V._hole = [hx, hy, r];
    c.restore();
    if (!zoom && (hx < -r || hx > w + r)) { const left = hx < 0; c.fillStyle = 'rgba(255,150,210,' + (.5 + .4 * Math.sin(t / 300)) + ')'; c.font = '28px serif'; c.textAlign = 'center'; c.fillText(left ? '◀' : '▶', left ? 24 : w - 24, hy) }
    const k = Math.min(1, (t - t0) / 1200), R = Math.max(w, h) * (.25 + k * .65);
    const g = c.createRadialGradient(w / 2, h / 2, R * .82, w / 2, h / 2, R); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (zoom) { const kk = Math.min(1, (t - zoom.t) / 1100); c.fillStyle = `rgba(10,0,20,${kk})`; c.fillRect(0, 0, w, h) }
  }
  requestAnimationFrame(draw);
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, o: off }; moved = 0; vel = 0; cv.setPointerCapture(e.pointerId) });
  cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx)); const no = drag.o - dx; vel = (no - off) * .9; off = no });
  cv.addEventListener('pointerup', e => { const d = drag; drag = null; if (!d || moved > 8 || zoom) return; const [hx, hy, r] = V._hole || [0, 0, 0]; if (Math.hypot(e.clientX - hx, e.clientY - hy) < r * 1.7) { vel = 0; zoom = { x: hx, y: hy, t: performance.now() }; V.querySelector('#lcH').textContent = '🌀 被吸進去了……'; beep(220, 1.2, 'sawtooth', .05) } else V.querySelector('#lcH').textContent = '找到黑洞後點它 🌀' });
  function close() { run = false; removeEventListener('resize', size); V.remove(); if (!document.getElementById('lrV')) document.body.classList.remove('lrOn') }
  V.querySelector('#lcX').onclick = close;
  return { close };
}

/* ================= 💋 情色小窩 ================= */
export async function openLove(X) {
  if (document.getElementById('lrV')) return;
  document.body.classList.add('lrOn');
  const me = X.uid, pt = X.partner, [HU, WU] = X.pair || [];
  const nm = u => u === me ? '我' : X.name(u);
  const css = document.createElement('style'); css.id = 'lrCss'; css.textContent = `
  .lrV{position:fixed;inset:0;z-index:8800;background:#0b0610;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);touch-action:none;font-size:15px}
  .lrTop{display:flex;align-items:center;gap:6px;padding:8px 10px}.lrTop b{flex:1;font-size:15px;line-height:1.25}.lrTop button,.lrBar button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:99px;height:36px;padding:0 12px;font-size:14px;flex:none}
  .lrHeart{display:flex;align-items:center;gap:6px;font-size:12px;padding:0 12px 4px;color:#ffc6dc}.lrHeart i{flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.15);overflow:hidden}.lrHeart i em{display:block;height:100%;background:linear-gradient(90deg,#ff6fae,#ff3d6e)}
  .lrSub{display:flex;gap:6px;padding:0 10px 6px;font-size:12px}.lrSub button{background:rgba(255,255,255,.1);color:#ffd6ea;border:0;border-radius:99px;padding:4px 10px;font-size:12px}.lrSub .on{background:rgba(60,200,120,.25);color:#b9ffd6}
  .lrWrap{flex:1;position:relative;overflow:hidden;min-height:0}.mnCard{background:linear-gradient(160deg,#3a0d24,#1d0a1a);border:1px solid #ff8fc3;border-radius:18px;padding:6px 12px;margin:10px 0}.mnI{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px dashed rgba(255,255,255,.12)}.mnI:last-child{border:0}.mnI>div{flex:1}.mnI b{display:block;font-size:15px}.mnI small{display:block;font-size:12.5px;color:#e8c9d8;line-height:1.45}.mnK{font-size:22px;font-weight:900;min-width:44px;text-align:center}.mnV{padding:6px 10px!important;font-size:16px!important}.mnNew{font-size:11px;color:#ffd76a}.pkRate{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0}.pkRate button.on{background:rgba(60,200,120,.3)!important}.pkRate b{font-size:22px;cursor:pointer}.pkDex{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.pkDex button{padding:6px 0!important;font-size:12px!important;display:flex;flex-direction:column;align-items:center;border-radius:8px!important;background:rgba(255,255,255,.08)!important;color:#d9b3ff}.pkDex button.red{color:#ff8fc3}.pkDex button.on{background:rgba(255,95,162,.25)!important}.pkDex b{font-size:15px}.pkDeck{position:relative;width:110px;height:160px;margin:14px auto}.pkDeck i{position:absolute;inset:0;border-radius:12px;box-shadow:0 6px 16px rgba(0,0,0,.5);border:3px solid #fff}.pkDeck.sh i:nth-child(1){animation:pkSh .6s}.pkDeck.sh i:nth-child(3){animation:pkSh .6s reverse}@keyframes pkSh{30%{transform:translate(-40px,0) rotate(-12deg)}60%{transform:translate(40px,0) rotate(12deg)}}.pkFlip{width:min(260px,76%)}.pkFlip .bk{border:4px solid #fff}.pkF{position:absolute;inset:0;border-radius:16px;border:2px solid #eee;color:var(--c);display:flex;flex-direction:column;align-items:center;padding:12px 14px;text-align:center;background:#fff}.pkC{position:absolute;left:8px;top:6px;font-weight:800;font-size:16px;line-height:1}.pkC2{left:auto;top:auto;right:8px;bottom:6px;transform:rotate(180deg)}.pkArt{width:84%;height:38%;border-radius:12px;margin-top:14px;display:flex;align-items:center;justify-content:center;font-size:54px}.pkN{font-size:22px;font-weight:900;margin-top:10px}.pkS{font-size:12px;opacity:.75;margin:2px 0 6px}.pkD{font-size:13.5px;line-height:1.55;color:#3a1d2e}.pk3{display:flex;gap:10px;justify-content:center;margin:10px 0}.pk3 button{width:28%;aspect-ratio:2/3;border-radius:12px;border:3px solid #fff!important;box-shadow:0 6px 16px rgba(0,0,0,.5);transition:transform .2s}.pk3 button:active{transform:scale(.95) translateY(-6px)}.lrLoad{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);background:rgba(0,0,0,.55);border-radius:99px;padding:10px 18px;font-size:14px;color:#ffd6ea;pointer-events:none;animation:lrBeat 1.2s infinite}.lrZ{display:none}.lrEdit .lrZ{display:inline-block}.lrWrap>canvas{position:absolute;inset:0;width:100%;height:100%}
  /* 對話框疊在房間圖片下緣，不佔版面，房間不會被放大裁切 */.lrPicOv{position:absolute;inset:0;z-index:50;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;animation:lrPicIn .35s ease-out}.lrPicOv.boom{background:rgba(0,0,0,0);transition:background 2.4s}.lrPicOv img,.lrPicOv video{max-width:100%;max-height:100%;object-fit:contain;transition:opacity .15s}.lrPicS{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 18px);left:50%;transform:translateX(-50%);border:0;border-radius:99px;padding:8px 16px;background:rgba(255,255,255,.18);color:#fff;font-size:14px}.lrPicOv.boom .lrPicS{display:none}.lrPicOv canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.lrPicT{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:50%;transform:translateX(-50%);background:rgba(255,95,168,.9);color:#fff;padding:6px 14px;border-radius:99px;font-size:14px;font-weight:700;white-space:nowrap}.lrPicOv.boom .lrPicT{opacity:0;transition:opacity .4s}@keyframes lrPicIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
  .lrDock{position:absolute;left:0;right:0;bottom:0;z-index:3;pointer-events:none}.lrDock>*{pointer-events:auto}.lrDock:has(.lrChat:not(.hide)){background:linear-gradient(rgba(11,6,16,0),rgba(11,6,16,.55) 30%,rgba(11,6,16,.8));padding:16px 0 8px}
  .lrMini{display:flex;flex-direction:column;gap:4px;max-height:84px;overflow-y:auto;padding:6px 10px 0;touch-action:pan-y}.lrMini.hide{display:none}.lrMini div{max-width:80%;padding:5px 10px;border-radius:12px;font-size:14px;line-height:1.35;background:rgba(255,255,255,.92);color:#3a1030;align-self:flex-start;word-break:break-word}.lrMini div.m{align-self:flex-end;background:#ff5fa8;color:#fff}.lrMini small{opacity:.6;font-size:11px;margin-inline-start:6px;white-space:nowrap}
  .lrChat{display:flex;gap:6px;padding:6px 8px 0}.lrChat.hide{display:none}.lrChat input{flex:1;min-width:0;height:40px;border-radius:99px;border:0;padding:0 14px;font-size:16px;background:rgba(255,255,255,.92);color:#222}.lrChat button{height:40px;border:0;border-radius:99px;padding:0 12px;font-size:14px;background:#ff5fa8;color:#fff;flex:none}.lrChat button.g{background:rgba(255,255,255,.14)}.lrHist{max-height:46vh;overflow:auto;display:flex;flex-direction:column;gap:6px;margin-top:8px}.lrHist div{max-width:82%;padding:7px 11px;border-radius:14px;font-size:14px;line-height:1.4;background:rgba(255,255,255,.14);word-break:break-word}.lrHist .m{align-self:flex-end;background:#ff5fa8}.lrHist small{display:block;opacity:.65;font-size:11px}
  .lrBar{display:flex;gap:6px;padding:8px;overflow-x:auto;touch-action:pan-x}.lrBar button{height:46px;border-radius:14px;padding:0 12px;font-size:13px;position:relative}.lrBar .dot::after{content:'';position:absolute;top:5px;right:5px;width:9px;height:9px;border-radius:9px;background:#ff3d6e;box-shadow:0 0 6px #ff3d6e}
  .lrHunt{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:rgba(255,200,60,.92);color:#3a1d00;border-radius:99px;padding:7px 14px;font-size:13px;font-weight:700;z-index:3;display:flex;gap:8px;align-items:center}.lrHunt button{background:rgba(0,0,0,.15);border:0;border-radius:99px;padding:2px 8px;color:#3a1d00}
  .lrP{position:absolute;left:8px;right:8px;bottom:8px;max-height:72%;overflow-y:auto;background:rgba(28,12,26,.96);border:1px solid rgba(255,120,180,.35);border-radius:20px;padding:14px;touch-action:pan-y;box-shadow:0 10px 40px rgba(0,0,0,.6);animation:lrUp .28s cubic-bezier(.2,.8,.2,1);z-index:5}.lrP.lrBig{max-height:90%;top:8px}
  @keyframes lrUp{from{transform:translateY(30px);opacity:0}}
  .lrP h3{margin:0 0 8px;font-size:17px}.lrP p{margin:6px 0;line-height:1.55}.lrP small{color:#d9b3c8;display:block;line-height:1.45}.lrP .row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
  .lrP button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:12px;padding:10px 12px;font-size:14px}.lrP button.go{background:linear-gradient(135deg,#ff5fa2,#c2185b);font-weight:700}.lrP button.on{outline:2px solid #ff8fc3;background:rgba(255,95,162,.3)}.lrP button:disabled{opacity:.4}
  .lrP .x{float:right;background:none;font-size:18px;padding:2px 6px;position:sticky;top:0}
  .lrTabs{display:flex;gap:6px;margin:0 0 10px}.lrTabs button{flex:1;padding:8px 6px;font-size:13px}
  .lrGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.lrGrid button{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;padding:8px 2px;line-height:1.2}.lrGrid img{width:52px;height:52px;object-fit:contain}.lrGrid span{font-size:30px}
  .lrD3{display:flex;gap:30px;justify-content:center;perspective:700px;margin:22px 0 18px}.cube{width:100px;height:100px;position:relative;transform-style:preserve-3d;transition:transform 1.7s cubic-bezier(.15,.75,.2,1)}
  .cube>div{position:absolute;inset:0;border-radius:18px;background:linear-gradient(145deg,#ff9ccc,#d81b60);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:17px;color:#fff;border:2px solid rgba(255,255,255,.55);backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:6px;box-shadow:inset 0 0 18px rgba(255,255,255,.35)}
  .cube.b>div{background:linear-gradient(145deg,#c08bff,#6a1b9a)}.cube.c>div{background:linear-gradient(145deg,#ffd76a,#c27b00)}.lrD3.d3{gap:14px}.lrD3.d3 .cube{width:84px;height:84px}.lrD3.d3 .cube>div{font-size:15px}.lrD3.d3 .f0{transform:translateZ(42px)}.lrD3.d3 .f1{transform:rotateY(90deg) translateZ(42px)}.lrD3.d3 .f2{transform:rotateY(180deg) translateZ(42px)}.lrD3.d3 .f3{transform:rotateY(-90deg) translateZ(42px)}.lrD3.d3 .f4{transform:rotateX(90deg) translateZ(42px)}.lrD3.d3 .f5{transform:rotateX(-90deg) translateZ(42px)}
  .f0{transform:translateZ(50px)}.f1{transform:rotateY(90deg) translateZ(50px)}.f2{transform:rotateY(180deg) translateZ(50px)}.f3{transform:rotateY(-90deg) translateZ(50px)}.f4{transform:rotateX(90deg) translateZ(50px)}.f5{transform:rotateX(-90deg) translateZ(50px)}
  .lrRes{text-align:center;font-size:22px;font-weight:800;margin:6px 0;min-height:30px;color:#ffd1e6;text-shadow:0 0 12px #ff3d8b}
  .lrRing{width:120px;height:120px;border-radius:50%;margin:10px auto;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;background:conic-gradient(#ff3d8b var(--p,0%),rgba(255,255,255,.1) 0)}.lrRing>span{width:96px;height:96px;border-radius:50%;background:#1c0c1a;display:flex;align-items:center;justify-content:center}
  .lrDecks{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0}.lrDecks button{aspect-ratio:2/3;border-radius:12px;padding:4px;display:flex;flex-direction:column;justify-content:flex-end;font-size:12px;font-weight:700;background-size:cover;background-position:center;box-shadow:0 4px 12px rgba(0,0,0,.5);text-shadow:0 1px 4px #000}
  .lrFlip{perspective:900px;width:min(200px,58%);aspect-ratio:2/3;margin:12px auto}.lrFlip .in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.3,1.4,.5,1)}.lrFlip.on .in{transform:rotateY(180deg)}
  .lrFlip .bk,.lrFlip .fc{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;background-size:cover;background-position:center;box-shadow:0 10px 30px rgba(0,0,0,.6);overflow:hidden}
  .lrFlip .fc{transform:rotateY(180deg);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;text-align:center}.lrFlip .fc b{font-size:13px;opacity:.9;margin-bottom:8px}.lrFlip .fc p{background:rgba(255,255,255,.88);color:#3a0d1f;border-radius:12px;padding:12px;font-size:15px;font-weight:700;line-height:1.5;margin:0}
  .lrCard{position:relative;border-radius:18px;padding:18px;background:linear-gradient(150deg,#4a1030,#1d0a1a);border:1px solid #ff6fae;font-size:16px;line-height:1.6;margin:10px 0;overflow:hidden;min-height:90px}.lrCard canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;border-radius:18px}
  .lrLog{font-size:13px;color:#e8c9d8;border-top:1px solid rgba(255,255,255,.1);padding-top:8px;margin-top:8px}.lrLog div{margin:4px 0}
  .lrWish{display:flex;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px}.lrWish span{flex:1}.lrWish button{padding:6px 8px;font-size:14px;border-radius:10px}
  .lrMatch{background:linear-gradient(135deg,rgba(255,61,139,.3),rgba(140,60,255,.3));border-radius:12px;padding:10px 12px;margin:6px 0;font-weight:700}
  .lrAlb{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.lrAlb button{text-align:left;font-size:12px;line-height:1.4;border-radius:12px;padding:10px;background:linear-gradient(150deg,#4a1030,#2a0c22)}
  .lrShaker{font-size:96px;text-align:center;margin:14px 0;user-select:none;-webkit-user-select:none;transition:transform .1s}.lrShaker.s{animation:lrSh .22s}@keyframes lrSh{0%{transform:rotate(-18deg) translateY(-6px)}50%{transform:rotate(18deg) translateY(6px)}100%{transform:none}}
  .lrGlass{width:110px;height:150px;margin:10px auto;position:relative}.lrGlass i{position:absolute;left:0;right:0;top:0;height:95px;clip-path:polygon(0 0,100% 0,52% 100%,48% 100%);background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,.05));border-top:3px solid rgba(255,255,255,.7)}.lrGlass em{position:absolute;left:8%;right:8%;top:14px;height:72px;clip-path:polygon(0 0,100% 0,52% 100%,48% 100%);animation:lrFill 1.2s ease-out}.lrGlass b{position:absolute;left:50%;top:94px;width:4px;height:44px;background:rgba(255,255,255,.6);transform:translateX(-50%)}.lrGlass u{position:absolute;left:50%;bottom:0;width:60px;height:6px;border-radius:6px;background:rgba(255,255,255,.6);transform:translateX(-50%)}
  @keyframes lrFill{from{clip-path:polygon(48% 100%,52% 100%,52% 100%,48% 100%)}}
  .lrHold{width:170px;height:170px;margin:14px auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:74px;background:conic-gradient(#ff3d8b var(--p,0%),rgba(255,255,255,.1) 0);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;transition:transform .15s}.lrHold.on{transform:scale(.94)}.lrHold span{width:142px;height:142px;border-radius:50%;background:#26101f;display:flex;align-items:center;justify-content:center;animation:lrBeat 1s infinite}@keyframes lrBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.08)}30%{transform:scale(.98)}45%{transform:scale(1.05)}}
  .lrFly{position:absolute;pointer-events:none;font-size:26px;animation:lrFly 1.8s ease-out forwards;z-index:9}@keyframes lrFly{to{transform:translate(var(--dx),-260px) scale(1.6) rotate(var(--r));opacity:0}}
  .lrSwirl{position:fixed;inset:0;z-index:9200;pointer-events:none;background:radial-gradient(circle at 50% 50%,#000 0,#1a0026 30%,transparent 70%);animation:lrSw 1s ease-in forwards}@keyframes lrSw{0%{transform:scale(.1) rotate(0);opacity:0}40%{opacity:1}100%{transform:scale(3) rotate(540deg);opacity:1}}
  .lrSwirl.out{animation:lrSwO .8s ease-out forwards}@keyframes lrSwO{0%{transform:scale(3) rotate(0);opacity:1}100%{transform:scale(.1) rotate(-360deg);opacity:0}}
  .lrPv{width:100%;border-radius:14px;display:block}.lrMic{width:84px;height:84px;border-radius:50%;font-size:36px!important;margin:8px auto;display:block}.lrMic.on{background:#e0103a!important;animation:lrBeat 1s infinite}
  @media (prefers-reduced-motion:reduce){.lrSwirl,.cube,.lrFly,.lrHold span{animation:none;transition:none}}`;
  document.head.appendChild(css);
  const V = document.createElement('div'); V.id = 'lrV'; V.className = 'lrV';
  V.innerHTML = `<div class="lrTop"><button id="lrX" type="button">🌀 離開</button><b id="lrT">情色小窩</b><button id="lrTheme" type="button">🏩 換房間</button><button id="lrZm" class="lrZ" type="button">🔍－</button><button id="lrZp" class="lrZ" type="button">🔍＋</button><button id="lrEd" type="button">🛠️</button></div>
  <div class="lrSub"><button type="button" id="lrMeet">💞 設定見面日</button><button type="button" id="lrOn">⚪ 對方不在</button></div>
  <div class="lrWrap" id="lrW"><canvas id="lrC"></canvas><div class="lrDock"><div class="lrMini hide" id="lrMini"></div><div class="lrChat hide" id="lrChat"><input id="lrSay" maxlength="60" enterkeyhint="send" autocomplete="off" placeholder="說句話，會冒在你的角色頭上…"><button type="button" class="g" id="lrPic" aria-label="傳照片">📷</button><button type="button" id="lrSayGo">送出</button><button type="button" class="g" id="lrSayH" aria-label="對話紀錄">🕘</button></div></div></div>
  <div class="lrBar"><button data-a="chat" type="button" id="bChat">💬 聊天</button><button data-a="menu" type="button" id="bMenu">🍽️ 今晚菜單</button><button data-a="dice" type="button">🎲 命令骰</button><button data-a="pk" type="button">🃏 撲克牌</button><button data-a="dex" type="button">📖 圖鑑</button><button data-a="show" type="button">💃 走秀</button><button data-a="wish" type="button" id="bWish">💘 默契清單</button><button data-a="wear" type="button">👗 衣櫃</button><button data-a="light" type="button">💡 燈光</button><button data-a="music" type="button">🎵 音樂</button></div>`;
  document.body.appendChild(V);
  const $ = s => V.querySelector(s), W = $('#lrW'), cv = $('#lrC'), c = cv.getContext('2d');
  const F = X.F, fs = X.fs, dref = id => F.doc(fs, 'users', id);
  const U = { me: blankU(), pt: blankU() }; let D = view(me, pt, U.me, U.pt), AI = null, aiBusy = false;
  let curOff = 0, BL = {}, blT = 0, CH = [], R = {}, HAND = 0, TPOSE = null, TAPS = {}, SHOW = null, seen0 = false, edit = false, panel = null, pcl = [], run = true, audio = null, hunt = false, huntMiss = 0, layDraft = null;
  const LV = { me: {}, pt: {} }, WS = { me: {}, pt: {} }, SAY = {}, HIST = [], pcl0 = []; let SB = [];
  /* ---------- 存檔：只寫自己那一份 ---------- */
  const saveMe = async patch => { U.me = trimU({ ...U.me, ...patch }); D = view(me, pt, U.me, U.pt); ui(); try { await F.setDoc(dref('dy_lrs_' + me), { x: U.me, ts: Date.now() }) } catch (e) { X.toast('儲存失敗，請確認網路') } };
  const act = (patch = {}, msg) => { const td = today(), day = U.me.day && U.me.day.d === td ? { d: td, n: U.me.day.n + 1 } : { d: td, n: 1 }; return saveMe({ ...patch, day, ...(msg ? { log: [...(U.me.log || []), { t: msg, by: me, ts: Date.now() }] } : {}) }) };
  const setS = (k, v, extra = {}) => saveMe({ set: { ...(U.me.set || {}), [k]: { v, ts: Date.now() } }, ...extra });
  const done = (...ids) => { const d = { ...(U.me.done || {}) }; ids.forEach(i => d[i] = Date.now()); return d };
  const push = (k, item) => [...(U.me[k] || []), { id: uid6(), ts: Date.now(), ...item }];
  const live = p => { LV.me = { ...LV.me, ...p, at: p.at === 0 ? 0 : Date.now() }; F.setDoc(dref('dy_lrl_' + me), { x: LV.me, ts: Date.now() }).catch(() => { }) };
  let wsT = 0; const saveWish = () => { clearTimeout(wsT); wsT = setTimeout(() => F.setDoc(dref('dy_lrw_' + me), { x: WS.me, ts: Date.now() }).catch(() => X.toast('儲存失敗')), 500) };
  const prev = { cards: -1, proofs: -1, hide: -1, inv: -1, wear: null, hug: 0, meet: null };
  const subs = [];
  Promise.race([migrate(F, fs, me, pt), new Promise(r => setTimeout(() => r(null), 6000))]).then(has => { if (!has) return; if (has[me] && !U.me.cards.length) U.me = { ...blankU(), ...has[me] }; if (has[pt] && !U.pt.cards.length) U.pt = { ...blankU(), ...has[pt] }; D = view(me, pt, U.me, U.pt); ui() }).catch(e => console.warn(e));
  subs.push(F.onSnapshot(dref('dy_lrs_' + me), d => { if (d.exists() && d.data().x && !d.metadata?.hasPendingWrites) { U.me = { ...blankU(), ...d.data().x }; D = view(me, pt, U.me, U.pt); ui() } }, () => { }));
  if (pt) {
    subs.push(F.onSnapshot(dref('dy_lrs_' + pt), d => { U.pt = { ...blankU(), ...((d.exists() && d.data().x) || {}) }; D = view(me, pt, U.me, U.pt); notify(); ui(); if (!seen0) { seen0 = true; setTimeout(firstLook, 700) } }, () => { }));
    subs.push(F.onSnapshot(dref('dy_lrl_' + pt), d => { const v = d.exists() ? d.data().x : null; const old = LV.pt; LV.pt = v || {}; sayIn(v, old); if (v && seen0) { if (v.poke && v.poke.ts > Date.now() - 30000 && (!old.poke || old.poke.ts !== v.poke.ts)) poke(v.poke.u, v.poke.part, true); if (v.show && v.show.ts > Date.now() - 60000 && (!old.show || old.show.ts !== v.show.ts)) { try { localStorage.setItem('lrShowSeen_' + me, String(v.show.ts)) } catch { } showRunway(v.show.who, v.show.i, true, v.show.st || 0, v.show.ts) } if (v.menu && v.menu.ts > Date.now() - 60000 && (!old.menu || old.menu.ts !== v.menu.ts)) { X.toast(v.menu.t); if (!panel && v.menu.open) setTimeout(() => gMenu(), 600) } if (v.pk && v.pk.ts > Date.now() - 60000 && (!old.pk || old.pk.ts !== v.pk.ts)) pkRemote(v.pk.i); if (v.dart && v.dart.ts > Date.now() - 60000 && (!old.dart || old.dart.ts !== v.dart.ts)) X.toast(`🎯 ${X.name(pt)}射中了「${v.dart.n}」`); if (v.msg && v.msg.ts > Date.now() - 30000 && (!old.msg || old.msg.ts !== v.msg.ts)) X.toast(v.msg.t) } if (v && v.roll && v.roll.ts > Date.now() - 60000 && (!old.roll || old.roll.ts !== v.roll.ts) && seen0) rollFx(v.roll); ui() }, () => { }));
    subs.push(F.onSnapshot(dref('dy_lrph_' + pt), d => { const v = d.exists() ? d.data().x : null; if (v && (v.img || v.vu) && v.ts > Date.now() - (v.vu ? 600000 : 120000) && v.ts !== picSeen) { picSeen = v.ts; const vid = !!v.vu; HIST.push({ u: pt, t: vid ? '🎬 傳了一段影片' : '📷 傳了一張照片', ts: Date.now() }); miniFill(); beep(660, .08); beep(990, .1);
      /* 看完就從雲端刪掉，不留紀錄（影片本體在媒體空間，加密存放、6 天後自動刪） */ const rm = () => F.deleteDoc(dref('dy_lrph_' + pt)).catch(() => { });
      if (vid) vidGet(v, rm); else { picShow(v.img, pt); setTimeout(rm, 6500) } } }, () => { }));
    subs.push(F.onSnapshot(dref('dy_lrw_' + pt), d => { WS.pt = (d.exists() && d.data().x) || {}; ui(); matchNote() }, () => { }));
  } else { seen0 = true }
  F.getDoc(dref('dy_lrw_' + me)).then(d => { WS.me = (d.exists() && d.data().x) || {}; ui() }).catch(() => { });
  let PACK = null; subs.push(F.onSnapshot(dref('dy_lrpack'), d => { const x = d.exists() ? d.data().x : null; PACK = x && x.kind === 'lr-pack' ? x : null }, () => { }));
  live({ hold: 0 }); const hb = setInterval(() => live({}), 20000);
  const ptOn = () => !!(LV.pt.at && Date.now() - LV.pt.at < 50000);
  const ym = () => today().slice(0, 7), packWish = () => ((PACK && PACK.wish) || []).filter(g => g.m <= ym()), pwId = (g, i) => 'p' + g.m.replace('-', '') + '_' + i;
  const wishDone = () => ({ ...(U.pt.wishDone || {}), ...(U.me.wishDone || {}) });
  function matches() { const a = WS.me.a || {}, b = WS.pt.a || {}, all = [...WISH.flatMap((g, gi) => g[1].map((t, i) => [wishId(gi, i), t])), ...packWish().flatMap(g => g.items.map((t, i) => [pwId(g, i), t])), ...(D.wishC || []).map(x => [x.id, x.t])], m = [], tk = []; for (const [id, t] of all) { if (a[id] === 1 && b[id] === 1) m.push({ id, t }); else if (a[id] && b[id] && a[id] < 3 && b[id] < 3) tk.push({ id, t }) } return { m, tk, all } }
  function notify() {
    const wv = JSON.stringify([D.wear[me], D.wear[me + '_ts']]);
    if (!seen0) { prev.cards = D.cardsIn.length; prev.proofs = D.proofsIn.length; prev.hide = D.hideIn.length; prev.inv = D.invIn.length; prev.wear = wv; prev.hug = D.hug && D.hug.ts || 0; prev.meet = D.meet && D.meet.date; return }
    if (wv !== prev.wear && D.wearBy[me] === pt) { const L = me === WU ? WEAR_W : WEAR_H; X.toast(`👗 ${X.name(pt)}幫你換上了「${(L[D.wear[me]] || [])[0] || ''}」`) }
    if (D.meet && D.meet.date !== prev.meet && D.meet.by !== me) X.toast(`💞 ${X.name(pt)}設定了見面日：${D.meet.date}`);
    prev.cards = D.cardsIn.length; prev.proofs = D.proofsIn.length; prev.hide = D.hideIn.length; prev.inv = D.invIn.length; prev.wear = wv; prev.hug = D.hug && D.hug.ts || 0; prev.meet = D.meet && D.meet.date;
  }
  function matchNote() { const n = matches().m.length, k = 'lrWm_' + me, o = +(localStorage.getItem(k) || 0); if (n > o && seen0) { X.toast(`💘 你們有 ${n - o} 個新的默契配對！`); burst('💘', 12) } try { localStorage.setItem(k, n) } catch { } }
  function firstLook() { try { localStorage.setItem('lrWearSeen_' + me, String(Date.now())) } catch { } const mn = menuCur(); if (mn && mn.by === pt && mn.ts > +(localStorage.getItem('lrMenuSeen_' + me) || 0) && Date.now() - mn.ts < 36 * 36e5) { setTimeout(() => gMenu(), 800); return } const dd0 = dayDiff(D.meet && D.meet.date); if (dd0 === 0 || dd0 === 1) { if (!(mn && mn.meet && Date.now() - mn.ts < 3 * 864e5)) setTimeout(() => X.toast(dd0 ? '💞 明天就見面了！一起排一份「見面夜菜單」吧 🍽️' : '💞 今天見面！今晚的菜單排好了嗎？🍽️'), 1200) } const sh = U.pt.show; if (sh && sh.ts > +(localStorage.getItem('lrShowSeen_' + me) || 0)) { try { localStorage.setItem('lrShowSeen_' + me, String(sh.ts)) } catch { } X.toast(`💃 ${X.name(pt)}準備了一場走秀給你看`); setTimeout(() => showRunway(sh.who, sh.i, true, sh.st || 0, sh.ts), 900) } }
  /* ---------- ✨ AI 每天寫新卡（參考兩個人都想要的默契項目） ---------- */
  async function aiCards() {
    const day = today(); try { const s = await F.getDoc(dref('dy_lrai')); const x = s.exists() ? s.data().x : null; if (x && x.day === day) { AI = x; return } if (x) AI = x } catch { }
    if (!X.ai || aiBusy) return; aiBusy = true;
    const mm0 = matches(), mm = { m: mm0.m.map(x => x.t), tk: mm0.tk.map(x => x.t) }, pr = `請幫一對感情很好的夫妻（老公在台中、老婆在南竿，遠距離）設計今天的情侶調情遊戲卡片。用繁體中文（台灣用語），語氣甜蜜、曖昧、帶點挑逗，但不要露骨的性描述。\n${mm.m.length ? `他們兩個都想嘗試：${mm.m.slice(0, 12).join('、')}。` : ''}${mm.tk.length ? `可以聊聊的：${mm.tk.slice(0, 8).join('、')}。` : ''}${mm.m.length || mm.tk.length ? '請多參考這些喜好。\n' : ''}請產生：\n- 6 題「真心話」問題（用文字回答）\n- 6 個「大冒險」（下次見面時才做的親密小任務）\n- 6 個「遠距任務」（現在就能用拍照或文字完成，不要錄音）\n每題 12～40 個字，不要重複、不要編號。\n只輸出 JSON，格式：{"t":["…"],"d":["…"],"r":["…"]}`;
    try { const txt = await X.ai(pr), j = JSON.parse((String(txt).match(/\{[\s\S]*\}/) || ['{}'])[0]), ok = a => (Array.isArray(a) ? a : []).map(s => String(s).trim()).filter(s => s.length >= 6 && s.length <= 80).slice(0, 8); const x = { day, t: ok(j.t), d: ok(j.d), r: ok(j.r), by: me }; if (x.t.length + x.d.length + x.r.length >= 6) { AI = x; await F.setDoc(dref('dy_lrai'), { x, ts: Date.now() }) } } catch (e) { console.warn('ai cards', e) } finally { aiBusy = false }
  }
  const aiLeft = ty => AI && AI.day === today() ? (AI[ty] || []).filter(q => !(U.me.aiUsed || {})[q]) : [];
  const theme = () => { const t = THEMES.find(t => t.k === D.theme) || THEMES[0]; return t.meet && !meetDay() ? THEMES[0] : t };
  const meetDay = () => { const d = dayDiff(D.meet && D.meet.date); return d === 0 || d === -1 };
  const spotsOf = () => { const lay = layDraft || D.lay || {}; return SPOTS.map(s => { const sv = (lay[theme().k] || {})[s.k]; /* 黑洞改放左上角：以前存的位置不算，之後自己拖過的才算 */ return { ...s, ...(sv && (s.k !== 'exit' || sv.v === 2) ? sv : {}) } }) };
  function ui() {
    const t = theme(); $('#lrT').textContent = '情色小窩・' + t.n;
    const dd = dayDiff(D.meet && D.meet.date); $('#lrMeet').textContent = dd == null || dd < -1 ? '💞 設定見面日' : dd > 0 ? `💞 見面倒數 ${dd} 天` : dd === 0 ? '💞 今天見面！' : '💞 見面之夜';
    const on = ptOn(); $('#lrOn').textContent = on ? `🟢 ${X.name(pt)}也在房間` : `⚪ ${X.name(pt)}不在`; $('#lrOn').classList.toggle('on', on);
    const mm = matches(); $('#bWish').textContent = mm.m.length ? `💘 配對 ${mm.m.length}` : '💘 默契清單';
  }
  /* ---------- 畫面 ---------- */
  function size() { const r = W.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dp; cv.height = r.height * dp; c.setTransform(dp, 0, 0, dp, 0, 0) }
  const ro = new ResizeObserver(size); ro.observe(W); size();
  const stars = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]);
  const pet = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: 4 + Math.random() * 5, v: .0006 + Math.random() * .0012, a: Math.random() * 6, gold: Math.random() < .5 }));
  const P = { h: { x: .42, y: .82, f: 1 }, w: { x: .58, y: .82, f: 1 } };
  function frame(u, i, walk) { const wi = D.wear[u] >= 0 ? D.wear[u] : 0; if (walk) { const ws = X.sheet16(i ? 'lrwwk' : 'lrhwk', i ? '__lr_wwk' : '__lr_hwk'), im = ws && ws.s && ws.s[wi] ? img(ws.s[wi]) : null; if (im) return [im, 1] } const sh = X.sheet16(i ? 'lrww' : 'lrwh', i ? '__lr_ww' : '__lr_wh'); if (sh && sh.s && sh.s.length) { const im = img(sh.s[wi]); if (im) return [im, 0] } return [X.sprites()[i], 0] }
  function bbox(im) { if (im._bb) return im._bb; const n = 160, k = n / Math.max(im.naturalWidth, im.naturalHeight), cw = Math.round(im.naturalWidth * k), ch = Math.round(im.naturalHeight * k), t = document.createElement('canvas'); t.width = cw; t.height = ch; const g = t.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, cw, ch); let bb = { x: 0, y: 0, w: im.naturalWidth, h: im.naturalHeight, full: 1 };
    try { const d = g.getImageData(0, 0, cw, ch).data, px = (x, y) => { const i = (y * cw + x) * 4; return [d[i], d[i + 1], d[i + 2]] }, cs = [px(1, 1), px(cw - 2, 1), px(1, ch - 2), px(cw - 2, ch - 2)], ref = [0, 1, 2].map(j => cs.reduce((a, c2) => a + c2[j], 0) / 4); const cc = new Array(cw).fill(0), rc = new Array(ch).fill(0); for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const p = px(x, y); if (Math.abs(p[0] - ref[0]) + Math.abs(p[1] - ref[1]) + Math.abs(p[2] - ref[2]) > 80) { cc[x]++; rc[y]++ } } const fx = cc.map(v => v > ch * .12), fy = rc.map(v => v > cw * .12), x0 = fx.indexOf(true), x1 = fx.lastIndexOf(true), y0 = fy.indexOf(true), y1 = fy.lastIndexOf(true); if (x1 > x0 && y1 > y0) { const a = (x1 - x0) * (y1 - y0) / (cw * ch); bb = { x: x0 / k, y: y0 / k, w: (x1 - x0) / k, h: (y1 - y0) / k, full: a > .88 ? 1 : 0 } } } catch { }
    return im._bb = bb }
  const zoomOf = () => { const z = (D.zoom || {})[theme().k]; return z > 0 ? z : null };
  function draw(t) {
    if (!run) return; requestAnimationFrame(draw);
    try { draw0(t) } catch (e) { if (!draw.err) { draw.err = 1; console.warn('lr draw', e) } }
  }
  function draw0(t) {
    const w = W.clientWidth, h = W.clientHeight, th = theme(), bg = X.doc1('lrbg_' + th.k, '__lr_bg_' + th.k), bi = bg && bg.s ? img(bg.s) : null;
    if (bi) { const bb = bbox(bi), A = w / h; let sw = bb.w / bb.h > A ? bb.h * A : bb.w, sh = sw / A; const z = zoomOf() || (bb.full ? 1 : 1.45); sw /= z; sh /= z; let sx = bb.x + bb.w / 2 - sw / 2, sy = bb.y + bb.h / 2 - sh / 2; sx = Math.max(0, Math.min(bi.naturalWidth - sw, sx)); sy = Math.max(0, Math.min(bi.naturalHeight - sh, sy)); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.drawImage(bi, sx, sy, sw, sh, 0, 0, w, h) }
    else { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, th.c1); g.addColorStop(1, th.c2); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(0, h * .55); c.lineTo(w, h * .5); c.lineTo(w, h); c.lineTo(0, h); c.fill() }
    const sp = spotsOf();
    for (const s of sp) { const x = s.x * w, y = s.y * h; if (s.k === 'exit') { drawHole(c, X, x, y, w * .055, t); continue } if (!bi || edit) { c.save(); c.globalAlpha = edit ? .95 : .85; c.font = `${Math.round(w * .085)}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.ic, x, y); c.restore() } else { const a = .45 + .55 * Math.max(0, Math.sin(t / 380 + s.x * 9 + s.y * 5)), r0 = Math.max(3, w * .011); c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r0 * 3.2); g.addColorStop(0, `rgba(255,90,170,${a * .55})`); g.addColorStop(1, 'rgba(255,90,170,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r0 * 3.2, 0, 7); c.fill(); c.globalAlpha = .55 + .45 * a; c.fillStyle = '#ff5fa8'; c.beginPath(); c.arc(x, y, r0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - r0 * .3, y - r0 * .3, r0 * .35, 0, 7); c.fill(); c.restore() } if (edit) { c.save(); c.strokeStyle = '#ff8fc3'; c.setLineDash([5, 4]); c.beginPath(); c.arc(x, y, w * .08, 0, 7); c.stroke(); c.setLineDash([]); c.font = '12px sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(s.n, x, y + w * .1); c.restore() } }
    if (hunt) { const tr = D.hideIn[0]; if (tr && huntMiss >= 5) { const s = sp.find(z => z.k === tr.spot); if (s) { c.font = '22px serif'; c.textAlign = 'center'; c.globalAlpha = .5 + .5 * Math.sin(t / 200); c.fillText('✨', s.x * w + 18, s.y * h - 18); c.globalAlpha = 1 } } }
    const ca = D.cur && D.cur.ts && Date.now() - D.cur.ts < 30000 && D.cur.ts !== curOff, cur = ca ? sp.find(s => s.k === D.cur.k) : null, hand = HAND && performance.now() - HAND < 7000, tg0 = cur ? { h: { x: cur.x - .08, y: Math.min(.95, cur.y + .1) }, w: { x: cur.x + .08, y: Math.min(.95, cur.y + .1) } } : { h: { x: .42, y: .84 }, w: { x: .58, y: .84 } }, tg = hand && !cur ? (() => { const m = Math.max(.2, Math.min(.8, (P.h.x + P.w.x) / 2)), y = (P.h.y + P.w.y) / 2; return { h: { x: m - .06, y }, w: { x: m + .06, y } } })() : tg0;
    let mv = 0; for (const k of ['h', 'w']) { const dx = tg[k].x - P[k].x, dy = tg[k].y - P[k].y; if (Math.abs(dx) > .004) P[k].f = dx > 0 ? 1 : -1; P[k].x += dx * .045; P[k].y += dy * .045; P[k].mv = Math.hypot(dx, dy); mv = Math.max(mv, P[k].mv) }
    const ps = X.sheet16('lrpose', '__lr_pose'), pf = cur && D.cur.p != null && ps && ps.s && ps.s[D.cur.p] ? img(ps.s[D.cur.p]) : null;
    const tp = TPOSE && performance.now() - TPOSE.t < (TPOSE.long ? 5500 : 4000) && ps && ps.s && ps.s[TPOSE.p] ? img(ps.s[TPOSE.p]) : null;
    CH = [];
    if (tp && !pf) { const sz = w * .42, b2 = Math.sin(t / 120) * 3; c.drawImage(tp, (P.h.x + P.w.x) / 2 * w - sz / 2, Math.min(h - sz, (P.h.y + P.w.y) / 2 * h - sz * .9) + b2, sz, sz); heartsAt((P.h.x + P.w.x) / 2 * w, (P.h.y + P.w.y) / 2 * h - sz * .8, t) }
    else if (pf && mv < .02) { const sz = w * .4, bob = Math.sin(t / 700) * 2; c.drawImage(pf, cur.x * w - sz / 2, Math.min(h - sz, cur.y * h - sz * .62) + bob, sz, sz); heartsAt(cur.x * w, cur.y * h - sz * .55, t) }
    else { const sz = w * .3; [[HU, 0, P.h], [WU, 1, P.w]].forEach(([u, i, p]) => { const walk = p.mv > .02, [im, isW] = frame(u, i, walk); if (!im) return; const ph = t / (walk ? 120 : 700) + i * 1.7, rr = R[u], rk = rr ? (performance.now() - rr.t0) / 1000 : 9; let bob = walk ? -Math.abs(Math.sin(ph)) * 7 : Math.sin(ph) * 2, sq = 1 + (walk ? 0 : Math.sin(ph) * .015), rot = walk ? Math.sin(ph) * (isW ? .03 : .07) : Math.sin(ph * .5) * .035; if (rr && rr.kind === 'head' && rk < 1.6) { bob -= Math.abs(Math.sin(rk * 9)) * 16 * (1 - rk / 1.6); sq += .06 * Math.sin(rk * 18) * (1 - rk / 1.6) } if (rr && rr.kind === 'tickle' && rk < 2.5) rot += Math.sin(rk * 32) * .2 * (1 - rk / 2.5); CH.push({ u, x: p.x * w, y: p.y * h, sz }); const bl = BL[u] || 0; if (bl > 1) { c.save(); const gl = c.createRadialGradient(p.x * w, p.y * h - sz * .5, 0, p.x * w, p.y * h - sz * .5, sz * .6); gl.addColorStop(0, `rgba(255,90,160,${bl / 260})`); gl.addColorStop(1, 'rgba(255,90,160,0)'); c.fillStyle = gl; c.beginPath(); c.arc(p.x * w, p.y * h - sz * .5, sz * .6, 0, 7); c.fill(); c.restore() } c.save(); c.translate(p.x * w, p.y * h + bob); c.rotate(rot); c.scale((isW ? p.f : 1) / sq, sq); c.globalAlpha = .28; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 2, sz * .22, sz * .05, 0, 0, 7); c.fill(); c.globalAlpha = (u === pt && !ptOn()) ? .88 : 1; c.drawImage(im, -sz / 2, -sz, sz, sz); c.restore(); if (u === pt && ptOn()) { c.fillStyle = '#3ddc84'; c.beginPath(); c.arc(p.x * w + sz * .26, p.y * h - sz * .92, 5, 0, 7); c.fill() } if (rr && rr.e && rk < 2.2) { const a = Math.min(1, (2.2 - rk) * 2), yy = p.y * h - sz * 1.05 - rk * 10; c.save(); c.globalAlpha = a; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(p.x * w, yy, sz * .16, sz * .13, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(p.x * w - 4, yy + sz * .11); c.lineTo(p.x * w, yy + sz * .19); c.lineTo(p.x * w + 5, yy + sz * .11); c.fill(); c.font = `${Math.round(sz * .17)}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(rr.e, p.x * w, yy); c.restore() } });
      { const nowB = performance.now(), dtB = Math.min(.2, (nowB - (blT || nowB)) / 1000); blT = nowB; for (const k2 in BL) BL[k2] = Math.max(0, BL[k2] - dtB * 3) } CH.forEach(o => { const bl = BL[o.u] || 0; if (bl > 1) { const bw = o.sz * .42, bx = o.x - bw / 2, by = o.y - o.sz * 1.02; c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(bx, by, bw, 5); c.fillStyle = '#ff5fa8'; c.fillRect(bx, by, bw * bl / 100, 5); c.font = '12px serif'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText('😳', bx - 2, by + 3) } });
      if (hand) { const hx = (P.h.x + P.w.x) / 2 * w, hy = (P.h.y + P.w.y) / 2 * h - sz * .42, k = 1 + .15 * Math.sin(t / 160); c.save(); c.font = `${Math.round(sz * .22 * k)}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('💞', hx, hy); c.restore() } if (cur && mv < .02) heartsAt(cur.x * w, cur.y * h - sz * .9, t) }
    const dd = dayDiff(D.meet && D.meet.date), md = meetDay(), np = Math.min(70, 12 + (dd != null && dd >= 0 ? Math.max(0, 30 - dd) * 1.5 : 0) + (md ? 30 : 0) + Math.min(10, D.album.length / 3));
    for (let i = 0; i < np; i++) { const p = pet[i]; p.y += p.v; p.a += .02; if (p.y > 1.02) { p.y = -.03; p.x = Math.random() } const x = (p.x + Math.sin(p.a) * .02) * w, y = p.y * h; c.save(); c.translate(x, y); c.rotate(p.a); c.fillStyle = md && p.gold ? '#ffd76a' : th.pc; c.globalAlpha = .75; c.beginPath(); c.ellipse(0, 0, p.s, p.s * .55, 0, 0, 7); c.fill(); c.restore() }
    const nc = Math.min(10, D.candles); for (let i = 0; i < nc; i++) { const x = w * (.06 + i * .098), y = h * .985, f = 1 + .25 * Math.sin(t / 90 + i * 2) * Math.sin(t / 53 + i); c.fillStyle = '#f5e6d3'; c.fillRect(x - 3, y - 14, 6, 14); const g = c.createRadialGradient(x, y - 18, 0, x, y - 18, 16 * f); g.addColorStop(0, 'rgba(255,200,90,.85)'); g.addColorStop(1, 'rgba(255,140,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y - 18, 16 * f, 0, 7); c.fill(); c.fillStyle = '#ffdd66'; c.beginPath(); c.ellipse(x, y - 18, 2.6, 5 * f, 0, 0, 7); c.fill() }
    const L = LIGHTS[D.light || 0]; c.save(); c.fillStyle = L[1]; if ((D.light || 0) === 3) c.globalAlpha = .85 + .15 * Math.sin(t / 180) * Math.sin(t / 77); c.fillRect(0, 0, w, h); c.restore();
    if ((D.light || 0) === 4) { c.fillStyle = '#fff'; for (const s of stars) { c.globalAlpha = .3 + .7 * Math.abs(Math.sin(t / 900 + s[2] * 9)); c.fillRect(s[0] * w, s[1] * h * .6, 1.6, 1.6) } c.globalAlpha = 1 }
    const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .35, w / 2, h / 2, Math.max(w, h) * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,0,10,.5)'); c.fillStyle = v; c.fillRect(0, 0, w, h);
    sayDraw(w, h);
  }
  function heartsAt(x, y, t) { for (let i = 0; i < 3; i++) { const k = ((t / 1400) + i / 3) % 1; c.globalAlpha = 1 - k; c.font = `${14 + k * 8}px serif`; c.textAlign = 'center'; c.fillText('💕', x + Math.sin(k * 6 + i) * 14, y - k * 40) } c.globalAlpha = 1 }
  requestAnimationFrame(draw);
  if (!seen0) { const ld = document.createElement('div'); ld.className = 'lrLoad'; ld.textContent = '💗 房間佈置中…'; W.appendChild(ld); const chk = setInterval(() => { if (seen0 || !run) { clearInterval(chk); ld.remove() } }, 300); setTimeout(() => { clearInterval(chk); ld.remove() }, 8000) }
  function burst(e = '💗', n = 14) { const r = W.getBoundingClientRect(); for (let i = 0; i < n; i++) { const s = document.createElement('div'); s.className = 'lrFly'; s.textContent = Array.isArray(e) ? pick(e) : e; s.style.left = (r.width * (.2 + Math.random() * .6)) + 'px'; s.style.top = (r.height * (.55 + Math.random() * .3)) + 'px'; s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); s.style.setProperty('--r', (Math.random() * 80 - 40) + 'deg'); s.style.animationDelay = (Math.random() * .4) + 's'; W.appendChild(s); setTimeout(() => s.remove(), 2400) } }
  /* ---------- 點設施 ---------- */
  let drag = null;
  cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, sp = spotsOf(); if (!edit && SB.some(b => e.clientX - r.left > b.x && e.clientX - r.left < b.x + b.w && e.clientY - r.top > b.y && e.clientY - r.top < b.y + b.h + 10)) { $('#lrSayH').click(); return } if (!edit) { const px = e.clientX - r.left, py = e.clientY - r.top, ch = CH.find(o => px > o.x - o.sz * .3 && px < o.x + o.sz * .3 && py > o.y - o.sz * .95 && py < o.y); if (ch) { const rel = (ch.y - py) / ch.sz, tp = (TAPS[ch.u] || []).filter(v => Date.now() - v < 1500); tp.push(Date.now()); TAPS[ch.u] = tp; if (panel) closeP(); poke(ch.u, tp.length >= 4 ? 'tickle' : rel > .62 ? 'head' : 'hand'); if (tp.length >= 4) TAPS[ch.u] = []; return } } const hit = sp.map(s => [s, Math.hypot((s.x - x) * r.width, (s.y - y) * r.height)]).sort((a, b) => a[1] - b[1])[0]; if (!hit || hit[1] > r.width * .12) { if (panel) closeP(); else if (D.cur && D.cur.ts) curOff = D.cur.ts; return } if (edit) { drag = hit[0].k; layDraft = layDraft || JSON.parse(JSON.stringify(D.lay || {})); cv.setPointerCapture(e.pointerId); return } use(hit[0]) });
  cv.addEventListener('pointermove', e => { if (!drag) return; const r = cv.getBoundingClientRect(), x = Math.max(.03, Math.min(.97, (e.clientX - r.left) / r.width)), y = Math.max(.05, Math.min(.97, (e.clientY - r.top) / r.height)), k = theme().k; layDraft[k] = { ...(layDraft[k] || {}), [drag]: { x, y, v: 2 } } });
  cv.addEventListener('pointerup', () => { if (drag) { drag = null; const l = layDraft; setS('lay', l).then(() => { layDraft = null }) } });
  $('#lrEd').onclick = () => { edit = !edit; V.classList.toggle('lrEdit', edit); $('#lrEd').textContent = edit ? '✅ 存好' : '🛠️'; X.toast(edit ? '拖曳圖示對準家具；🔍 可以放大縮小房間' : '位置已儲存'); };
  const zb = d => { const bi = (() => { const bg = X.doc1('lrbg_' + theme().k, '__lr_bg_' + theme().k); return bg && bg.s ? img(bg.s) : null })(), cur = zoomOf() || (bi && bbox(bi).full ? 1 : 1.45), z = Math.round(Math.max(1, Math.min(2.5, cur + d)) * 100) / 100; setS('zoom', { ...(D.zoom || {}), [theme().k]: z }); X.toast('房間縮放 ' + Math.round(z * 100) + '%') };
  $('#lrZm').onclick = () => zb(-.1); $('#lrZp').onclick = () => zb(.1);
  function go(s, fn) { if (s.poses.length) { const p = D.cur && D.cur.k === s.k ? s.poses[(s.poses.indexOf(D.cur.p) + 1) % s.poses.length] : s.poses[0]; setS('cur', { k: s.k, p, ts: Date.now() }) } if (fn) setTimeout(fn, 650) }
  function use(s) {
    X.track && X.track('情色小窩｜' + s.n);
    if (hunt) return huntTap(s);
    if (s.k === 'exit') return close();
    ({ bed: () => { closeP(); go(s) }, tub: () => go(s, gTub), chair: () => go(s, () => showDice()), mirror: () => go(s, gMirror), bar: () => { closeP(); go(s) }, cab: () => go(s, gDarts), shelf: () => { X.vault() }, light: showLight })[s.k]?.();
  }
  /* ---------- 面板 ---------- */
  function open(html, bind, big) { closeP(); panel = document.createElement('div'); panel.className = 'lrP' + (big ? ' lrBig' : ''); panel.innerHTML = `<button class="x" type="button" aria-label="關閉">✕</button>` + html; W.appendChild(panel); panel.querySelector('.x').onclick = closeP; bind && bind(panel); return panel }
  function closeP() { pcl.forEach(f => { try { f() } catch { } }); pcl = []; if (panel && D.cur && D.cur.ts) curOff = D.cur.ts; panel?.remove(); panel = null }
  const q = s => panel && panel.querySelector(s), qa = s => panel ? [...panel.querySelectorAll(s)] : [];
  const giveCard = (k, msg) => act({ cards: push('cards', { from: me, to: pt, ...k }), ...(k.ai ? { aiUsed: { ...(U.me.aiUsed || {}), [k.q]: 1 } } : {}) }, msg || `留了一張${TYN[k.ty] || '卡'}`).then(() => { X.push(); X.toast(`已經留給${X.name(pt)}了 💌`) });
  const album = (k, extra = {}) => push('album', { ty: k.ty, q: k.q, by: k.by || me, ...extra });
  /* 證明的照片、錄音：有媒體空間就放媒體空間（加密、永久保留），沒有就放資料庫 */
  async function saveMedia(src, kind) {
    if (X.media && X.media.on()) { try { const b = await (await fetch(src)).blob(), a = await X.media.put(b); return { kind, mu: a.url, mk: a.k, mime: (b.type || '').split(';')[0] } } catch (e) { console.warn(e) } }
    const pid = uid6(); await F.setDoc(dref('dy_lrp_' + pid), { x: { src, kind }, ts: Date.now() }); return { kind, pid };
  }
  /* 🎲 命令骰：溫柔／火辣兩種，三顆骰子（動作・部位・時間），擲完直接倒數 */
  const SOFT_A = ['親吻', '輕啄', '用鼻尖蹭', '吹氣', '撫摸', '慢慢親', '十指緊扣地親', '用臉頰蹭'], SOFT_B = ['額頭', '臉頰', '耳朵', '脖子', '手指', '肩膀', '手背', '頭髮'], DT = ['10 秒', '20 秒', '30 秒', '45 秒', '1 分鐘', '2 分鐘'], DTS = { '10 秒': 10, '20 秒': 20, '30 秒': 30, '45 秒': 45, '1 分鐘': 60, '2 分鐘': 120 };
  let spin = 0, dLv = 'hot';
  function cubeTo(el, words, res) { const fi = Math.floor(Math.random() * 6), opts = [...words].sort(() => Math.random() - .5).filter(x => x !== res).slice(0, 5); opts.splice(fi, 0, res); [...el.children].forEach((f2, i) => f2.textContent = opts[i]); spin += 2; const rot = [[0, 0], [0, -90], [0, -180], [0, 90], [-90, 0], [90, 0]][fi]; el.style.transform = `rotateX(${spin * 360 + rot[0]}deg) rotateY(${spin * 360 + rot[1]}deg)` }
  const cubeHtml = cls => `<div class="cube ${cls}">${[0, 1, 2, 3, 4, 5].map(i => `<div class="f${i}"></div>`).join('')}</div>`;
  function showDice(remote) {
    const lv = remote ? remote.lv || 'hot' : dLv, LA = lv === 'soft' ? SOFT_A : DICE_A, LB = lv === 'soft' ? SOFT_B : DICE_B;
    open(`<h3>🎲 命令骰</h3>${remote ? `<small>${esc(X.name(pt))}剛剛擲出了：</small>` : `<div class="lrTabs"><button type="button" data-lv="soft" class="${lv === 'soft' ? 'on' : ''}">🌸 溫柔</button><button type="button" data-lv="hot" class="${lv === 'hot' ? 'on' : ''}">🔥 火辣</button></div><small>按「擲骰子」或搖手機。擲完會直接開始倒數，對方在房間會即時看到 👀</small>`}<div class="lrD3 d3">${cubeHtml('a')}${cubeHtml('b')}${cubeHtml('c')}</div><div class="lrRes" id="dr"></div><div id="dtv"></div><div class="row" style="justify-content:center">${remote ? '' : '<button class="go" type="button" id="dg">🎲 擲骰子</button><button type="button" id="dm">📳 搖手機擲</button>'}</div>`, p => {
      const A = p.querySelector('.cube.a'), B = p.querySelector('.cube.b'), C = p.querySelector('.cube.c'); [...A.children].forEach((f2, i) => f2.textContent = LA[i]); [...B.children].forEach((f2, i) => f2.textContent = LB[i]); [...C.children].forEach((f2, i) => f2.textContent = DT[i]);
      qa('[data-lv]').forEach(b => b.onclick = () => { dLv = b.dataset.lv; showDice() });
      const after = (a, b, tm) => setTimeout(() => { if (!q('#dr')) return; q('#dr').textContent = `${b}・${a}・${tm}`; beep(880, .15); beep(1320, .2); burst(['💋', '💕'], 8); timer(DTS[tm] || 30, q('#dtv')) }, 1750);
      const roll = () => { const a = pick(LA), b = pick(LB), tm = pick(DT); cubeTo(A, LA, a); cubeTo(B, LB, b); cubeTo(C, DT, tm); q('#dtv').innerHTML = ''; beep(300, .5, 'triangle', .04); live({ roll: { a, b, tm, lv, ts: Date.now() } }); act({}, `🎲 ${b}・${a}・${tm}`); X.track && X.track('情色小窩｜命令骰'); after(a, b, tm) };
      if (remote) { cubeTo(A, LA, remote.a); cubeTo(B, LB, remote.b); cubeTo(C, DT, remote.tm || '30 秒'); after(remote.a, remote.b, remote.tm || '30 秒'); return }
      p.querySelector('#dg').onclick = roll; p.querySelector('#dm').onclick = async () => { if (!(await motionOK())) return X.toast('這支手機沒有開放動作感應，用按的就好'); X.toast('📳 搖一搖！'); const off = onShake(() => { off(); roll() }); pcl.push(off) };
    });
  }
  function rollFx(r) { if (panel) { X.toast(`🎲 ${X.name(pt)}擲出：${r.b}・${r.a}${r.tm ? '・' + r.tm : ''}`); return } showDice(r) }
  function timer(sec, el) { let s2 = sec; const tick = () => { if (!el.isConnected) return clearInterval(iv); el.innerHTML = `<div class="lrRing" style="--p:${(1 - s2 / sec) * 100}%"><span>${s2}</span></div>`; if (s2 <= 3 && s2 > 0) beep(660, .08); if (s2-- <= 0) { clearInterval(iv); el.innerHTML = '<div class="lrRes">時間到 💥</div>'; beep(660, .3); beep(990, .4); beep(1320, .5); burst(['💗', '🔥'], 12) } }; const iv = setInterval(tick, 1000); tick(); pcl.push(() => clearInterval(iv)) }
  /* 🃏 卡片 */
  function cardArt() { const o = X.doc1('lrcard', '__lr_card'), im = o && o.s ? img(o.s) : null; if (!im) return null; if (im._q) return im._q; const out = []; const w2 = im.naturalWidth / 2, h2 = im.naturalHeight / 2; for (let i = 0; i < 4; i++) { const cvq = document.createElement('canvas'); cvq.width = Math.round(w2); cvq.height = Math.round(h2); cvq.getContext('2d').drawImage(im, (i % 2) * w2, Math.floor(i / 2) * h2, w2, h2, 0, 0, w2, h2); out.push(cvq.toDataURL('image/jpeg', .85)) } im._q = out; return out }
  const FB = { t: 'linear-gradient(160deg,#ff9ccc,#c2185b)', d: 'linear-gradient(160deg,#ff5a3d,#5a0b2b)', r: 'linear-gradient(160deg,#8f7bff,#2a1a6a)', x: 'linear-gradient(160deg,#ffe08a,#b8862b)', bk: 'repeating-linear-gradient(45deg,#5a0b2b 0 10px,#6d1036 10px 20px)' };
  const face = ty => { const a = cardArt(), i = { t: 0, d: 1, r: 2, x: 0 }[ty]; return a ? `url(${a[i ?? 1]})` : (FB[ty] || FB.d) }, back = () => { const a = cardArt(); return a ? `url(${a[3]})` : FB.bk };
  function showCard() {
    const mine = D.cardsIn, dk = 'lrDaily_' + me, dailyDone = localStorage.getItem(dk) === today(), nAI = ['t', 'd', 'r'].reduce((n, k) => n + aiLeft(k).length, 0);
    open(`${mine.length ? `<h3>💌 ${esc(X.name(pt))}留給你的卡（${mine.length}）</h3><small>先用手指刮開，再決定怎麼完成</small>${mine.map((k, i) => `<div class="lrCard" data-i="${i}"><b>${TYN[k.ty] || '🃏'}${k.ai ? ' ✨' : ''}</b><br>${esc(k.q)}<canvas></canvas></div><div class="row" data-act="${i}" style="display:none">${isRemote(k.ty) ? `<button class="go" type="button" data-pf="photo" data-i="${i}">📷 拍照證明</button><button type="button" data-pf="text" data-i="${i}">✍️ 文字</button>` : `<button class="go" type="button" data-cp="${i}">🎟️ 收進兌換券（見面用）</button>${k.ty === 'w' ? `<button type="button" data-up="${i}">🔥 加碼丟回去</button>` : ''}`}<button type="button" data-ok="${i}">✔ 我們已經做了</button></div>`).join('')}<hr style="border:0;border-top:1px solid rgba(255,255,255,.1);margin:14px 0">` : ''}
      <h3>🃏 抽一張留給${esc(X.name(pt))}</h3><small>${nAI ? `✨ 今天有 ${nAI} 張 AI 新卡，會優先抽到` : '真心話、遠距任務可以用照片或文字完成；大冒險會變成見面兌換券'}</small>
      <div class="lrDecks">${[['t', '💬 真心話'], ['d', '🔥 大冒險'], ['r', '📱 遠距'], ['x', dailyDone ? '🌙 明天再來' : '🌙 今日限定']].map(([k, n]) => `<button type="button" data-dk="${k}" style="background-image:${back()}" ${k === 'x' && dailyDone ? 'disabled' : ''}>${aiLeft(k).length ? '✨ ' : ''}${n}</button>`).join('')}</div>
      <div id="flip"></div>`, p => {
      qa('.lrCard[data-i]').forEach(el => scratch(el.querySelector('canvas'), { done: () => { beep(990, .2); panel.querySelector(`[data-act="${el.dataset.i}"]`).style.display = 'flex' } }));
      qa('[data-dk]').forEach(b => b.onclick = () => {
        const ty = b.dataset.dk, al = aiLeft(ty), ai = al.length > 0, qq = ai ? pick(al) : pick({ t: TRUTH, d: DARE, r: REMOTE, x: SPECIAL }[ty]);
        q('#flip').innerHTML = `<div class="lrFlip"><div class="in"><div class="bk" style="background:${back()};background-size:cover"></div><div class="fc" style="background:${face(ty)};background-size:cover"><b>${TYN[ty]}${ai ? ' ✨ 今日新卡' : ''}</b><p>${esc(qq)}</p></div></div></div><div class="row" style="justify-content:center"><button class="go" type="button" id="cg">💌 留給${esc(X.name(pt))}</button><button type="button" id="cr">🔄 換一張</button></div>`;
        beep(520, .12); setTimeout(() => { q('.lrFlip')?.classList.add('on'); beep(780, .15) }, 120);
        q('#cr').onclick = () => b.click();
        q('#cg').onclick = () => { if (ty === 'x') { try { localStorage.setItem(dk, today()) } catch { } } giveCard({ ty, q: qq, ...(ai ? { ai: 1 } : {}) }).then(() => { burst('💌', 8); showCard() }) };
      });
      const k = i => mine[i];
      qa('[data-pf]').forEach(b => b.onclick = () => proof(b.dataset.pf, async pr => { const c0 = k(+b.dataset.i); await act({ done: done(c0.id), proofs: push('proofs', { ty: c0.ty, q: c0.q, by: me, to: c0.from || pt, ...pr }) }, `📎 交了證明：${c0.q}`); X.push(); burst(['📎', '💗'], 10); X.toast('交出去了，等對方確認 ❤️'); showCard() }));
      qa('[data-cp]').forEach(b => b.onclick = async () => { const c0 = k(+b.dataset.cp); await act({ done: done(c0.id), coupons: push('coupons', { q: c0.q, ty: c0.ty, from: c0.from || pt, doer: me }) }, `🎟️ 收下兌換券：${c0.q}`); burst('🎟️', 8); X.toast('收進兌換券了，見面時兌現 🎟️'); showCard() });
      qa('[data-up]').forEach(b => b.onclick = async () => { const c0 = k(+b.dataset.up); await act({ done: done(c0.id), cards: push('cards', { ty: 'w', q: c0.q.replace(/（.*?）$/, '') + '（加碼：時間加倍！）', from: me, to: c0.from || pt }) }, '🔥 加碼丟回去了'); X.push(); X.toast('加碼丟回去了 😈'); showCard() });
      qa('[data-ok]').forEach(b => b.onclick = async () => { const c0 = k(+b.dataset.ok); await act({ done: done(c0.id), album: album({ ...c0, by: me }) }, `✔ 完成了：${c0.q}`); burst(['💗', '💋'], 14); showCard() });
    }, true);
  }
  /* 證明：照片、文字 */
  function proof(kind, cb) {
    if (kind === 'photo') return pickFile('image/*').then(async src => { if (!src) return; X.toast('上傳中…'); try { cb(await saveMedia(await compress(src), 'photo')) } catch { X.toast('照片處理失敗，換一張試試') } });
    if (kind === 'text') { open(`<h3>✍️ 用文字完成</h3><textarea id="pt" rows="5" style="width:100%;box-sizing:border-box;border-radius:12px;padding:10px;font-size:15px;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2)" placeholder="寫給${esc(X.name(pt))}……"></textarea><div class="row"><button class="go" type="button" id="ps">送出</button></div>`, p => { p.querySelector('#ps').onclick = () => { const v = p.querySelector('#pt').value.trim(); if (!v) return; cb({ kind: 'text', text: v.slice(0, 600) }) } }); return }
  }
  async function viewProof(pr) {
    let src = '';
    if (pr.mu && X.media) { try { src = URL.createObjectURL(await X.media.get(pr.mu, pr.mk, pr.mime)) } catch { } }
    else if (pr.pid) { try { const d = await F.getDoc(dref('dy_lrp_' + pr.pid)); src = d.exists() ? (d.data().x || {}).src : '' } catch { } }
    return pr.kind === 'photo' ? (src ? `<img class="lrPv" src="${src}" alt="">` : '<small>照片讀取失敗</small>') : pr.kind === 'voice' ? (src ? `<audio controls src="${src}" style="width:100%"></audio>` : '<small>錄音讀取失敗</small>') : `<div class="lrCard">${esc(pr.text)}</div>`;
  }
  /* 🎟️ 卡冊 */
  function showAlb(tab) {
    const pf = D.proofsIn, cps = D.coupons, alb = D.album; tab = tab || (pf.length ? 'pf' : cps.length ? 'cp' : 'al');
    open(`<h3>🎟️ 卡冊</h3><div class="lrTabs"><button type="button" data-tb="pf" class="${tab === 'pf' ? 'on' : ''}">📎 待確認 ${pf.length}</button><button type="button" data-tb="cp" class="${tab === 'cp' ? 'on' : ''}">🎟️ 兌換券 ${cps.length}</button><button type="button" data-tb="al" class="${tab === 'al' ? 'on' : ''}">💗 收藏 ${alb.length}</button></div><div id="ab"></div>`, async p => {
      qa('[data-tb]').forEach(b => b.onclick = () => showAlb(b.dataset.tb)); const ab = q('#ab');
      if (tab === 'pf') { if (!pf.length) { ab.innerHTML = `<small>沒有等你確認的證明。${D.proofsOut.length ? `你交出去的 ${D.proofsOut.length} 個還在等${esc(X.name(pt))}確認。` : '留卡片給對方，他完成後會出現在這裡。'}</small>`; return } ab.innerHTML = pf.map((x, i) => `<div class="lrCard"><b>${TYN[x.ty] || '🃏'}</b> ${esc(x.q)}<div data-pv="${i}"><small>讀取中…</small></div></div><div class="row"><button class="go" type="button" data-lk="${i}">❤️ 收下</button></div>`).join(''); pf.forEach(async (x, i) => { const h = await viewProof(x); const el = panel && panel.querySelector(`[data-pv="${i}"]`); if (el) el.innerHTML = h }); qa('[data-lk]').forEach(b => b.onclick = async () => { const x = pf[+b.dataset.lk]; await act({ done: done(x.id), album: album(x, { pid: x.pid, mu: x.mu, mk: x.mk, mime: x.mime, kind: x.kind, text: x.text, by: x.by }) }, `❤️ 收下了：${x.q}`); X.push(); burst(['❤️', '💋'], 16); showAlb('pf') }); return }
      if (tab === 'cp') { if (!cps.length) { ab.innerHTML = '<small>還沒有兌換券。大冒險、特調、轉盤這類見面才能做的卡，收下後會變成兌換券。</small>'; return } ab.innerHTML = cps.map((x, i) => `<div class="lrCard" style="background:linear-gradient(135deg,#5a0b2b,#b8862b)"><b>🎟️ ${esc(nm(x.doer))}欠${esc(nm(x.from))}一次</b><br>${esc(x.q)}<br><small>${new Date(x.ts).toLocaleDateString()}</small></div><div class="row"><button class="go" type="button" data-us="${i}">✔ 兌現了</button></div>`).join(''); qa('[data-us]').forEach(b => b.onclick = async () => { const x = cps[+b.dataset.us]; await act({ done: done(x.id), album: album({ ...x, by: x.doer }) }, `🎟️ 兌現了：${x.q}`); X.push(); burst(['🎟️', '🔥', '💗'], 18); showAlb('cp') }); return }
      if (!alb.length) { ab.innerHTML = '<small>完成的卡片都會收藏在這裡。</small>'; return } ab.innerHTML = `<div class="lrAlb">${alb.map((x, i) => `<button type="button" data-al="${i}"><b>${TYN[x.ty] || '💗'}</b><br>${esc(String(x.q).slice(0, 40))}<br><small>${esc(nm(x.by))}・${new Date(x.ts).toLocaleDateString()}${x.pid || x.mu || x.text ? ' 📎' : ''}</small></button>`).join('')}</div><div id="av"></div>`; qa('[data-al]').forEach(b => b.onclick = async () => { const x = alb[+b.dataset.al]; q('#av').innerHTML = `<div class="lrCard"><b>${TYN[x.ty] || '💗'}</b><br>${esc(x.q)}</div>${x.pid || x.mu || x.text ? await viewProof(x) : ''}`; q('#av').scrollIntoView({ behavior: 'smooth' }) });
    }, true);
  }
  /* 💘 默契慾望清單 */
  function showWish(tab = 'a') {
    const mm = matches(), a = WS.me.a || {}, b = WS.pt.a || {}, dn = Object.keys(a).length, pd = Object.keys(b).length;
    open(`<h3>💘 默契慾望清單</h3><small>各自偷偷勾，對方看不到你勾了什麼；只有「兩個人都想要」的才會揭曉。每個月會有新題目；配對成功的做到了可以打勾。</small><div class="lrTabs" style="margin-top:10px"><button type="button" data-tb="a" class="${tab === 'a' ? 'on' : ''}">✍️ 我的作答 ${dn}/${mm.all.length}</button><button type="button" data-tb="m" class="${tab === 'm' ? 'on' : ''}">💘 配對 ${mm.m.length}</button></div><div id="wb"></div>`, p => {
      qa('[data-tb]').forEach(x => x.onclick = () => showWish(x.dataset.tb)); const wb = q('#wb');
      if (tab === 'm') { setTimeout(() => qa('[data-wd]').forEach(b => b.onclick = async () => { const id = b.dataset.wd, dn2 = { ...(U.me.wishDone || {}) }; if (wishDone()[id]) { delete dn2[id]; if ((U.pt.wishDone || {})[id]) X.toast('這項是對方打勾的，對方取消才會拿掉') } else { dn2[id] = Date.now(); burst(['✅', '💗'], 10); beep(880, .15) } await saveMe({ wishDone: dn2 }); showWish('m') }), 0); wb.innerHTML = `<small>${esc(X.name(pt))}已經回答 ${pd} 題</small>${mm.m.length ? `<h3 style="margin-top:12px">💘 你們都想要（做到 ${mm.m.filter(x => wishDone()[x.id]).length}/${mm.m.length}）</h3>${mm.m.map(x => { const d2 = wishDone()[x.id]; return `<div class="lrMatch" style="display:flex;align-items:center;gap:8px"><span style="flex:1">${d2 ? '✅' : '💘'} ${esc(x.t)}${d2 ? `<br><small>${new Date(d2).toLocaleDateString()} 做到了</small>` : ''}</span><button type="button" data-wd="${x.id}" style="padding:6px 10px;font-size:12px">${d2 ? '↩️' : '✅ 我們做到了'}</button></div>` }).join('')}` : '<p>還沒有配對，兩個人都多勾一點吧 😏</p>'}${mm.tk.length ? `<h3 style="margin-top:12px">💬 可以聊聊</h3><small>至少一個人是「可以聊」</small>${mm.tk.map(x => `<div class="lrMatch" style="background:rgba(255,255,255,.08);font-weight:400">💬 ${esc(x.t)}</div>`).join('')}` : ''}`; return }
      const row = (id, t) => `<div class="lrWish"><span>${esc(t)}</span>${[[1, '😍'], [2, '🤔'], [3, '🙅']].map(([v, e]) => `<button type="button" data-w="${id}" data-v="${v}" class="${a[id] === v ? 'on' : ''}">${e}</button>`).join('')}</div>`;
      wb.innerHTML = `<small>😍 想試　🤔 可以聊　🙅 不要</small>${packWish().slice().reverse().map(g => `<h3 style="margin-top:14px">${esc(g.g)} <small style="display:inline;color:#ffd76a">✨ ${esc(g.m)} 新題</small></h3>${g.items.map((t, i) => row(pwId(g, i), t)).join('')}`).join('')}${WISH.map((g, gi) => `<h3 style="margin-top:14px">${g[0]}</h3>${g[1].map((t, i) => row(wishId(gi, i), t)).join('')}`).join('')}<h3 style="margin-top:14px">✨ 我們自己加的</h3>${(D.wishC || []).map(x => row(x.id, x.t)).join('') || '<small>還沒有</small>'}<div class="row"><input id="wn" maxlength="30" placeholder="新增一個項目（兩個人都看得到題目）" style="flex:1;min-width:0;border-radius:12px;padding:10px;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2);font-size:15px"><button type="button" id="wa">新增</button></div>`;
      qa('[data-w]').forEach(x => x.onclick = () => { const id = x.dataset.w, v = +x.dataset.v; WS.me.a = { ...(WS.me.a || {}) }; if (WS.me.a[id] === v) delete WS.me.a[id]; else WS.me.a[id] = v; qa(`[data-w="${id}"]`).forEach(y => y.classList.toggle('on', WS.me.a[id] === +y.dataset.v)); beep(700 + v * 120, .06); saveWish(); matchNote(); ui(); const k = panel.querySelector('[data-tb="a"]'); if (k) k.textContent = `✍️ 我的作答 ${Object.keys(WS.me.a).length}/${matches().all.length}` });
      q('#wa').onclick = async () => { const t = q('#wn').value.trim(); if (!t) return; await saveMe({ wishC: [...(U.me.wishC || []), { id: 'c' + uid6(), t, by: me }] }); X.push(); showWish('a') };
    }, true);
  }
  /* 👗 情趣衣櫃 */
  function showWear(who) {
    who = who || me; const isW = who === WU, L = isW ? WEAR_W : WEAR_H, sh = X.sheet16(isW ? 'lrww' : 'lrwh', isW ? '__lr_ww' : '__lr_wh'), cur = D.wear[who] ?? 0;
    open(`<h3>👗 情趣衣櫃</h3><div class="lrTabs"><button type="button" data-wh="${me}" class="${who === me ? 'on' : ''}">我穿什麼</button><button type="button" data-wh="${pt}" class="${who === pt ? 'on' : ''}">😏 幫${esc(X.name(pt))}換</button></div><div class="lrGrid">${L.map((o, i) => `<button type="button" data-o="${i}" class="${cur === i ? 'on' : ''}">${sh && sh.s && sh.s[i] ? `<img src="${sh.s[i]}" alt="">` : `<span>${o[1]}</span>`}${esc(o[0])}</button>`).join('')}</div>${sh && sh.s ? '' : '<small style="margin-top:8px">服裝圖還沒畫，老公可以到上傳中心匯入「衣櫃」</small>'}`, p => {
      qa('[data-wh]').forEach(b => b.onclick = () => showWear(b.dataset.wh));
      qa('[data-o]').forEach(b => b.onclick = async () => { const i = +b.dataset.o; await act({ wear: { ...(U.me.wear || {}), [who]: { i, ts: Date.now() } } }, who === me ? `👗 換上了${L[i][0]}` : `👗 幫${X.name(pt)}換上${L[i][0]}`); if (who !== me) { X.push(); X.toast(`你幫${X.name(pt)}換上了「${L[i][0]}」😏`) } burst(['✨', L[i][1]], 8); showWear(who) });
    }, true);
  }
  /* 🛁 浴缸：搓開驚喜（隨機雙人動作，或對方藏在泡泡底下的照片） */
  async function vSrc(id) { try { const d = await F.getDoc(dref('dy_v_' + id)); const x = d.exists() ? d.data().x || {} : {}; return /^data:image/.test(x.src || '') ? x.src : null } catch { return null } }
  async function vaultPick(cb) {
    open(`<h3>🫧 從淫水成河挑一張</h3><small>挑好的照片會藏在泡泡底下，${esc(X.name(pt))}搓開才看得到</small><div class="lrGrid" id="vpG"><small>讀取中…</small></div>`, async () => {
      let items = []; try { const d = await F.getDoc(dref('dy_vidx')); items = (d.exists() && d.data().x && d.data().x.items) || [] } catch { }
      items = items.slice(-40).reverse(); const G2 = q('#vpG'); if (!G2) return; if (!items.length) { G2.innerHTML = '<small>淫水成河裡還沒有照片</small>'; return } G2.innerHTML = '';
      for (const it of items) { let th = null; try { const d = await F.getDoc(dref('dy_vt_' + it.id)); th = d.exists() ? (d.data().x || {}).src : null } catch { } if (!th || !q('#vpG')) continue; const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="${th}" alt="" style="width:100%;height:72px;object-fit:cover;border-radius:8px">`; b.onclick = () => cb(it.id); G2.appendChild(b) }
    });
  }
  function gTub() {
    const hp = U.pt.tub && U.pt.tub.to === me && !(U.me.done || {})['tub_' + U.pt.tub.ts] ? U.pt.tub : null, ps = X.sheet16('lrpose', '__lr_pose'), arr = ps && ps.s ? ps.s.filter(Boolean) : [], s2 = arr.length ? pick(arr) : null;
    open(`<h3>🛁 搓開驚喜</h3><small>${hp ? `🎁 ${esc(X.name(pt))}在泡泡底下藏了一張照片，用手指搓開！` : '用手指搓開泡泡，每次底下都不一樣 🫧'}</small><div class="lrCard" id="tbC" style="height:300px;padding:0;background:${s2 && !hp ? `url(${s2}) center/contain no-repeat,linear-gradient(#7fd8ff,#ffc4e1)` : 'linear-gradient(#7fd8ff,#ffc4e1)'}">${s2 || hp ? '' : '<div style="font-size:90px;text-align:center;line-height:300px">🛁💕</div>'}<canvas></canvas></div><div id="tr"></div><div class="row" style="justify-content:center"><button type="button" id="tbH">🫧 藏一張照片給${esc(X.name(pt))}</button></div>`, async p => {
      if (hp) { const src = await vSrc(hp.id); const c2 = q('#tbC'); if (c2) c2.style.background = src ? `url(${src}) center/cover` : 'linear-gradient(#7fd8ff,#ffc4e1)' }
      const cvs = p.querySelector('#tbC canvas'); if (!cvs) return;
      scratch(cvs, { foam: true, pct: .55, done: () => { beep(660, .2); beep(990, .3); burst(['🫧', '💕', '🌹'], 18); act(hp ? { done: done('tub_' + hp.ts) } : {}, hp ? '🛁 搓開了對方藏的照片' : '🛁 搓開了泡泡'); if (hp) live({ msg: { t: `🫧 ${X.name(me)}搓開了你藏在泡泡底下的照片 😳`, ts: Date.now() } }); q('#tr').innerHTML = `<p style="text-align:center">${hp ? '🎁 是對方偷偷藏的驚喜 😳' : '泡泡搓完了 🫧'}</p><div class="row" style="justify-content:center"><button class="go" type="button" id="tbA">🔄 再搓一次</button></div>`; q('#tbA').onclick = gTub } });
      q('#tbH').onclick = () => vaultPick(async id => { await saveMe({ tub: { id, to: pt, ts: Date.now() } }); X.push(); X.toast(`藏好了，等${X.name(pt)}來搓開 🫧`); burst('🫧', 10); closeP() });
    });
  }
  /* 🛏️ 心跳同步 */
  function gBed() {
    open(`<h3>🛏️ 心跳同步</h3><small id="bs"></small><div class="lrHold" id="bh"><span>❤️</span></div><div id="br" style="text-align:center"></div>`, p => {
      const bh = p.querySelector('#bh'); let holding = false, prog = 0, lastW = 0, fin = false;
      const st = () => { const on = ptOn(), ph = LV.pt.hold && Date.now() - LV.pt.hold < 2600; p.querySelector('#bs').textContent = fin ? '' : on ? (ph ? `💓 ${X.name(pt)}也按住了！不要放開…` : `${X.name(pt)}在房間裡，兩個人一起按住愛心 10 秒`) : `${X.name(pt)}不在，按住 10 秒留下一個擁抱給他`; return { on, ph } };
      const down = e => { e.preventDefault(); if (fin) return; holding = true; bh.classList.add('on'); live({ hold: Date.now() }); lastW = Date.now(); beep(330, .1) };
      const up = () => { if (!holding) return; holding = false; bh.classList.remove('on'); live({ hold: 0 }) };
      bh.addEventListener('pointerdown', down); bh.addEventListener('pointerup', up); bh.addEventListener('pointercancel', up); bh.addEventListener('pointerleave', up);
      const iv = setInterval(() => {
        const { on, ph } = st(); if (fin) return;
        if (holding && Date.now() - lastW > 1000) { live({ hold: Date.now() }); lastW = Date.now() }
        if (holding && (ph || !on)) { prog = Math.min(1, prog + .01); if (Math.round(prog * 100) % 10 === 0) beep(ph ? 440 : 330, .08, 'sine', .05) } else prog = Math.max(0, prog - .006);
        bh.style.setProperty('--p', prog * 100 + '%');
        if (prog >= 1) { fin = true; up(); const ps = X.sheet16('lrpose', '__lr_pose'), s = ps && ps.s && (ph ? ps.s[15] : ps.s[9]); burst(['❤️', '💓', '💕'], 22); beep(523, .2); beep(659, .25); beep(784, .4);
          if (ph) { act({}, '💓 一起心跳同步了 10 秒'); p.querySelector('#br').innerHTML = `${s ? `<img src="${s}" alt="" style="width:70%">` : ''}<p>💓 兩顆心跳同步了！</p>` }
          else { act({ hug: { by: me, to: pt, ts: Date.now() } }, '🤗 留下一個 10 秒的擁抱'); X.push(); p.querySelector('#br').innerHTML = `${s ? `<img src="${s}" alt="" style="width:70%">` : ''}<p>🤗 已經留下一個 10 秒的擁抱給${esc(X.name(pt))}</p>` } }
      }, 100);
      pcl.push(() => { clearInterval(iv); up() }); st();
    });
  }
  function hugFx() { try { localStorage.setItem('lrHug', String(D.hug.ts)) } catch { } const ps = X.sheet16('lrpose', '__lr_pose'), s = ps && ps.s && ps.s[9]; open(`<h3>🤗 ${esc(X.name(pt))}留給你一個擁抱</h3>${s ? `<img src="${s}" alt="" style="width:70%;display:block;margin:0 auto">` : '<div style="font-size:90px;text-align:center">🤗</div>'}<p style="text-align:center">按著愛心整整 10 秒，想著你 💓</p><div class="row" style="justify-content:center"><button class="go" type="button" id="hb">🤗 抱回去</button></div>`, p => { burst(['🤗', '💕', '❤️'], 20); p.querySelector('#hb').onclick = () => gBed() }) }
  /* 🍸 吧台 */
  function gBar() {
    open(`<h3>🍸 今晚特調</h3><small>搖手機（或連點雪克杯）15 下，調出一杯今晚的特調</small><div class="lrShaker" id="sk">🍸</div><div class="lrHeart" style="padding:0"><i><em id="sp" style="width:0"></em></i></div><div class="row" style="justify-content:center"><button type="button" id="sm">📳 用搖的</button></div><div id="sr"></div>`, p => {
      let n = 0, fin = false; const sk = p.querySelector('#sk');
      const hit = () => { if (fin) return; n++; sk.classList.remove('s'); void sk.offsetWidth; sk.classList.add('s'); beep(200 + n * 40, .06, 'square', .03); p.querySelector('#sp').style.width = (n / 15 * 100) + '%'; if (n >= 15) { fin = true; const k = pick(COCKTAILS); sk.style.display = 'none'; burst(['🍸', '✨', '💋'], 14); beep(880, .3); act({}, `🍸 調出「${k[0]}」`);
        p.querySelector('#sr').innerHTML = `<div class="lrGlass"><i></i><em style="background:linear-gradient(180deg,${k[1]},${k[1]}cc)"></em><b></b><u></u></div><div class="lrRes">${esc(k[0])}</div><div class="lrCard" style="text-align:center">${esc(k[2])}</div><div class="row" style="justify-content:center"><button class="go" type="button" id="sg">💌 請${esc(X.name(pt))}喝</button><button type="button" id="sa">🔄 再調一杯</button></div>`; p.querySelector('#sg').onclick = () => giveCard({ ty: 'c', q: `「${k[0]}」：${k[2]}` }); p.querySelector('#sa').onclick = gBar } };
      sk.addEventListener('pointerdown', hit);
      p.querySelector('#sm').onclick = async () => { if (!(await motionOK())) return X.toast('這支手機沒有開放動作感應，用點的就好'); X.toast('📳 開始搖！'); pcl.push(onShake(hit)) };
    });
  }
  /* 🎡 命令轉盤 */
  function gWheel() {
    open(`<h3>🎡 命令轉盤</h3><small>用手指撥轉盤，或按「轉」</small><div style="position:relative;width:270px;height:270px;margin:12px auto"><canvas id="wc" width="540" height="540" style="width:270px;height:270px;touch-action:none"></canvas><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:28px">🔻</div></div><div class="lrRes" id="wr"></div><div class="row" style="justify-content:center"><button class="go" type="button" id="wg">🎡 轉</button></div><div id="wx"></div>`, p => {
      const wc = p.querySelector('#wc'), g = wc.getContext('2d'), N = WHEEL.length, cols = ['#ff5fa2', '#c2185b', '#ff8fc3', '#8e24aa', '#ff3d6e', '#6a1b9a', '#ffa3c7', '#ad1457']; let ang = 0, v = 0, spinning = false, raf = 0, lx = null;
      const drawW = () => { g.clearRect(0, 0, 540, 540); g.save(); g.translate(270, 270); g.rotate(ang); for (let i = 0; i < N; i++) { g.fillStyle = cols[i]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 260, i * 2 * Math.PI / N, (i + 1) * 2 * Math.PI / N); g.fill(); g.save(); g.rotate((i + .5) * 2 * Math.PI / N); g.fillStyle = '#fff'; g.font = '700 34px sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(WHEEL[i], 235, 0); g.restore() } g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(270, 270, 34, 0, 7); g.fill(); g.font = '40px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('💋', 270, 272) };
      const step = () => { ang += v; v *= .985; if (Math.abs(v) > .002) { if (Math.random() < Math.abs(v) * 2) beep(1200, .02, 'square', .02); drawW(); raf = requestAnimationFrame(step) } else { spinning = false; drawW(); const a = ((-Math.PI / 2 - ang) % (2 * Math.PI) + 4 * Math.PI) % (2 * Math.PI), part = WHEEL[Math.floor(a / (2 * Math.PI / N))], ac = pick(DICE_A), tm = pick(TIMES); p.querySelector('#wr').textContent = `${part}・${ac}・${tm}`; beep(880, .2); burst(['🎡', '🔥'], 10); act({}, `🎡 ${part}・${ac}`);
        p.querySelector('#wx').innerHTML = `<div class="row" style="justify-content:center"><button class="go" type="button" id="wt">⏱️ 現在就做</button></div><div id="wtv"></div>`; p.querySelector('#wt').onclick = () => timer(tm === '10 秒' ? 10 : tm === '30 秒' ? 30 : tm === '1 分鐘' ? 60 : 180, p.querySelector('#wtv')) } };
      const go = sp => { if (spinning) return; spinning = true; v = sp; p.querySelector('#wr').textContent = ''; step() };
      wc.addEventListener('pointerdown', e => { lx = [e.clientX, e.clientY, performance.now()]; wc.setPointerCapture(e.pointerId) });
      wc.addEventListener('pointerup', e => { if (!lx) return; const d = Math.hypot(e.clientX - lx[0], e.clientY - lx[1]), dt = Math.max(30, performance.now() - lx[2]); lx = null; if (d > 20) go(Math.max(.15, Math.min(.6, d / dt * .12))) });
      p.querySelector('#wg').onclick = () => go(.3 + Math.random() * .25); drawW(); pcl.push(() => cancelAnimationFrame(raf));
    });
  }
  /* 🪞 鏡子 */
  function gMirror(tab = 'cam') {
    const t = theme(), ph = X.doc1('lrph_' + t.k, '__lr_ph_' + t.k);
    open(`<h3>🪞 鏡面自拍</h3><div class="lrTabs"><button type="button" data-tb="cam" class="${tab === 'cam' ? 'on' : ''}">📷 我們自己拍</button><button type="button" data-tb="ai" class="${tab === 'ai' ? 'on' : ''}">🖼️ ${esc(t.n)}合照</button></div><div id="mb"></div>`, p => {
      qa('[data-tb]').forEach(b => b.onclick = () => gMirror(b.dataset.tb)); const mb = q('#mb');
      if (tab === 'ai') { mb.innerHTML = ph && ph.s ? `<img class="lrPv" src="${ph.s}" alt=""><div class="row"><button class="go" type="button" id="mv">🔒 存進淫水成河</button></div>` : `<p>這間房的兩人合照還沒畫。老公可以到「🎨 上傳中心 → 💋 情色小窩」匯入「${esc(t.n)}・鏡子自拍」。</p>`; q('#mv')?.addEventListener('click', async () => { try { await X.saveVault(ph.s); X.toast('已存進淫水成河 🔒') } catch { X.toast('存檔失敗') } }); return }
      mb.innerHTML = `<div class="row"><button class="go" type="button" id="mc">📷 開相機自拍</button><button type="button" id="mp">🖼️ 從相簿選</button></div><small>拍完可以加情趣相框和貼紙，存進淫水成河</small><div id="me"></div>`;
      const edit = async src => { if (!src) return; const im = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = src }); let fr = 0, sel = '💋'; const stk = [];
        q('#me').innerHTML = `<canvas id="mcv" width="1080" height="1350" style="width:100%;border-radius:14px;touch-action:none"></canvas><div class="row">${['💗 愛心', '💜 霓虹', '📸 拍立得', '⬜ 無框'].map((n, i) => `<button type="button" data-fr="${i}" class="${i === 0 ? 'on' : ''}">${n}</button>`).join('')}</div><small>選一個貼紙，點照片貼上</small><div class="row">${STK.map(e => `<button type="button" data-sk="${e}" class="${e === sel ? 'on' : ''}" style="font-size:20px;padding:6px 8px">${e}</button>`).join('')}<button type="button" id="mu">↩️</button></div><div class="row"><button class="go" type="button" id="msv">🔒 存進淫水成河</button></div>`;
        const mc = q('#mcv'), g = mc.getContext('2d');
        const render = () => { const W2 = 1080, H2 = 1350, pad = fr === 3 ? 0 : fr === 2 ? 60 : 40, bot = fr === 2 ? 220 : pad; g.fillStyle = fr === 2 ? '#fff' : '#000'; g.fillRect(0, 0, W2, H2); const iw = W2 - pad * 2, ih = H2 - pad - bot, s = Math.max(iw / im.naturalWidth, ih / im.naturalHeight); g.save(); g.beginPath(); g.rect(pad, pad, iw, ih); g.clip(); g.drawImage(im, pad + (iw - im.naturalWidth * s) / 2, pad + (ih - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s); g.restore();
          if (fr === 0) { g.strokeStyle = '#ff5fa2'; g.lineWidth = 40; g.strokeRect(20, 20, W2 - 40, H2 - 40); g.font = '70px serif'; for (let i = 0; i < 14; i++) g.fillText('💗', (i * 83) % W2, i % 2 ? 70 : H2 - 10) }
          if (fr === 1) { g.shadowColor = '#d36bff'; g.shadowBlur = 40; g.strokeStyle = '#f3c2ff'; g.lineWidth = 14; g.strokeRect(30, 30, W2 - 60, H2 - 60); g.shadowBlur = 0; g.font = '700 64px sans-serif'; g.fillStyle = '#f3c2ff'; g.textAlign = 'center'; g.fillText('LOVE NIGHT', W2 / 2, H2 - 70); g.textAlign = 'left' }
          if (fr === 2) { g.fillStyle = '#5a0b2b'; g.font = '700 54px sans-serif'; g.textAlign = 'center'; g.fillText(`${t.n}・${today()}`, W2 / 2, H2 - 90); g.textAlign = 'left' }
          g.textAlign = 'center'; g.textBaseline = 'middle'; for (const s2 of stk) { g.font = `${s2[3]}px serif`; g.fillText(s2[0], s2[1], s2[2]) } g.textAlign = 'left'; g.textBaseline = 'alphabetic' };
        render();
        mc.addEventListener('pointerdown', e => { const b = mc.getBoundingClientRect(); stk.push([sel, (e.clientX - b.left) / b.width * 1080, (e.clientY - b.top) / b.height * 1350, 130 + Math.random() * 60]); beep(880, .05); render() });
        qa('[data-fr]').forEach(b => b.onclick = () => { fr = +b.dataset.fr; qa('[data-fr]').forEach(x => x.classList.toggle('on', x === b)); render() });
        qa('[data-sk]').forEach(b => b.onclick = () => { sel = b.dataset.sk; qa('[data-sk]').forEach(x => x.classList.toggle('on', x === b)) });
        q('#mu').onclick = () => { stk.pop(); render() };
        q('#msv').onclick = async () => { const b = q('#msv'); b.disabled = true; b.textContent = '儲存中…'; try { await X.saveVault(mc.toDataURL('image/jpeg', .85)); act({}, '🪞 拍了一張鏡面自拍'); burst(['📸', '💋'], 10); X.toast('已存進淫水成河 🔒'); b.textContent = '✅ 已存' } catch { b.disabled = false; b.textContent = '🔒 存進淫水成河'; X.toast('存檔失敗') } };
      };
      q('#mc').onclick = () => pickFile('image/*', 'user').then(edit); q('#mp').onclick = () => pickFile('image/*').then(edit);
    }, true);
  }
  /* 🎁 玩具櫃 */
  function showCab() {
    const ts = X.sheet16('lrtoy', '__lr_toy');
    open(`<h3>🎁 助興玩具櫃</h3><small>點一個玩具，翻開看看玩法</small><div class="lrGrid">${TOYS.map((t, i) => `<button type="button" data-t="${i}">${ts && ts.s && ts.s[i] ? `<img src="${ts.s[i]}" alt="">` : `<span>${t.e}</span>`}${esc(t.n)}</button>`).join('')}</div><div id="ty"></div>`, p => {
      qa('[data-t]').forEach(b => b.onclick = () => { const i = +b.dataset.t, t = TOYS[i], im = ts && ts.s && ts.s[i]; q('#ty').innerHTML = `<div class="lrFlip" style="width:min(260px,80%)"><div class="in"><div class="bk" style="background:${back()};background-size:cover"></div><div class="fc" style="background:${face('d')};background-size:cover">${im ? `<img src="${im}" alt="" style="width:64px">` : `<div style="font-size:48px">${t.e}</div>`}<b>${esc(t.n)}</b><p style="font-size:13px">${esc(t.how)}<br><br>🔥 ${esc(t.dare)}</p></div></div></div>`; beep(520, .1); setTimeout(() => { q('.lrFlip')?.classList.add('on'); beep(780, .12) }, 100); q('#ty').scrollIntoView({ behavior: 'smooth' }) });
    }, true);
  }
  /* 🗝️ 藏寶 */
  function showHide() {
    const mine = D.hideIn, out = D.hideOut.slice(0, 6);
    open(`${mine.length ? `<div class="lrCard" style="background:linear-gradient(135deg,#7a4a00,#3a1d00);border-color:#ffd76a"><b>✨ ${esc(X.name(pt))}在房間裡藏了 ${mine.length} 個寶物</b><br><small>點房間裡的設施找找看，會告訴你冷還是熱</small></div><div class="row"><button class="go" type="button" id="hs">🔦 開始找</button></div>` : ''}
      <h3>🗝️ 藏一個寶物給${esc(X.name(pt))}</h3><small>1. 選要藏什麼</small><div class="row"><button type="button" data-hk="photo">📷 照片</button><button type="button" data-hk="text">✍️ 情話</button></div>
      ${out.length ? `<div class="lrLog">${out.map(x => `<div>藏在「${esc((SPOTS.find(s => s.k === x.spot) || {}).n)}」・${x.kind === 'photo' ? '📷' : x.kind === 'voice' ? '🎙️' : '✍️'} → ${x.found ? '✅ 找到了' : '還沒找到'}</div>`).join('')}</div>` : ''}`, p => {
      q('#hs')?.addEventListener('click', () => { closeP(); hunt = true; huntMiss = 0; const b = document.createElement('div'); b.className = 'lrHunt'; b.id = 'lrHuntB'; b.innerHTML = '🔦 尋寶中：點房間裡的設施 <button type="button">結束</button>'; W.appendChild(b); b.querySelector('button').onclick = endHunt });
      qa('[data-hk]').forEach(b => b.onclick = () => proof(b.dataset.hk, pr => { open(`<h3>🗝️ 2. 藏在哪裡？</h3><div class="row">${SPOTS.filter(s => s.k !== 'exit').map(s => `<button type="button" data-hp="${s.k}">${s.ic} ${esc(s.n)}</button>`).join('')}</div>`, () => qa('[data-hp]').forEach(x => x.onclick = async () => { await act({ hide: push('hide', { by: me, to: pt, spot: x.dataset.hp, ...pr }) }, '🗝️ 藏了一個寶物'); X.push(); X.toast('藏好了，等對方來找 🤫'); closeP() })) }));
    });
  }
  function endHunt() { hunt = false; document.getElementById('lrHuntB')?.remove() }
  async function huntTap(s) {
    const tr = D.hideIn; if (!tr.length) return endHunt();
    const f = tr.find(x => x.spot === s.k);
    if (!f) { huntMiss++; const sp = spotsOf(), d = Math.min(...tr.map(x => { const z = sp.find(y => y.k === x.spot); return z ? Math.hypot(z.x - s.x, z.y - s.y) : 9 })); X.toast(d < .25 ? '🔥 很燙了！就在附近' : d < .45 ? '😊 有點溫度了' : '🧊 冷冰冰的……'); beep(d < .25 ? 880 : d < .45 ? 520 : 260, .1); return }
    beep(660, .15); beep(990, .25); burst(['✨', '💎', '💗'], 20);
    await act({ done: done(f.id) }, `✨ 找到了藏在${s.n}的寶物`); X.push();
    open(`<h3>💎 找到了！藏在${esc(s.n)}</h3><div id="hv"><small>打開中…</small></div>`, async () => { const el = q('#hv'), h = await viewProof(f); if (el) el.innerHTML = h });
    if (!D.hideIn.length) endHunt();
  }
  /* 💌 邀請 */
  function showInv() {
    const inc = D.invIn, out = D.invOut.slice(0, 3);
    open(`${inc.map(i => `<div class="lrCard">💌 ${esc(X.name(pt))}的邀請<br><b>${esc(i.th)}</b>・${esc(i.tm)}</div><div class="row"><button class="go" type="button" data-ok="${i.id}">💗 接受</button><button type="button" data-no="${i.id}">🙈 撒嬌拒絕</button></div>`).join('')}
      <h3>💌 寄一封今晚的邀請</h3><div class="row">${INV_T.map((t, i) => `<button type="button" data-th="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="row">${['今晚 9 點', '今晚 10 點', '今晚 11 點', '等等就來', '下次見面'].map(t => `<button type="button" data-tm="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <div class="row"><button class="go" type="button" id="is">寄出邀請</button></div>
      ${out.length ? `<div class="lrLog">${out.map(i => `<div>我邀請：${esc(i.th)}・${esc(i.tm)} → ${i.ans === 'ok' ? '💗 接受了' : i.ans === 'no' ? '🙈 撒嬌拒絕' : '等待回覆'}</div>`).join('')}</div>` : ''}`, p => {
      let th = '', tm = '';
      qa('[data-th]').forEach(b => b.onclick = () => { th = INV_T[+b.dataset.th]; qa('[data-th]').forEach(x => x.classList.toggle('on', x === b)) });
      qa('[data-tm]').forEach(b => b.onclick = () => { tm = b.dataset.tm; qa('[data-tm]').forEach(x => x.classList.toggle('on', x === b)) });
      q('#is').onclick = async () => { if (!th || !tm) return X.toast('選一個主題和時間'); await act({ inv: push('inv', { by: me, to: pt, th, tm }) }, `💌 寄出邀請：${th}`); X.push(); X.toast('邀請寄出了 💌'); burst('💌', 8); closeP() };
      const ans = async (id, a) => { await act({ ans: { ...(U.me.ans || {}), [id]: a } }, a === 'ok' ? '💗 接受了今晚的邀請' : '🙈 撒嬌拒絕了邀請'); if (a === 'ok') burst(['💗', '💋'], 16); X.push(); showInv() };
      qa('[data-ok]').forEach(b => b.onclick = () => ans(b.dataset.ok, 'ok')); qa('[data-no]').forEach(b => b.onclick = () => ans(b.dataset.no, 'no'));
    });
  }
  /* 💞 見面倒數 */
  function showMeet() {
    const dd = dayDiff(D.meet && D.meet.date);
    open(`<h3>💞 見面倒數</h3>${dd != null && dd >= -1 ? `<div class="lrRes" style="font-size:40px">${dd > 0 ? dd + ' 天' : dd === 0 ? '就是今天！' : '見面之夜'}</div><small style="text-align:center">${esc(D.meet.date)}・${esc(nm(D.meet.by))}設定的</small>` : ''}<p>越接近見面，房間裡的花瓣會越多；見面當天會開放「見面之夜・星光蜜月房」。</p><div class="row"><input type="date" id="md" value="${esc(D.meet && D.meet.date || '')}" style="flex:1;border-radius:12px;padding:10px;font-size:16px;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2)"><button class="go" type="button" id="ms">設定</button></div>${D.meet ? '<div class="row"><button type="button" id="mx">清除</button></div>' : ''}`, p => {
      q('#ms').onclick = async () => { const v = q('#md').value; if (!v) return; await setS('meet', { date: v, by: me }); X.push(); burst(['💞', '✨'], 14); showMeet() };
      q('#mx')?.addEventListener('click', async () => { await setS('meet', null); showMeet() });
    });
  }

  /* 👆 戳戳人偶：點頭害羞、點身體牽手、連點撒嬌 */
  function poke(u, part, remote) {
    const now = performance.now(); BL[u] = Math.min(100, (BL[u] || 0) + ({ head: 16, hand: 11, tickle: 26 }[part] || 10)); if (part === 'hand') { const o2 = u === HU ? WU : HU; BL[o2] = Math.min(100, (BL[o2] || 0) + 8) }
    if (BL[u] >= 100) { BL[u] = 0; TPOSE = { t: now, p: pick([3, 10, 13, 9, 15]), long: 1 }; R[u] = { t0: now, kind: 'head', e: '💗' }; burst(['💗', '💕', '😳', '✨'], 26); beep(523, .2); beep(659, .25); beep(784, .3); beep(1047, .5); X.toast(`💗 ${u === me ? '你' : X.name(u)}的害羞值爆表了！`); if (!remote) live({ poke: { u, part, ts: Date.now() } }); return }
    if (part === 'head') { R[u] = { t0: now, kind: 'head', e: pick(['😳', '🥰', '😘', '☺️', '💗']) }; beep(880, .08); beep(1175, .12) }
    else if (part === 'hand') { HAND = now; R[HU] = { t0: now, kind: 'head', e: '💞' }; R[WU] = { t0: now + 120, kind: 'head', e: '🤭' }; beep(523, .1); beep(659, .15) }
    else { R[u] = { t0: now, kind: 'tickle', e: pick(['😆', '🤣', '😝']) }; TPOSE = { t: now, p: pick([9, 13, 5, 12, 0, 3]) }; beep(700, .06, 'square', .03); beep(900, .06, 'square', .03) }
    burst(part === 'hand' ? ['💞', '🤝', '💗'] : part === 'head' ? ['💗', '💕'] : ['😆', '💗', '✨'], part === 'tickle' ? 14 : 7);
    if (remote) { const pn = { head: '頭', hand: '手', tickle: '癢癢' }[part]; X.toast(part === 'tickle' ? `😆 ${X.name(pt)}一直戳${u === me ? '你' : '自己'}，撒嬌中` : `👆 ${X.name(pt)}戳了${u === me ? '你' : '自己'}的${pn}`) }
    else { live({ poke: { u, part, ts: Date.now() } }); X.track && X.track('情色小窩｜戳戳人偶・' + part) }
  }
  /* 💃 換裝伸展台 */
  const bestOf = (who, i) => { const all = [...(U.me.showRates || []), ...(U.pt.showRates || [])].filter(r => r.who === who && r.i === i); return all.length ? Math.max(...all.map(r => r.score)) : 0 };
  function showPick(who) {
    who = who || pt; const isW = who === WU, L = isW ? WEAR_W : WEAR_H, sh = X.sheet16(isW ? 'lrww' : 'lrwh', isW ? '__lr_ww' : '__lr_wh'); let sel = D.wear[who] ?? 0;
    open(`<h3>💃 換裝伸展台</h3><small>挑一套衣服，按「開始走秀」。${esc(X.name(pt))}在房間就會即時看到，不在的話下次進來會自動播放。</small><div class="lrTabs" style="margin-top:8px"><button type="button" data-wh="${pt}" class="${who === pt ? 'on' : ''}">😏 讓${esc(X.name(pt))}走秀</button><button type="button" data-wh="${me}" class="${who === me ? 'on' : ''}">我來走秀</button></div><div class="lrGrid">${L.map((o, i) => { const bs = bestOf(who, i); return `<button type="button" data-o="${i}" class="${sel === i ? 'on' : ''}">${sh && sh.s && sh.s[i] ? `<img src="${sh.s[i]}" alt="">` : `<span>${o[1]}</span>`}${esc(o[0])}${bs ? `<b style="color:#ffd76a">🏆${bs}</b>` : ''}</button>` }).join('')}</div><div class="row" style="justify-content:center"><button class="go" type="button" id="sgo">💃 開始走秀</button></div>`, p => {
      qa('[data-wh]').forEach(b => b.onclick = () => showPick(b.dataset.wh));
      qa('[data-o]').forEach(b => b.onclick = () => { sel = +b.dataset.o; qa('[data-o]').forEach(x => x.classList.toggle('on', x === b)); beep(700, .05) });
      q('#sgo').onclick = () => { const ts = Date.now(), st = Math.floor(Math.random() * 3); closeP(); act({ wear: { ...(U.me.wear || {}), [who]: { i: sel, ts } }, show: { who, i: sel, ts, st } }, `💃 ${who === me ? '我' : X.name(pt)}的「${L[sel][0]}」走秀`); live({ show: { who, i: sel, ts, st } }); X.push(); showRunway(who, sel, false, st, ts) };
    }, true);
  }
  function showRunway(who, wi, remote, st = 0, sts = 0) {
    const STY = [{ n: '💗 粉紅聚光燈', c: '#ff8fc3', run: 'rgba(40,10,40,.95)', tempo: 260, bass: [90, 70] }, { n: '💜 霓虹雷射', c: '#b46bff', run: 'rgba(15,8,40,.95)', tempo: 220, bass: [110, 82] }, { n: '✨ 金色亮片', c: '#ffd76a', run: 'rgba(40,26,8,.95)', tempo: 300, bass: [80, 60] }][st] || { n: '', c: '#ff8fc3', run: 'rgba(40,10,40,.95)', tempo: 260, bass: [90, 70] };
    if (SHOW) return; const isW = who === WU, L = isW ? WEAR_W : WEAR_H, i = isW ? 1 : 0;
    const ov = document.createElement('div'); ov.style.cssText = 'position:absolute;inset:0;z-index:7;background:#000;touch-action:none'; ov.innerHTML = `<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="rwB" style="position:absolute;left:0;right:0;bottom:14px;display:none;justify-content:center;gap:8px"><button type="button" data-rw="again" style="background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:12px;padding:10px 14px">👏 再看一次</button><button type="button" data-rw="save" style="background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;border:0;border-radius:12px;padding:10px 14px;font-weight:700">🔒 存最後一幕</button><button type="button" data-rw="x" style="background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:12px;padding:10px 14px">✕ 關閉</button></div>`;
    W.appendChild(ov); const rc = ov.querySelector('canvas'), g = rc.getContext('2d'), dp = Math.min(2, devicePixelRatio || 1), RW = W.clientWidth, RH = W.clientHeight; rc.width = RW * dp; rc.height = RH * dp; g.scale(dp, dp);
    const bgShot = document.createElement('canvas'); bgShot.width = cv.width; bgShot.height = cv.height; bgShot.getContext('2d').drawImage(cv, 0, 0);
    const wear0 = D.wear[who]; D.wear[who] = wi; const [im] = frame(who, i, false); D.wear[who] = wear0;
    let t0 = performance.now(), run2 = true, shot = null, beat = 0;
    const music = setInterval(() => { beat++; beep(beat % 2 ? STY.bass[0] : STY.bass[1], .12, 'sine', .12); if (beat % 2 === 0) beep(2400, .03, 'square', .015); if (beat % 8 === 4) beep([523, 587, 659, 784][(beat / 8 | 0) % 4], .25, 'triangle', .04) }, STY.tempo);
    const flashes = [], glit = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]);
    function fr(t) {
      if (!run2) return; requestAnimationFrame(fr); const k = (t - t0) / 1000; g.clearRect(0, 0, RW, RH);
      g.globalAlpha = 1; g.drawImage(bgShot, 0, 0, RW, RH); g.fillStyle = `rgba(5,0,10,${Math.min(.82, k * .8)})`; g.fillRect(0, 0, RW, RH);
      // 伸展台
      if (st === 1 && k > .8) { for (let n = 0; n < 4; n++) { const a = Math.sin(k * 1.3 + n * 1.6) * .7; g.save(); g.translate(RW * (n % 2 ? .1 : .9), 0); g.rotate(a + (n % 2 ? -.3 : .3)); g.fillStyle = ['rgba(180,107,255,.35)', 'rgba(255,80,200,.35)', 'rgba(80,200,255,.3)', 'rgba(255,255,255,.25)'][n]; g.fillRect(-2, 0, 4, RH * 1.4); g.restore() } }
      if (st === 2 && k > .8) { for (const q3 of glit) { const y = ((q3[1] + k * .12 * (1 + q3[2])) % 1) * RH; g.fillStyle = `rgba(255,215,106,${.4 + .6 * Math.abs(Math.sin(k * 6 + q3[2] * 9))})`; g.fillRect(q3[0] * RW, y, 2.5, 2.5) } }
      const top = RH * .34, bot = RH * .98; g.fillStyle = STY.run; g.beginPath(); g.moveTo(RW * .44, top); g.lineTo(RW * .56, top); g.lineTo(RW * .82, bot); g.lineTo(RW * .18, bot); g.fill();
      for (let n = 0; n < 12; n++) { const f = n / 11, y = top + (bot - top) * f, on = (Math.floor(k * 6) + n) % 3 === 0; g.fillStyle = on ? STY.c : 'rgba(255,255,255,.25)'; const xl = RW * (.44 - .26 * f), xr = RW * (.56 + .26 * f), r2 = 1.5 + f * 2.5; g.beginPath(); g.arc(xl, y, r2, 0, 7); g.arc(xr, y, r2, 0, 7); g.fill() }
      // 走秀的人：從後面走到最前面，再擺姿勢
      const wk = Math.min(1, Math.max(0, (k - 1) / 5)), e2 = wk * wk * (3 - 2 * wk), y = top + (bot - top - RH * .06) * e2, sc = .45 + e2 * .75, sz = RW * .42 * sc, posing = k > 6;
      const sx = RW / 2 + (posing ? 0 : Math.sin(k * 7) * 4 * sc);
      const sp2 = g.createRadialGradient(sx, y - sz * .5, 0, sx, y - sz * .5, sz * .9); sp2.addColorStop(0, `rgba(255,240,250,${k > .8 ? .38 : 0})`); sp2.addColorStop(1, 'rgba(255,240,250,0)'); g.fillStyle = sp2; g.beginPath(); g.moveTo(sx - sz * .12, -10); g.lineTo(sx + sz * .12, -10); g.lineTo(sx + sz * .7, y + 6); g.lineTo(sx - sz * .7, y + 6); g.fill();
      g.fillStyle = 'rgba(255,220,240,.18)'; g.beginPath(); g.ellipse(sx, y, sz * .5, sz * .09, 0, 0, 7); g.fill();
      if (im && k > .8) { const bob = posing ? 0 : -Math.abs(Math.sin(k * 7)) * 7 * sc, flip = posing && ((k > 7.2 && k < 8.4) || k > 9.2) ? -1 : 1, pk = posing ? 1 + .05 * Math.sin((k - 6) * 6) : 1, rot = posing ? Math.sin((k - 6) * 3) * .06 : Math.sin(k * 7) * .04; g.save(); g.translate(sx, y + bob); g.rotate(rot); g.scale(flip * pk, pk); g.drawImage(im, -sz / 2, -sz, sz, sz); g.restore() }
      if (posing && Math.random() < .12) flashes.push({ x: Math.random() < .5 ? RW * (.05 + Math.random() * .12) : RW * (.83 + Math.random() * .12), y: RH * (.4 + Math.random() * .5), t: k });
      for (const f2 of flashes) { const a = 1 - (k - f2.t) * 4; if (a > 0) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(f2.x, f2.y, 6 + (1 - a) * 10, 0, 7); g.fill() } }
      if (posing && k < 6.15) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 0, RW, RH) }
      if (posing) { for (let n = 0; n < 6; n++) { const a = (k * 1.4 + n / 6) % 1; g.globalAlpha = 1 - a; g.font = `${16 + a * 12}px serif`; g.textAlign = 'center'; g.fillText(['💗', '✨', '💋'][n % 3], sx + Math.sin(n * 2 + k) * sz * .45, y - sz - a * 60) } g.globalAlpha = 1 }
      g.fillStyle = '#ffd6ea'; g.font = '700 17px sans-serif'; g.textAlign = 'center'; g.globalAlpha = Math.min(1, k); g.fillText(`💃 ${who === me ? '我' : X.name(who)}的「${L[wi][0]}」走秀`, RW / 2, 34); g.font = '12px sans-serif'; g.fillText(STY.n, RW / 2, 54); g.globalAlpha = 1;
      if (k > 8.1 && !shot) { try { shot = rc.toDataURL('image/jpeg', .88) } catch { } }
      if (k > 10 && ov.querySelector('#rwB').style.display !== 'flex') { ov.querySelector('#rwB').style.display = 'flex'; clearInterval(music); beep(784, .2); beep(1047, .35); burst(['👏', '💗', '✨'], 16); if (who !== me && sts && !ov._rate) { ov._rate = 1; rateUI() } }
    }
    function rateUI() { let sc = 0, hearts = 0; const d2 = document.createElement('div'); d2.style.cssText = 'position:absolute;left:8px;right:8px;top:70px;background:rgba(20,5,20,.92);border:1px solid #ff8fc3;border-radius:18px;padding:12px;text-align:center;color:#fff'; d2.innerHTML = `<b>🏆 幫這場走秀打分數</b><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button type="button" data-sc="${n}" style="width:40px;height:40px;border-radius:10px;border:0;background:rgba(255,255,255,.12);color:#fff;font-weight:800">${n}</button>`).join('')}</div><button type="button" id="rwH" style="font-size:30px;background:none;border:0">💗</button><div id="rwHn" style="font-size:13px;color:#ffd6ea">連點愛心丟給對方：0 顆</div><button type="button" id="rwS" style="margin-top:10px;background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;border:0;border-radius:12px;padding:10px 18px;font-weight:700">送出評分</button>`; ov.appendChild(d2);
      d2.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { sc = +b.dataset.sc; d2.querySelectorAll('[data-sc]').forEach(x => x.style.background = +x.dataset.sc <= sc ? '#ff3d8b' : 'rgba(255,255,255,.12)'); beep(400 + sc * 60, .08) });
      d2.querySelector('#rwH').onclick = () => { hearts++; d2.querySelector('#rwHn').textContent = `連點愛心丟給對方：${hearts} 顆`; burst('💗', 2); beep(900 + Math.random() * 300, .04) };
      d2.querySelector('#rwS').onclick = async () => { if (!sc) return X.toast('先選一個分數'); const r = { sts, who, i: wi, score: sc, hearts, ts: Date.now() }; await saveMe({ showRates: [...(U.me.showRates || []), r].slice(-60) }); live({ msg: { t: `🏆 ${X.name(me)}給你的「${L[wi][0]}」打了 ${sc} 分，丟了 ${hearts} 顆愛心 💗`, ts: Date.now() } }); X.push(); d2.remove(); burst(sc >= 9 ? ['🏆', '💗', '✨'] : ['💗'], 14); X.toast(`已送出 ${sc} 分 💗`) } }
    requestAnimationFrame(fr);
    const end = () => { run2 = false; clearInterval(music); ov.remove(); SHOW = null }; SHOW = { end };
    ov.querySelector('[data-rw="again"]').onclick = () => { end(); showRunway(who, wi, true, st, 0) };
    ov.querySelector('[data-rw="x"]').onclick = end;
    ov.querySelector('[data-rw="save"]').onclick = async e => { const b = e.currentTarget; if (!shot) return; b.disabled = true; b.textContent = '儲存中…'; try { await X.saveVault(shot); b.textContent = '✅ 已存'; X.toast('已存進淫水成河 🔒') } catch { b.disabled = false; b.textContent = '🔒 存最後一幕'; X.toast('存檔失敗') } };
    if (!remote) X.track && X.track('情色小窩｜走秀');
  }
  /* 📦 私密內容包：姿勢、玩具清單不放在公開程式裡，匯入後加密存在自己的資料庫 */
  function needPack() { return `<p>這個遊戲的內容放在「私密內容包」裡（不會出現在公開的網站程式中）。</p><small>請先匯入 <b>情色小窩內容包.json</b>，匯入一次兩個人都能用，內容會加密保存。</small><div class="row"><button class="go" type="button" id="pkImp">📥 匯入內容包</button></div>` }
  function bindImp(after) { const b = q('#pkImp'); if (!b) return; b.onclick = async () => { const src = await pickFile('.json,application/json'); if (!src) return; try { const bin = atob(src.split(',')[1]), u8 = Uint8Array.from(bin, ch => ch.charCodeAt(0)), j = JSON.parse(new TextDecoder().decode(u8)); if (j.kind !== 'lr-pack' || !Array.isArray(j.poker)) throw 0; await F.setDoc(dref('dy_lrpack'), { x: j, ts: Date.now() }); PACK = j; X.toast(`📦 匯入完成：撲克牌 ${j.poker.length} 張、飛鏢 ${j.darts.length} 格`); after() } catch { X.toast('這不是情色小窩的內容包') } } }
  /* 🃏 情趣撲克牌 */
  const RED = s2 => s2 === '♥' || s2 === '♦';
  function pkArt() { const o = X.doc1('lrpkf', '__lr_pkf'), im = o && o.s ? img(o.s) : null; if (!im) return null; if (im._q) return im._q; const out = [], w2 = im.naturalWidth / 2, h2 = im.naturalHeight / 2; for (let i = 0; i < 4; i++) { const q2 = document.createElement('canvas'); q2.width = Math.round(w2); q2.height = Math.round(h2); q2.getContext('2d').drawImage(im, (i % 2) * w2, Math.floor(i / 2) * h2, w2, h2, 0, 0, w2, h2); out.push(q2.toDataURL('image/jpeg', .85)) } return im._q = out }
  const pkBack = () => { const o = X.doc1('lrpkb', '__lr_pkb'); return o && o.s ? `url(${o.s}) center/cover` : 'repeating-linear-gradient(45deg,#5a0b2b 0 10px,#6d1036 10px 20px)' };
  const pkFav = () => ({ ...(U.pt.pkFav || {}), ...(U.me.pkFav || {}) });
  function pkFace(c0, i) { const art = pkArt(), si = ['♥', '♦', '♣', '♠'].indexOf(c0.s), col = RED(c0.s) ? '#d81b60' : '#2a0c22', fav = pkFav()[i]; return `<div class="pkF" style="--c:${col}"><div class="pkC">${c0.r}<br>${c0.s}</div><div class="pkC pkC2">${c0.r}<br>${c0.s}</div><div class="pkArt" style="background:${art ? `url(${art[si]}) center/cover` : `radial-gradient(circle,${RED(c0.s) ? '#ffd1e3' : '#e6d4ff'},#fff)`}">${art ? '' : `<span>${c0.s}</span>`}</div><div class="pkN">${esc(c0.n)}${fav ? ' ❤️' : ''}</div><div class="pkS">${esc(c0.s + ' ' + c0.sn)}・難度 ${'★'.repeat(Math.ceil((['A','2','3','4','5','6','7','8','9','10','J','Q','K'].indexOf(c0.r) + 1) / 13 * 5))}</div><div class="pkD">${esc(c0.d)}</div></div>` }
  function gPoker(mode) {
    if (!PACK) { open('<h3>🃏 情趣撲克牌</h3>' + needPack(), () => bindImp(() => gPoker()), true); return }
    const P2 = PACK.poker, used = U.me.pkUsed || [], fav = pkFav(), onlyFav = mode === 'fav', pool = P2.map((c0, i) => i).filter(i => onlyFav ? fav[i] : !used.includes(i));
    open(`<h3>🃏 情趣撲克牌</h3><small>做愛前抽一張，照牌上的姿勢來。${onlyFav ? `只抽最愛（${pool.length} 張）` : `這副牌還剩 <b>${pool.length}</b>／52 張`}</small>
      <div class="pkDeck" id="pkD">${[0, 1, 2].map(n => `<i style="background:${pkBack()};transform:translate(${n * 3}px,${-n * 3}px) rotate(${(n - 1) * 3}deg)"></i>`).join('')}</div>
      <div class="row" style="justify-content:center"><button class="go" type="button" id="pk1">🃏 抽一張</button><button type="button" id="pk3">🎴 抽三張選一</button></div>
      <div class="row" style="justify-content:center"><button type="button" id="pkF" class="${onlyFav ? 'on' : ''}">❤️ 只抽最愛 ${Object.keys(fav).length}</button><button type="button" id="pkR">🔄 重新洗牌</button><button type="button" id="pkX">📖 圖鑑 ${Object.keys(pkDone()).length}/52</button></div><div class="row" style="justify-content:center"><button type="button" id="pkImp" style="font-size:12px;padding:6px 10px">📦 更新內容包（v${PACK.v || 1}）</button></div><div id="pkOut"></div>`, p => {
      const deck = q('#pkD');
      const shuffle = cb => { deck.classList.remove('sh'); void deck.offsetWidth; deck.classList.add('sh'); for (let n = 0; n < 6; n++) setTimeout(() => beep(300 + Math.random() * 200, .04, 'square', .02), n * 90); setTimeout(cb, 650) };
      const reveal = i => { const c0 = P2[i]; q('#pkOut').innerHTML = `<div class="lrFlip pkFlip"><div class="in"><div class="bk" style="background:${pkBack()}"></div><div class="fc" style="background:#fff;padding:0">${pkFace(c0, i)}</div></div></div>${rateRow(i)}<div class="row" style="justify-content:center"><button type="button" id="pkLike">${pkFav()[i] ? '💔 取消最愛' : '❤️ 加到最愛'}</button><button class="go" type="button" id="pkAg">🃏 再抽一張</button></div>`; beep(520, .1); setTimeout(() => { q('.pkFlip')?.classList.add('on'); beep(784, .15); burst(['💋', RED(c0.s) ? '❤️' : '🖤'], 8) }, 120); if (!onlyFav) saveMe({ pkUsed: [...(U.me.pkUsed || []).filter(x => x !== i), i].slice(-52) }); act({}, `🃏 抽到 ${c0.s}${c0.r}「${c0.n}」`); live({ pk: { i, ts: Date.now() } }); X.track && X.track('情色小窩｜撲克牌');
        q('#pkLike').onclick = () => { const f2 = { ...(U.me.pkFav || {}) }; if (pkFav()[i]) { delete f2[i]; const g2 = { ...(U.pt.pkFav || {}) }; if (g2[i]) X.toast('這張是對方加的最愛，對方取消才會拿掉') } else { f2[i] = 1; burst('❤️', 6) } saveMe({ pkFav: f2 }).then(() => { q('#pkLike').textContent = pkFav()[i] ? '💔 取消最愛' : '❤️ 加到最愛' }) }; q('#pkAg').onclick = () => gPoker(mode); const rb = () => { const box = q('.pkRate'); if (box) box.outerHTML = rateRow(i); bindRate(rb) }; bindRate(rb); setTimeout(() => q('#pkOut')?.scrollIntoView({ behavior: 'smooth' }), 300) };
      q('#pk1').onclick = () => { if (!pool.length) return X.toast(onlyFav ? '還沒有最愛的牌，抽到喜歡的按 ❤️' : '這副牌抽完了，按「重新洗牌」'); shuffle(() => reveal(pick(pool))) };
      q('#pk3').onclick = () => { if (pool.length < 3) return X.toast('剩下的牌不到 3 張，按「重新洗牌」'); const three = [...pool].sort(() => Math.random() - .5).slice(0, 3); shuffle(() => { q('#pkOut').innerHTML = `<small style="text-align:center">憑直覺選一張 👇</small><div class="pk3">${three.map(i => `<button type="button" data-pi="${i}" style="background:${pkBack()}"></button>`).join('')}</div>`; qa('[data-pi]').forEach(b => b.onclick = () => reveal(+b.dataset.pi)) }) };
      q('#pkF').onclick = () => gPoker(onlyFav ? '' : 'fav');
      q('#pkX').onclick = () => gDex(); bindImp(() => gPoker());
      q('#pkR').onclick = () => { saveMe({ pkUsed: [] }).then(() => { X.toast('🔄 52 張重新洗好了'); gPoker() }) };
    }, true);
  }

  /* 📖 姿勢圖鑑：做過打勾、評分，收集 52 張 */
  const pkDone = () => { const a = U.me.pkDone || {}, b = U.pt.pkDone || {}, o = {}; for (const k in { ...a, ...b }) o[k] = Math.max(a[k] || 0, b[k] || 0); return o };
  const pkRate = i => { const r = [(U.me.pkRate || {})[i], (U.pt.pkRate || {})[i]].filter(Boolean); return r.length ? r.reduce((x, y) => x + y, 0) / r.length : 0 };
  function rateRow(i, after) { const my = (U.me.pkRate || {})[i] || 0, dn = pkDone()[i]; return `<div class="pkRate" data-ri="${i}"><button type="button" data-done="${i}" class="${dn ? 'on' : ''}">${dn ? '✅ 做過了 ' + new Date(dn).toLocaleDateString() : '✔ 我們做過了'}</button><span>${[1, 2, 3, 4, 5].map(n => `<b data-rt="${n}" style="opacity:${n <= my ? 1 : .3}">❤️</b>`).join('')}</span></div>` }
  function bindRate(after) { qa('[data-done]').forEach(b => b.onclick = async () => { const i = b.dataset.done, d2 = { ...(U.me.pkDone || {}) }; if (pkDone()[i]) { delete d2[i]; if ((U.pt.pkDone || {})[i]) X.toast('這張是對方打勾的，對方取消才會拿掉') } else { d2[i] = Date.now(); burst(['✅', '💗'], 10); beep(880, .15) } await saveMe({ pkDone: d2 }); after() }); qa('[data-rt]').forEach(b => b.onclick = async () => { const i = b.closest('[data-ri]').dataset.ri, n = +b.dataset.rt, r = { ...(U.me.pkRate || {}), [i]: n }, d2 = { ...(U.me.pkDone || {}) }; if (!pkDone()[i]) d2[i] = Date.now(); beep(500 + n * 100, .08); await saveMe({ pkRate: r, pkDone: d2 }); after() }) }
  function gDex(sel) {
    if (!PACK) { open('<h3>📖 姿勢圖鑑</h3>' + needPack(), () => bindImp(() => gDex()), true); return }
    const P2 = PACK.poker, dn = pkDone(), n = Object.keys(dn).filter(k => P2[k]).length, top = P2.map((c0, i) => ({ c0, i, r: pkRate(i) })).filter(x => x.r).sort((a, b) => b.r - a.r).slice(0, 5);
    open(`<h3>📖 姿勢圖鑑</h3><div class="lrHeart" style="padding:0">收集<i><em style="width:${n / 52 * 100}%"></em></i><span>${n}／52</span></div>
      ${top.length ? `<h3 style="margin-top:12px">🏆 我們的最愛排行</h3>${top.map((x, k) => `<div class="lrMatch" data-dx="${x.i}" style="display:flex;gap:8px;cursor:pointer"><span style="flex:1">${k + 1}. ${x.c0.s}${x.c0.r} ${esc(x.c0.n)}</span><span>${'❤️'.repeat(Math.round(x.r))}</span></div>`).join('')}` : '<small style="margin-top:8px">做過的姿勢按 ❤️ 評分，就會出現排行榜</small>'}
      ${['♥', '♦', '♣', '♠'].map(su => `<h3 style="margin-top:14px">${su} ${esc((P2.find(c0 => c0.s === su) || {}).sn || '')}</h3><div class="pkDex">${P2.map((c0, i) => c0.s === su ? `<button type="button" data-dx="${i}" class="${dn[i] ? 'on' : ''} ${RED(su) ? 'red' : ''}"><b>${c0.r}</b>${dn[i] ? (pkRate(i) ? '❤️' + Math.round(pkRate(i)) : '✅') : '？'}</button>` : '').join('')}</div>`).join('')}<div id="dxV"></div>`, p => {
      const show1 = i => { const c0 = P2[i]; q('#dxV').innerHTML = `<div class="lrFlip pkFlip on" style="margin-top:14px"><div class="in"><div class="fc" style="background:#fff;padding:0">${pkFace(c0, i)}</div></div></div>${rateRow(i)}`; bindRate(() => gDex(i)); setTimeout(() => q('#dxV')?.scrollIntoView({ behavior: 'smooth' }), 100) };
      qa('[data-dx]').forEach(b => b.onclick = () => show1(+b.dataset.dx)); if (sel != null) show1(+sel);
    }, true);
  }
  /* 🍽️ 今晚菜單：3 個姿勢＋1 個玩具＋燈光＋音樂，對方可以否決一項 */
  const menuCur = () => { const a = U.me.menu, b = U.pt.menu, m = !b || (a && a.ts >= b.ts) ? a : b; return m || null };
  const menuResp = m => { const o = m.by === me ? U.pt : U.me, r = o.menuR; return r && r.mts === m.ts ? r : null };
  function mDraw(k, not = []) { if (k === 'pk') { const P2 = PACK.poker, used = new Set(not), fav = pkFav(), pool = P2.map((c0, i) => i).filter(i => !used.has(i)), fv = pool.filter(i => fav[i]); return { k, i: fv.length && Math.random() < .35 ? pick(fv) : pick(pool) } } if (k === 'dart') return { k, i: Math.random() < .08 ? -1 : Math.floor(Math.random() * PACK.darts.length) }; if (k === 'light') return { k, i: Math.floor(Math.random() * LIGHTS.length) }; return { k, i: Math.floor(Math.random() * MUSIC.length) } }
  function mItem(it, x) { if (it.k === 'pk') { const c0 = PACK.poker[it.i]; return `<div class="mnI"><span class="mnK" style="color:${RED(c0.s) ? '#ff6fae' : '#d9b3ff'}">${c0.s}${c0.r}</span><div><b>${esc(c0.n)}</b><small>${esc(c0.d)}</small></div>${x || ''}</div>` } if (it.k === 'dart') { const t = it.i < 0 ? PACK.bull : PACK.darts[it.i]; return `<div class="mnI"><span class="mnK">${t.e}</span><div><b>${esc(t.n)}</b><small>${esc(t.dare)}</small></div>${x || ''}</div>` } if (it.k === 'light') return `<div class="mnI"><span class="mnK">💡</span><div><b>燈光：${LIGHTS[it.i][0]}</b></div>${x || ''}</div>`; return `<div class="mnI"><span class="mnK">🎵</span><div><b>音樂：${MUSIC[it.i][0]}</b></div>${x || ''}</div>` }
  const mFinal = m => { const r = menuResp(m), it = m.items.slice(); if (r && r.vi != null && r.nv) it[r.vi] = r.nv; return it };
  function gMenu(draft) {
    if (!PACK) { open('<h3>🍽️ 今晚菜單</h3>' + needPack(), () => bindImp(() => gMenu()), true); return }
    const m = menuCur(), dd = dayDiff(D.meet && D.meet.date), meetSoon = dd === 0 || dd === 1;
    if (!draft && m && Date.now() - m.ts < 36 * 36e5) {
      if (m.by === pt) try { localStorage.setItem('lrMenuSeen_' + me, String(m.ts)) } catch { }
      const r = menuResp(m), it = mFinal(m), mine = m.by === me, st = r ? (r.vi != null ? `✋ ${mine ? X.name(pt) : '你'}換掉了一項` : `💗 ${mine ? X.name(pt) : '你'}接受了`) : (mine ? `等${esc(X.name(pt))}回覆…` : `${esc(X.name(pt))}排好了，等你回覆`);
      open(`<h3>🍽️ ${m.meet ? '見面夜菜單' : '今晚菜單'}</h3><small>${mine ? '你' : esc(X.name(pt))}排的・${new Date(m.ts).toLocaleString([], { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}・${st}</small><div class="mnCard">${it.map((x, k) => mItem(x, !mine && !r ? `<button type="button" data-veto="${k}" class="mnV">✋</button>` : (r && r.vi === k ? '<span class="mnNew">換過</span>' : ''))).join('')}</div>
        ${!mine && !r ? `<small style="text-align:center">不喜歡哪一項就按 ✋ 換掉（只能換一項）</small><div class="row" style="justify-content:center"><button class="go" type="button" id="mnOk">💗 就這樣，今晚見</button></div>` : ''}
        <div class="row" style="justify-content:center"><button type="button" id="mnAp">💡🎵 套用燈光和音樂</button><button type="button" id="mnNew">📝 重新排一份</button></div>`, p => {
        const reply = async (vi) => { const nv = vi != null ? mDraw(m.items[vi].k, m.items.filter(x => x.k === 'pk').map(x => x.i)) : null; await saveMe({ menuR: { mts: m.ts, vi: vi ?? null, nv, ts: Date.now() } }); live({ menu: { t: vi != null ? `✋ ${X.name(me)}把今晚菜單換掉了一項` : `💗 ${X.name(me)}接受了今晚的菜單`, ts: Date.now() } }); X.push(); burst(vi != null ? ['✋', '🔄'] : ['💗', '🔥', '💋'], 12); gMenu() };
        qa('[data-veto]').forEach(b => b.onclick = () => reply(+b.dataset.veto)); q('#mnOk')?.addEventListener('click', () => reply(null));
        q('#mnAp').onclick = () => { const l = it.find(x => x.k === 'light'), mu = it.find(x => x.k === 'music'); if (l) setS('light', l.i); if (mu) music(mu.i); X.toast('💡🎵 燈光和音樂都換好了') };
        q('#mnNew').onclick = () => gMenu(true);
      }, true); return
    }
    let items = typeof draft === 'object' ? draft : (() => { const a = []; for (let n = 0; n < 3; n++) a.push(mDraw('pk', a.map(x => x.i))); return [...a, mDraw('dart'), mDraw('light'), mDraw('music')] })();
    open(`<h3>🍽️ ${meetSoon ? '排一份見面夜菜單' : '排今晚的菜單'}</h3><small>不喜歡的按 🔄 換一個，排好傳給${esc(X.name(pt))}，對方可以否決一項</small><div class="mnCard">${items.map((x, k) => mItem(x, `<button type="button" data-re="${k}" class="mnV">🔄</button>`)).join('')}</div><div class="row" style="justify-content:center"><button type="button" id="mnAll">🎲 全部重抽</button><button class="go" type="button" id="mnSend">💌 傳給${esc(X.name(pt))}</button></div>`, p => {
      qa('[data-re]').forEach(b => b.onclick = () => { const k = +b.dataset.re; items[k] = mDraw(items[k].k, items.filter((x, j) => x.k === 'pk' && j !== k).map(x => x.i).concat(items[k].k === 'pk' ? [items[k].i] : [])); beep(600, .06); gMenu(items) });
      q('#mnAll').onclick = () => { beep(400, .1); gMenu(true) };
      q('#mnSend').onclick = async () => { const ts = Date.now(); await act({ menu: { ts, by: me, items, meet: meetSoon } }, `🍽️ 排了一份${meetSoon ? '見面夜' : '今晚'}菜單`); live({ menu: { t: `🍽️ ${X.name(me)}排好了${meetSoon ? '見面夜' : '今晚'}的菜單`, ts, open: 1 } }); X.push(); X.track && X.track('情色小窩｜今晚菜單'); burst(['🍽️', '💌', '💗'], 14); gMenu() };
    }, true);
  }
  function pkRemote(i) { if (!PACK || !PACK.poker[i]) return; const c0 = PACK.poker[i]; if (panel) { X.toast(`🃏 ${X.name(pt)}抽到 ${c0.s}${c0.r}「${c0.n}」`); return } open(`<h3>🃏 ${esc(X.name(pt))}抽到了這張</h3><div class="lrFlip pkFlip"><div class="in"><div class="bk" style="background:${pkBack()}"></div><div class="fc" style="background:#fff;padding:0">${pkFace(c0, i)}</div></div></div>`, () => setTimeout(() => { q('.pkFlip')?.classList.add('on'); beep(784, .15) }, 200)) }
  /* 🎯 情趣飛鏢：邱比特拉弓，隨機射中一格 */
  function gDarts() {
    if (!PACK) { open('<h3>🎯 情趣飛鏢</h3>' + needPack(), () => bindImp(() => gDarts()), true); return }
    const T2 = PACK.darts, N = T2.length, ts2 = X.sheet16('lrtoy', '__lr_toy');
    open(`<h3>🎯 邱比特之箭</h3><small>點畫面或按按鈕，請邱比特拉弓射箭，射中哪一格就玩哪一個。正中紅心：今晚全部聽你的。</small><div style="position:relative"><canvas id="dtC" style="width:100%;height:440px;touch-action:none;display:block"></canvas></div><div class="row" style="justify-content:center"><button class="go" type="button" id="dtGo">💘 請邱比特射箭</button></div><div id="dtR"></div>`, p => {
      const dc = p.querySelector('#dtC'), r0 = dc.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1), DW = r0.width, DH = 440; dc.width = DW * dp; dc.height = DH * dp; const g = dc.getContext('2d'); g.scale(dp, dp);
      const cx = DW / 2, cy = 150, R = Math.min(DW * .42, 140), bullR = R * .13; let rot = 0, run4 = true, stuck = [], fx = [], shot = null;
      const icons = T2.map((d2, i) => i < 12 && ts2 && ts2.s && ts2.s[i] ? ts2.s[i] : null), CX = cx, CY = DH - 70;
      const cupidIm = () => { for (const [k, id] of [['lrcupbow', '__lr_cupidbow'], ['lrcupg', '__lr_cupid_g']]) { const o = X.doc1(k, id); if (o && o.s) { const i2 = img(o.s); if (i2) return i2 } } return null };
      function drawArrow(x, y, sc, a) { const dO = X.doc1('lrdart', '__lr_dart'), dim = dO && dO.s ? img(dO.s) : null; g.save(); g.translate(x, y); g.rotate(a); if (dim) { const hh = 52 * sc, ww = hh * dim.naturalWidth / dim.naturalHeight; g.drawImage(dim, -ww / 2, -6 * sc, ww, hh) } else { g.scale(sc, sc); g.strokeStyle = '#d9a441'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 40); g.stroke(); g.fillStyle = '#ff3d8b'; g.beginPath(); g.moveTo(0, -6); g.bezierCurveTo(-7, -12, -9, -2, 0, 4); g.bezierCurveTo(9, -2, 7, -12, 0, -6); g.fill(); g.fillStyle = '#ffb3d1'; g.beginPath(); g.moveTo(0, 32); g.lineTo(-6, 42); g.lineTo(0, 38); g.lineTo(6, 42); g.closePath(); g.fill() } g.restore() }
      function drawD(t) {
        if (!run4) return; requestAnimationFrame(drawD); rot += .0035; g.clearRect(0, 0, DW, DH);
        // 靶
        g.save(); g.translate(cx, cy); g.rotate(rot); const bo = X.doc1('lrdboard', '__lr_dboard'), bim = bo && bo.s ? img(bo.s) : null;
        if (bim) g.drawImage(bim, -R * 1.12, -R * 1.12, R * 2.24, R * 2.24); else { g.fillStyle = '#1a0710'; g.beginPath(); g.arc(0, 0, R + 12, 0, 7); g.fill() }
        for (let i = 0; i < N; i++) { if (!bim) { g.fillStyle = i % 2 ? '#7a0f35' : '#2a0c22'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, i * 2 * Math.PI / N, (i + 1) * 2 * Math.PI / N); g.fill() } g.strokeStyle = bim ? 'rgba(255,220,150,.22)' : 'rgba(255,200,120,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i * 2 * Math.PI / N) * R, Math.sin(i * 2 * Math.PI / N) * R); g.stroke();
          g.save(); g.rotate((i + .5) * 2 * Math.PI / N); g.translate(R * .68, 0); g.rotate(-(i + .5) * 2 * Math.PI / N - rot); const ic = icons[i] ? img(icons[i]) : null, z = R * .26; if (ic) g.drawImage(ic, -z / 2, -z / 2, z, z); else { g.font = `${Math.round(z * .75)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(T2[i].e, 0, 0) } g.restore() }
        if (!bim) { const bg2 = g.createRadialGradient(0, 0, 0, 0, 0, bullR); bg2.addColorStop(0, '#ffe9a0'); bg2.addColorStop(1, '#e0103a'); g.fillStyle = bg2; g.beginPath(); g.arc(0, 0, bullR, 0, 7); g.fill() }
        // 射中的地方留下唇印和箭（跟著靶一起轉）
        for (const m of stuck) { const x = Math.cos(m.a) * m.r, y = Math.sin(m.a) * m.r; g.save(); g.translate(x, y); g.rotate(-rot + m.k); g.globalAlpha = .9; g.font = `${Math.round(R * .2)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('💋', 0, 0); g.restore(); g.save(); g.rotate(-rot); drawArrow(x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot), 1, m.d); g.restore() }
        g.restore();
        // 射中瞬間：粉紅愛心和亮片噴開
        fx = fx.filter(f2 => { const k = (performance.now() - f2.t) / 900; if (k > 1) return false; for (const q2 of f2.p) { g.globalAlpha = 1 - k; g.fillStyle = q2.c; const x = f2.x + q2.vx * k * 60, y = f2.y + q2.vy * k * 60 + k * k * 30; if (q2.h) { g.font = `${10 + q2.s}px serif`; g.textAlign = 'center'; g.fillText('💗', x, y) } else { g.beginPath(); g.arc(x, y, q2.s * .4, 0, 7); g.fill() } } g.globalAlpha = 1; return true });
        // 邱比特
        const now = performance.now(), sk = shot ? (now - shot.t) / 700 : 0, pull = shot && sk < 1 ? Math.sin(Math.min(1, sk) * Math.PI / 2) : 0, ci = cupidIm(), cz = 110, bob = Math.sin(t / 500) * 4;
        g.save(); g.translate(CX, CY + bob); const flap = Math.sin(t / 120) * .08; g.scale(1 + flap * .2, 1 - pull * .05);
        if (ci) g.drawImage(ci, -cz / 2, -cz * .75, cz, cz); else { g.font = `${cz * .6}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('👼', 0, -cz * .2) }
        g.strokeStyle = '#c98a2e'; g.lineWidth = 4; g.beginPath(); g.arc(0, -cz * .62, cz * .34, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
        const lx = Math.cos(Math.PI * 1.15) * cz * .34, ly = -cz * .62 + Math.sin(Math.PI * 1.15) * cz * .34, rx2 = -lx; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(lx, ly); g.lineTo(0, -cz * .5 + pull * 22); g.lineTo(rx2, ly); g.stroke();
        if (!shot || sk < 1) drawArrow(0, -cz * .95 + pull * 22, 1, 0);
        g.restore();
        if (shot && sk >= 1) { const k = Math.min(1, (now - shot.t - 700) / 420), x = CX + (shot.x - CX) * k, y = (CY - 100) + (shot.y - (CY - 100)) * k - Math.sin(k * Math.PI) * 40, a = Math.atan2(shot.x - CX, (CY - 100) - shot.y); drawArrow(x, y, 1.3 - k * .3, a); if (k >= 1 && !shot.done) { shot.done = 1; land(shot) } }
      }
      function land(sh) {
        const dx = sh.x - cx, dy = sh.y - cy, r = Math.hypot(dx, dy); let it = null, bull = false;
        if (r < bullR) { bull = true; it = PACK.bull } else if (r < R) { let a = Math.atan2(dy, dx) - rot; a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); it = T2[Math.floor(a / (2 * Math.PI / N))] }
        fx.push({ x: sh.x, y: sh.y, t: performance.now(), p: Array.from({ length: 22 }, () => { const a = Math.random() * 7, v = .4 + Math.random(); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - .5, s: 3 + Math.random() * 8, h: Math.random() < .35, c: pick(['#ff5fa2', '#ffd76a', '#fff', '#ff9ccc']) } }) });
        setTimeout(() => { shot = null }, 200);
        if (!it) { beep(200, .15, 'sawtooth', .04); X.toast('😝 邱比特射歪了，再一次！'); return }
        stuck.push({ r, a: Math.atan2(dy, dx) - rot, k: (Math.random() - .5) * .8, d: Math.atan2(sh.x - CX, (CY - 100) - sh.y) }); if (stuck.length > 4) stuck.shift();
        beep(1200, .05, 'square', .04); beep(bull ? 1568 : 880, .2); burst(bull ? ['💘', '🔥', '💋', '✨'] : ['💘', '💋', it.e], bull ? 20 : 10);
        const ix = T2.indexOf(it), ic = ix > -1 && icons[ix];
        q('#dtR').innerHTML = `<div class="lrCard" style="text-align:center;${bull ? 'background:linear-gradient(135deg,#7a4a00,#e0103a);border-color:#ffd76a' : ''}">${ic ? `<img src="${ic}" alt="" style="width:64px">` : `<div style="font-size:46px">${it.e}</div>`}<div style="font-size:20px;font-weight:800;margin:4px 0">${esc(it.n)}</div><div style="font-size:14px;opacity:.9">${esc(it.how)}</div><div style="margin-top:10px;font-weight:700">🔥 ${esc(it.dare)}</div></div>`;
        act({}, `💘 邱比特射中「${it.n}」`); live({ dart: { n: it.n, ts: Date.now() } }); X.track && X.track('情色小窩｜邱比特之箭'); setTimeout(() => q('#dtR')?.scrollIntoView({ behavior: 'smooth' }), 300);
      }
      const fire = () => { if (shot) return; const miss = Math.random() < .08, a = Math.random() * Math.PI * 2, rr = miss ? R * (1.05 + Math.random() * .2) : Math.random() < .07 ? Math.random() * bullR * .8 : bullR + Math.random() * (R - bullR) * .95; shot = { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, t: performance.now() }; q('#dtR').innerHTML = ''; beep(300, .5, 'triangle', .03); setTimeout(() => beep(900, .08, 'triangle', .05), 700) };
      dc.addEventListener('pointerdown', fire); q('#dtGo').onclick = fire;
      requestAnimationFrame(drawD); pcl.push(() => { run4 = false });
    }, true);
  }
  function showLight() { open(`<h3>💡 氣氛燈</h3><small>兩支手機會一起換</small><div class="row">${LIGHTS.map((l, i) => `<button type="button" data-l="${i}" class="${(D.light || 0) === i ? 'on' : ''}">${l[0]}</button>`).join('')}</div>`, () => qa('[data-l]').forEach(b => b.onclick = () => { setS('light', +b.dataset.l); beep(500 + 80 * +b.dataset.l, .1); showLight() })) }
  function showMusic() { open(`<h3>🎵 背景音樂</h3><div class="row">${MUSIC.map((m, i) => `<button type="button" data-m="${i}" class="${audio && audio.i === i ? 'on' : ''}">${m[0]}</button>`).join('')}<button type="button" data-m="-1">⏹ 關掉</button></div><small>音樂只在自己的手機播放</small>`, () => qa('[data-m]').forEach(b => b.onclick = () => { music(+b.dataset.m); showMusic() })) }
  function music(i) {
    try { if (audio) { audio.stop(); audio = null } if (i < 0) return; const A = new (window.AudioContext || window.webkitAudioContext)(), out = A.createGain(); out.gain.value = 0; out.connect(A.destination); out.gain.linearRampToValueAtTime(.12, A.currentTime + 2);
      const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(out); const lfo = A.createOscillator(), lg = A.createGain(); lfo.frequency.value = .08; lg.gain.value = 400; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
      const osc = MUSIC[i][1].map((f, k) => { const o = A.createOscillator(), g = A.createGain(); o.type = k % 2 ? 'triangle' : 'sine'; o.frequency.value = f / 2; o.detune.value = (k - 1.5) * 6; g.gain.value = .25; o.connect(g); g.connect(lp); o.start(); return o });
      let n = 0; const tick = setInterval(() => { n++; osc.forEach((o, k) => o.frequency.setTargetAtTime(MUSIC[i][1][(k + n) % 4] / (n % 2 ? 2 : 1.5), A.currentTime, 1.2)) }, 4000);
      audio = { i, stop: () => { clearInterval(tick); try { out.gain.linearRampToValueAtTime(0, A.currentTime + .4); setTimeout(() => A.close(), 500) } catch { } } } } catch { X.toast('這支手機沒辦法播放音樂') }
  }
  function showTheme() { const md = meetDay(); open(`<h3>🏩 換房間</h3><div class="row">${THEMES.map(t => { const lock = t.meet && !md; return `<button type="button" data-th="${t.k}" class="${theme().k === t.k ? 'on' : ''}" ${lock ? 'disabled' : ''}>${esc(t.n)}${lock ? '（見面當天開放）' : ''}</button>` }).join('')}</div>`, () => qa('[data-th]').forEach(b => b.onclick = () => { if (b.disabled) return; setS('theme', b.dataset.th, { set: { ...(U.me.set || {}), theme: { v: b.dataset.th, ts: Date.now() }, cur: { v: null, ts: Date.now() } } }); burst('✨', 10); closeP() })) }
  /* ---------- 💬 聊天：講的話冒在角色頭上（即時，存在 dy_lrl 的 say） ---------- */
  const sayDur = t => Math.min(20000, 8000 + t.length * 400); let UNR = 0;
  /* 手機在背景時不算時間：回到畫面才開始計時，免得沒看到就過去了 */
  const sayVis = () => { if (document.hidden) return; for (const u in SAY) if (SAY[u].wait) { SAY[u].at = Date.now(); SAY[u].wait = 0 } }; document.addEventListener('visibilitychange', sayVis); pcl0.push(() => document.removeEventListener('visibilitychange', sayVis));
  const unr = n => { UNR = n; const b = $('#bChat'); if (b) { b.classList.toggle('dot', n > 0); b.textContent = $('#lrChat').classList.contains('hide') ? (n ? `💬 聊天 (${n})` : '💬 聊天') : '💬 收起' } };
  function sayAdd(u, t) { SAY[u] = { t, at: Date.now(), wait: document.hidden ? 1 : 0 }; if (u !== me && $('#lrChat').classList.contains('hide')) unr(UNR + 1); HIST.push({ u, t, ts: Date.now() }); if (HIST.length > 80) HIST.shift(); miniFill(); if (panel && panel.querySelector('#lrHL')) histFill() }
  function sayIn(v, old) { const s2 = v && v.say; if (!s2 || !s2.t || (old && old.say && old.say.ts === s2.ts)) return; if (Date.now() - s2.ts > 120000) return; sayAdd(pt, String(s2.t).slice(0, 60)); if (seen0) { beep(880, .06); beep(1180, .08) } }
  function saySend() { const inp = $('#lrSay'), t = (inp.value || '').trim().slice(0, 60); if (!t) return; inp.value = ''; sayAdd(me, t); live({ say: { t, ts: Date.now() } }); X.touch && X.touch(); if (!ptOn()) X.toast(`${X.name(pt)}現在不在小窩，2 分鐘內進來還看得到`) }
  function sayDraw(w, h) { const now = Date.now(), sz = w * .3, B = [];
    for (const [u, k] of [[HU, 'h'], [WU, 'w']]) { const s2 = SAY[u]; if (!s2) continue; const age = s2.wait ? 0 : now - s2.at, dur = sayDur(s2.t), keep = u !== me; if (age > dur && !keep) { delete SAY[u]; continue }
      const fs2 = Math.max(13, Math.round(w * .036)), mw = Math.min(w * .46, sz * 1.5); c.font = `600 ${fs2}px sans-serif`;
      const lines = []; let cur = ''; for (const ch of s2.t) { if (c.measureText(cur + ch).width > mw - 18) { lines.push(cur); cur = ch } else cur += ch } if (cur) lines.push(cur); if (lines.length > 3) { lines.length = 3; lines[2] = lines[2].slice(0, -1) + '…' }
      const bw = Math.max(...lines.map(l => c.measureText(l).width)) + 20, lh = fs2 * 1.3, bh = lines.length * lh + 12, px = P[k].x * w;
      /* 老公的泡泡往左長、老婆的往右長，兩個人同時講話才不會疊在一起 */
      const bx = Math.max(6, Math.min(w - bw - 6, k === 'h' ? px + sz * .12 - bw : px - sz * .12)), by = P[k].y * h - sz * 1.02 - bh - 10 - (age < 180 ? (1 - age / 180) * 8 : 0);
      B.push({ u, k, s2, age, dur: keep ? 1e12 : dur, dim: keep && age > dur, fs2, lines, bw, lh, bh, px, bx, by }) }
    if (B.length === 2) { const [a, b] = B, o = a.s2.at < b.s2.at ? a : b, n = o === a ? b : a; if (a.bx < b.bx + b.bw && b.bx < a.bx + a.bw && a.by < b.by + b.bh && b.by < a.by + a.bh) o.by = Math.min(o.by, n.by - o.bh - 8) }
    SB = B.map(q => ({ x: q.bx, y: Math.max(4, q.by), w: q.bw, h: q.bh }));
    for (const q of B) { const { u, age, dur, fs2, lines, bw, lh, bh, px, bx } = q, by = Math.max(4, q.by), mine = u === me; c.save(); c.globalAlpha = q.dim ? .72 : Math.min(1, age / 180, (dur - age) / 500); c.font = `600 ${fs2}px sans-serif`;
      c.fillStyle = mine ? 'rgba(255,95,168,.95)' : 'rgba(255,255,255,.96)'; c.beginPath(); c.roundRect ? c.roundRect(bx, by, bw, bh, 14) : c.rect(bx, by, bw, bh); c.fill();
      const tx = Math.max(bx + 14, Math.min(bx + bw - 14, px)); c.beginPath(); c.moveTo(tx - 7, by + bh - 1); c.lineTo(tx + 7, by + bh - 1); c.lineTo(tx, by + bh + 9); c.closePath(); c.fill();
      c.fillStyle = mine ? '#fff' : '#3a1030'; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((l, i) => c.fillText(l, bx + bw / 2, by + 6 + lh * (i + .5))); c.restore() } }
  const nm2 = u => u === me ? '我' : X.name(u), hm = ts => { const d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') };
  function miniFill() { const L = $('#lrMini'); if (!L) return; const xs = HIST.slice(-12); L.innerHTML = xs.length ? xs.map((x, i) => `<div class="${x.u === me ? 'm' : ''}"${x.retry ? ` data-rt="${HIST.length - xs.length + i}" style="text-decoration:underline;cursor:pointer"` : ''}>${esc(x.t)}<small>${hm(x.ts)}</small></div>`).join('') : '<small style="opacity:.7">說句話吧，對方在房間就會即時看到 💗</small>'; L.scrollTop = L.scrollHeight; L.onclick = e => { const d = e.target.closest('[data-rt]'); if (!d) return; const h = HIST[+d.dataset.rt]; if (!h || !h.retry) return; const v = h.retry; h.retry = null; h.t = '🎬 重新下載影片中…'; miniFill(); vidGet(v, () => F.deleteDoc(dref('dy_lrph_' + pt)).catch(() => { })) } }
  /* 打字時鍵盤會蓋住畫面：整個小窩縮到鍵盤上方，人物和泡泡都看得到 */
  /* 打字時鍵盤會蓋住畫面：房間大小不變，整個往上推，讓房間下緣（人物＋對話框）剛好在鍵盤上方 */
  let H0 = innerHeight; const vvFit = () => { const vv = window.visualViewport; if (!vv) return; const kb = Math.max(H0, innerHeight) - vv.height > 120 && document.activeElement && document.activeElement.id === 'lrSay';
    if (!kb) { H0 = Math.max(innerHeight, vv.height); V.style.height = V.style.bottom = V.style.transform = ''; return }
    const W2 = $('#lrW'), wb = W2.offsetTop + W2.offsetHeight, sh = Math.max(0, wb - (vv.offsetTop + vv.height)); V.style.height = H0 + 'px'; V.style.bottom = 'auto'; V.style.transform = sh ? `translateY(${-sh}px)` : '' };
  $('#lrSay').addEventListener('focus', () => setTimeout(vvFit, 60)); $('#lrSay').addEventListener('blur', () => setTimeout(vvFit, 60));
  if (window.visualViewport) { visualViewport.addEventListener('resize', vvFit); visualViewport.addEventListener('scroll', vvFit); pcl0.push(() => { visualViewport.removeEventListener('resize', vvFit); visualViewport.removeEventListener('scroll', vvFit) }) }
  function histFill() { const L = panel && panel.querySelector('#lrHL'); if (!L) return; L.innerHTML = HIST.length ? HIST.map(x => `<div class="${x.u === me ? 'm' : ''}"><small>${esc(nm2(x.u))}・${hm(x.ts)}</small>${esc(x.t)}</div>`).join('') : '<small>這次進來還沒有聊天。對話只留在這次，離開小窩就會清掉 🤫</small>'; L.scrollTop = L.scrollHeight }
  function showChat() { const box = $('#lrChat'), on = box.classList.toggle('hide') === false; $('#lrMini').classList.toggle('hide', !on); if (on) miniFill(); unr(on ? 0 : UNR); if (on) setTimeout(() => $('#lrSay').focus(), 50) }
  /* ---------- 📷 傳照片：先編輯（塗鴉、寫字），送出後兩邊都全螢幕 5 秒，再化成煙火消失；看完雲端就刪 ---------- */
  let picSeen = 0;
  const shrink = async (blob) => { const url = URL.createObjectURL(blob); try { const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url }); let k = Math.min(1, 1080 / Math.max(im.naturalWidth, im.naturalHeight)), out = '';
      for (let i = 0; i < 6; i++) { const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); out = cv.toDataURL('image/jpeg', .82 - i * .07); if (out.length < 420000) break; k *= .85 } return out } finally { URL.revokeObjectURL(url) } };
  $('#lrPic').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,video/*'; i.onchange = async () => { const f = i.files[0]; if (!f) return; X.touch && X.touch();
      if (/^video\//.test(f.type) || /\.(mp4|mov|m4v|webm)$/i.test(f.name)) return vidSend(f);
      const send = async blob => { try { const img = await shrink(blob), ts = Date.now(); await F.setDoc(dref('dy_lrph_' + me), { x: { img, ts }, ts }); HIST.push({ u: me, t: '📷 傳了一張照片', ts }); miniFill(); picShow(img, me); if (!ptOn()) X.toast(`${X.name(pt)}現在不在小窩，2 分鐘內進來還看得到`) } catch (e) { console.warn(e); X.toast('照片傳送失敗，請確認網路') } };
      if (X.edit) X.edit(URL.createObjectURL(f), send); else send(f) }; i.click() };
  /* 🎬 傳影片：影片太大放不進資料庫，所以加密後放媒體空間（Cloudflare，6 天後自動刪），資料庫只放網址和金鑰 */
  async function vidSend(f) { if (!(X.media && X.media.on())) return X.toast('傳影片要先在「我的 → 媒體空間」開啟');
    let b = f; try { if (b.size > 24e6) { if (!X.vcomp) return X.toast(`影片太大（${(b.size / 1e6).toFixed(0)}MB），請剪短到 25MB 以內`); X.toast('影片比較大，壓縮中，請停在這個畫面…'); b = await X.vcomp(f, p => sayStat(`壓縮中 ${Math.round(p * 100)}%`)); if (b.size > 24e6) return X.toast('影片還是太大，請剪短一點') }
      sayStat('🎬 影片上傳中…'); const a = await X.media.put(b), ts = Date.now(), mime = (b.type || 'video/mp4').split(';')[0];
      await F.setDoc(dref('dy_lrph_' + me), { x: { vu: a.url, vk: a.k, mime, ts }, ts }); sayStat(''); HIST.push({ u: me, t: '🎬 傳了一段影片', ts }); miniFill(); picShow(URL.createObjectURL(b), me, true); if (!ptOn()) X.toast(`${X.name(pt)}現在不在小窩，2 分鐘內進來還看得到`) }
    catch (e) { console.warn(e); sayStat(''); X.toast('影片傳送失敗：' + (e && e.message || '請確認網路')) } }
  /* 剛上傳的影片，雲端要 1 分鐘左右才會傳到各地機房（南竿、台中可能連到不同機房），所以下載失敗會多等幾次 */
  async function vidGet(v, rm) { sayStat('🎬 對方傳了影片，下載中…'); for (const w of [0, 15000, 25000, 30000]) { if (w) { sayStat('🎬 影片還在雲端路上，再等一下…'); await new Promise(r => setTimeout(r, w)) } if (!document.body.contains(V)) return;
      try { const b = await X.media.get(v.vu, v.vk, v.mime || 'video/mp4'); sayStat(''); picShow(URL.createObjectURL(b), pt, true); rm(); return } catch (e) { console.warn('vid get', e) } }
    sayStat(''); HIST.push({ u: pt, t: '🎬 影片沒下載成功，點這裡再試一次', ts: Date.now(), retry: v }); miniFill(); X.toast('影片下載失敗，點小對話框那一行可以再試一次') }
  function sayStat(t) { const i = $('#lrSay'); if (i) i.placeholder = t || '說句話，會冒在你的角色頭上…' }
  function picShow(src, from, vid) { const ov = document.createElement('div'); ov.className = 'lrPicOv'; const wt = (from === me ? '你傳出的' : esc(X.name(from)) + ' 傳來的') + (vid ? '影片' : '照片');
    ov.innerHTML = (vid ? `<video playsinline muted autoplay></video><button type="button" class="lrPicS">🔇 點一下開聲音</button>` : `<img alt="">`) + `<canvas></canvas><div class="lrPicT">${wt}・<span>${vid ? '▶' : 5}</span></div>`; V.appendChild(ov);
    const im = ov.querySelector(vid ? 'video' : 'img'), cv = ov.querySelector('canvas'), sp = ov.querySelector('span'); let tk = 0, ended = false;
    const kill = () => { clearInterval(tk); ov.remove(); if (vid) URL.revokeObjectURL(src) }; pcl0.push(kill);
    const fin = async () => { if (ended) return; ended = true; clearInterval(tk); try { im.pause && im.pause(); await boom(ov, im, cv) } catch (e) { console.warn(e) } ov.remove(); if (vid) URL.revokeObjectURL(src) };
    if (!vid) { im.src = src; let n = 5; tk = setInterval(() => { n--; if (sp) sp.textContent = Math.max(0, n) }, 1000); setTimeout(fin, 5000); return }
    /* 影片：播完才化成煙火（最長 60 秒）；沒有手勢只能靜音自動播放，點一下開聲音 */
    im.src = src; im.play().catch(() => { }); const sb = ov.querySelector('.lrPicS'); ov.onclick = () => { im.muted = !im.muted; if (sb) sb.textContent = im.muted ? '🔇 點一下開聲音' : '🔊 聲音開著'; im.play().catch(() => { }) };
    tk = setInterval(() => { if (sp && im.duration) sp.textContent = Math.max(0, Math.ceil(im.duration - im.currentTime)) }, 300);
    im.onended = fin; im.onerror = () => { X.toast('這段影片播不出來'); fin() }; setTimeout(fin, 60000) }
  /* 照片碎成彩色光點往外炸開，像煙火一樣慢慢消失 */
  function boom(ov, im, cv) { return new Promise(done => { const W = ov.clientWidth, H = ov.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr);
      const r = im.getBoundingClientRect(), o = ov.getBoundingClientRect(), bx = r.left - o.left, by = r.top - o.top, iw = im.naturalWidth || im.videoWidth || 1, ih = im.naturalHeight || im.videoHeight || 1, sc = Math.min(r.width / iw, r.height / ih), dw = iw * sc, dh = ih * sc, x0 = bx + (r.width - dw) / 2, y0 = by + (r.height - dh) / 2;
      const tmp = document.createElement('canvas'), G = 34, gw = Math.max(1, Math.round(G * dw / Math.max(dw, dh))), gh = Math.max(1, Math.round(G * dh / Math.max(dw, dh))); tmp.width = gw; tmp.height = gh; const tc = tmp.getContext('2d'); tc.drawImage(im, 0, 0, gw, gh); const px = tc.getImageData(0, 0, gw, gh).data;
      const P = [], cx = x0 + dw / 2, cy = y0 + dh / 2, cw = dw / gw, ch = dh / gh; for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const k = (y * gw + x) * 4, X0 = x0 + (x + .5) * cw, Y0 = y0 + (y + .5) * ch, a = Math.atan2(Y0 - cy, X0 - cx) + (Math.random() - .5) * .8, sp = 2 + Math.random() * 7; P.push({ x: X0, y: Y0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, s: Math.max(cw, ch) * (.7 + Math.random() * .6), col: `rgb(${px[k]},${px[k + 1]},${px[k + 2]})`, d: Math.random() * 300 }) }
      const S2 = []; for (let i = 0; i < 5; i++) { const sx = W * (.15 + Math.random() * .7), sy = H * (.12 + Math.random() * .45), hue = [330, 300, 45, 190, 0][i]; for (let j = 0; j < 46; j++) { const a = j / 46 * 6.283, v = 2 + Math.random() * 3.5; S2.push({ x: sx, y: sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, col: `hsl(${hue},100%,${60 + Math.random() * 25}%)`, d: 350 + i * 260, s: 2.4 }) } }
      im.style.opacity = '0'; ov.classList.add('boom'); const t0 = performance.now(), D = 2600;
      const step = t => { const e = t - t0; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
        for (const p of P) { if (e < p.d) { c.globalAlpha = 1; c.fillStyle = p.col; c.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); continue } const k = (e - p.d) / 16; const lx = p.x + p.vx * k, ly = p.y + p.vy * k + .06 * k * k, al = Math.max(0, 1 - (e - p.d) / (D - 300)); if (al <= 0) continue; c.globalAlpha = al; c.fillStyle = p.col; const z = p.s * (1 - (e - p.d) / D) + 1; c.beginPath(); c.arc(lx, ly, z / 2, 0, 6.283); c.fill() }
        for (const p of S2) { if (e < p.d) continue; const k = (e - p.d) / 16, al = Math.max(0, 1 - (e - p.d) / 1400); if (al <= 0) continue; c.globalAlpha = al; c.fillStyle = p.col; c.beginPath(); c.arc(p.x + p.vx * k, p.y + p.vy * k + .03 * k * k, p.s, 0, 6.283); c.fill() }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; if (e < D + 600) requestAnimationFrame(step); else done() }; requestAnimationFrame(step) }) }
  $('#lrSayGo').onclick = saySend; $('#lrSay').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); saySend() } };
  $('#lrSayH').onclick = () => { unr(0); open('<h3>🕘 這次的悄悄話</h3><div class="lrHist" id="lrHL"></div>'); histFill() };
  V.querySelectorAll('[data-a]').forEach(b => b.onclick = () => ({ chat: showChat, dice: () => showDice(), show: () => showPick(), pk: () => gPoker(), menu: () => gMenu(), dex: () => gDex(), wish: () => showWish(), wear: () => showWear(), light: showLight, music: showMusic })[b.dataset.a]());
  $('#lrTheme').onclick = showTheme; $('#lrMeet').onclick = showMeet; $('#lrOn').onclick = () => X.toast(ptOn() ? `${X.name(pt)}現在也在情色小窩裡 🟢，可以一起擲骰子` : `${X.name(pt)}現在不在，先去勾默契清單、幫他挑衣服吧`);
  /* ---------- 離開、自動上鎖 ---------- */
  function close() { if (SHOW) SHOW.end(); const sw = document.createElement('div'); sw.className = 'lrSwirl'; document.body.appendChild(sw); setTimeout(() => { run = false; closeP(); music(-1); subs.forEach(u => { try { u() } catch { } }); pcl0.forEach(f => f()); clearInterval(hb); live({ hold: 0, at: 0 }); ro.disconnect(); V.remove(); css.remove(); if (!document.getElementById('lrCos')) document.body.classList.remove('lrOn'); sw.classList.add('out'); setTimeout(() => sw.remove(), 800); X.onClose && X.onClose() }, 700) }
  $('#lrX').onclick = close;
  const lk = setInterval(() => { if (!document.getElementById('lrV')) return clearInterval(lk); if (!X.unlocked()) { clearInterval(lk); X.toast('🔒 5 分鐘沒動作，情色小窩已上鎖'); close() } }, 15000);
  V.addEventListener('pointerdown', () => X.touch && X.touch(), true);
  X.seen && SPOTS.forEach(s => X.seen('情色小窩｜' + s.n));
  ui();
  return { close };
}
