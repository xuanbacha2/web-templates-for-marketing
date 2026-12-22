import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const brandData = JSON.parse(fs.readFileSync(path.join(__dirname, 'brand_map_vi_en.json'), 'utf-8'))
const buildReport = JSON.parse(fs.readFileSync(path.join(__dirname, 'build_report.json'), 'utf-8'))

const okById = new Map(buildReport.results.filter(r => r.ok).map(r => [r.id, r]))
const liveItems = brandData.templates
  .filter(t => okById.has(t.id))
  .map(t => {
    const r = okById.get(t.id)
    return {
      ...t,
      thumb: r.thumb || null,
      kb: r.kb,
      files: r.files,
      url: `/demos/${t.id}/`,
    }
  })

const catCounts = {}
for (const it of liveItems) catCounts[it.cat] = (catCounts[it.cat] || 0) + 1
const categories = brandData.categories.filter(c => (catCounts[c.id] || 0) > 0).map(c => ({
  ...c,
  count: catCounts[c.id] || 0,
}))

const DATA_JSON = JSON.stringify({ categories, items: liveItems })

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>BachDigital — Kho Demo Website Tương Tác (${liveItems.length} Mẫu)</title>
<meta name="description" content="Thư viện ${liveItems.length} mẫu website và web app chạy thực tế theo ngành — khách sạn, bất động sản, F&B, thương mại điện tử, sự kiện, SaaS. Thiết kế & triển khai bởi BachDigital.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23ff2d8b'/><text x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='900' font-size='16'>B</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root{--bg:#0a0710;--bg2:#130e1b;--card:#18121f;--line:#2b2236;--ink:#f6f2fa;--mute:#a99fb6;--dim:#6d6480;--acc:#ff2d8b;--vio:#8b5cff;--cy:#22d3ee;--ok:#34d399;--gold:#ffc83d;--ease:cubic-bezier(.2,.75,.2,1)}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font-family:"Be Vietnam Pro",system-ui,sans-serif;font-size:15px;line-height:1.5;overflow-x:hidden;padding-bottom:96px}
html[lang=vi] .en,html[lang=en] .vi{display:none!important}
.wrap{max-width:1280px;margin:0 auto;padding:0 20px}
.grad{background:linear-gradient(90deg,var(--acc),var(--vio) 55%,var(--cy));-webkit-background-clip:text;background-clip:text;color:transparent}

/* Header */
header.top{position:sticky;top:0;z-index:40;background:rgba(10,7,16,.82);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;height:58px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font-weight:900;font-size:15px}
.brand i{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,var(--acc),var(--vio));display:grid;place-items:center;font-style:normal;font-size:14px;color:#fff}
.top-r{display:flex;align-items:center;gap:8px}
.link-home{font-size:13px;font-weight:700;color:var(--mute);text-decoration:none;padding:6px 12px;border-radius:999px;border:1px solid var(--line);transition:border-color .2s,color .2s}
.link-home:hover{border-color:var(--cy);color:var(--ink)}
.lang{display:flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}
.lang button{background:none;border:0;color:var(--mute);font:700 12px "Be Vietnam Pro",sans-serif;padding:6px 11px;cursor:pointer}
.lang button[aria-pressed=true]{background:var(--acc);color:#fff}

/* Hero */
.hero{position:relative;padding:44px 0 32px;overflow:hidden}
.hero::before{content:"";position:absolute;width:540px;height:540px;border-radius:50%;background:radial-gradient(circle,rgba(255,45,139,.22),transparent 70%);top:-220px;right:-140px;pointer-events:none}
.hero::after{content:"";position:absolute;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.16),transparent 70%);bottom:-200px;left:-140px;pointer-events:none}
.kicker{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background:rgba(34,211,238,.1);border:1px solid rgba(34,211,238,.35);color:var(--cy);font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.kicker b{width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 10px var(--ok)}
.hero h1{font-size:clamp(28px,5.2vw,50px);line-height:1.1;font-weight:900;letter-spacing:-.03em;margin-top:14px;max-width:860px}
.hero p.lead{color:var(--mute);font-size:16px;margin-top:12px;max-width:720px}
.hero-stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 16px;display:flex;align-items:baseline;gap:8px}
.stat b{font-size:20px;font-weight:900}
.stat span{font-size:12.5px;color:var(--mute)}

/* Controls */
.ctrl{position:sticky;top:58px;z-index:30;background:rgba(10,7,16,.9);backdrop-filter:blur(14px);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0}
.ctrl-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.mode-tabs{display:inline-flex;gap:4px;background:var(--bg2);border:1px solid var(--line);border-radius:999px;padding:4px}
.mode-tabs button{background:none;border:0;color:var(--mute);font:800 13px "Be Vietnam Pro",sans-serif;padding:7px 15px;border-radius:999px;cursor:pointer;transition:all .2s}
.mode-tabs button[aria-pressed=true]{background:linear-gradient(90deg,var(--acc),var(--vio));color:#fff;box-shadow:0 4px 16px rgba(255,45,139,.3)}
.search-box{display:flex;align-items:center;gap:8px;flex:1;max-width:360px;min-width:210px;background:var(--bg2);border:1px solid var(--line);border-radius:999px;padding:0 14px;height:38px}
.search-box input{background:none;border:0;color:var(--ink);font:500 13.5px "Be Vietnam Pro",sans-serif;width:100%;outline:none}
.search-box input::placeholder{color:var(--dim)}
.cats{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.cats button{background:var(--bg2);border:1px solid var(--line);color:var(--mute);font:700 12px "Be Vietnam Pro",sans-serif;padding:6px 12px;border-radius:999px;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:5px}
.cats button small{opacity:.65;font-weight:600}
.cats button:hover{border-color:var(--cy);color:var(--ink)}
.cats button[aria-pressed=true]{background:rgba(34,211,238,.15);border-color:var(--cy);color:#fff}

/* Grid */
.meta-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:22px 0 14px;font-size:13px;color:var(--mute)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.card{background:linear-gradient(180deg,var(--card),var(--bg2));border:1px solid var(--line);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s var(--ease),border-color .25s,box-shadow .25s;position:relative}
.card:hover{transform:translateY(-4px);border-color:rgba(34,211,238,.55);box-shadow:0 18px 40px rgba(0,0,0,.45)}
.card.picked{border-color:rgba(255,200,61,.65);box-shadow:0 0 0 1px rgba(255,200,61,.25)}
.thumb{position:relative;aspect-ratio:16/10;background:#120d1d;overflow:hidden;border-bottom:1px solid var(--line)}
.thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .45s var(--ease)}
.card:hover .thumb img{transform:scale(1.04)}
.thumb-fb{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;background:radial-gradient(circle at 20% 20%,rgba(139,92,255,.32),transparent 60%),radial-gradient(circle at 80% 80%,rgba(34,211,238,.25),transparent 60%),#140f21}
.thumb-fb b{font-size:20px;font-weight:900;letter-spacing:-.02em}
.thumb-fb span{font-size:12px;color:var(--mute);margin-top:4px;font-family:ui-monospace,Consolas,monospace}
.badge-cat{position:absolute;left:10px;top:10px;background:rgba(10,7,16,.78);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);color:var(--ink);font-size:10.5px;font-weight:800;padding:4px 9px;border-radius:999px}
.pick-btn{position:absolute;right:10px;top:10px;background:rgba(10,7,16,.82);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);color:var(--mute);font:800 11.5px "Be Vietnam Pro",sans-serif;padding:5px 10px;border-radius:999px;cursor:pointer;transition:all .2s}
.pick-btn:hover{border-color:var(--gold);color:var(--gold)}
.card.picked .pick-btn{background:var(--gold);border-color:var(--gold);color:#1a1205}
.body{padding:15px;display:flex;flex-direction:column;gap:8px;flex:1}
.title-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.body h3{font-size:16.5px;font-weight:800;line-height:1.25}
.sub-en{font-size:11.5px;color:var(--dim);font-weight:600}
.desc{font-size:13px;color:var(--mute);line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;flex:1}
.foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;padding-top:10px;border-top:1px dashed var(--line)}
.slug{font-size:11px;font-family:ui-monospace,Consolas,monospace;color:var(--dim)}
.open-btn{display:inline-flex;align-items:center;gap:6px;background:var(--acc);color:#fff;text-decoration:none;font-size:12.5px;font-weight:800;padding:7px 13px;border-radius:999px;transition:transform .2s,box-shadow .2s}
.open-btn:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(255,45,139,.4)}

/* Expand CTA under Top Picks */
.full-banner{margin-top:26px;background:linear-gradient(135deg,rgba(139,92,255,.16),rgba(34,211,238,.12));border:1px solid rgba(34,211,238,.35);border-radius:22px;padding:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}
.full-banner h2{font-size:20px;font-weight:900}
.full-banner p{font-size:14px;color:var(--mute);margin-top:4px}
.btn-big{background:linear-gradient(90deg,var(--acc),var(--vio));color:#fff;border:0;border-radius:999px;padding:12px 22px;font:800 14px "Be Vietnam Pro",sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:8px;box-shadow:0 10px 30px rgba(255,45,139,.3)}

/* Picker Dock */
.picker-dock{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;background:rgba(19,14,27,.94);backdrop-filter:blur(16px);border:1px solid rgba(255,200,61,.45);box-shadow:0 14px 40px rgba(0,0,0,.6);max-width:calc(100vw - 24px)}
.picker-dock b{color:var(--gold);font-size:13px;white-space:nowrap}
.picker-dock button{background:var(--gold);color:#1a1205;border:0;border-radius:999px;padding:6px 13px;font:800 12px "Be Vietnam Pro",sans-serif;cursor:pointer;white-space:nowrap}
.picker-dock button.sec{background:var(--card);color:var(--mute);border:1px solid var(--line)}

/* Commercial Footer */
.cta-end{margin-top:44px;padding:32px 22px;border-radius:24px;background:var(--card);border:1px solid var(--line);text-align:center}
.cta-end h2{font-size:clamp(22px,4vw,32px);font-weight:900}
.cta-end p{color:var(--mute);margin:8px auto 18px;max-width:560px;font-size:14.5px}
.cta-note{margin-top:16px;font-size:12px;color:var(--dim)}
@media(max-width:600px){.link-home{display:none}.hero{padding:28px 0 20px}.grid{grid-template-columns:1fr}.picker-dock{gap:6px;padding:7px 10px;width:calc(100vw - 20px);justify-content:center;flex-wrap:wrap;border-radius:18px}.picker-dock b{font-size:12px}.picker-dock button{padding:5px 10px;font-size:11.5px}}
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="https://bachdigital.id.vn"><i>B</i><span>BachDigital · Web Showcase</span></a>
  <div class="top-r">
    <a class="link-home" href="https://bachdigital.id.vn"><span class="en">← Main Portfolio</span><span class="vi">← Về Portfolio chính</span></a>
    <div class="lang" role="group" aria-label="Language"><button type="button" data-lang="vi" aria-pressed="true">VI</button><button type="button" data-lang="en" aria-pressed="false">EN</button></div>
  </div>
</div></header>

<section class="hero"><div class="wrap">
  <span class="kicker"><b></b><span class="en">Live Interactive Demos · ${liveItems.length} Real Websites</span><span class="vi">Demo Web Chạy Thật 100% · ${liveItems.length} Mẫu Đa Ngành</span></span>
  <h1><span class="en">Website &amp; Web App Showcase <span class="grad">built to convert</span></span><span class="vi">Kho Giao Diện Website <span class="grad">chạy thật từng chi tiết</span></span></h1>
  <p class="lead"><span class="en">Browse curated flagship picks or explore all ${liveItems.length} interactive website concepts by industry — ready to tailor into your brand's production website.</span><span class="vi">Xem nhanh bộ mẫu nổi bật hoặc khám phá trọn bộ ${liveItems.length} mẫu website &amp; web app chia theo 9 ngành kinh doanh — bấm mở xem trực tiếp và đặt thiết kế riêng theo thương hiệu của bạn.</span></p>
  <div class="hero-stats">
    <div class="stat"><b class="grad">${liveItems.length}</b><span><span class="en">live demos</span><span class="vi">mẫu chạy thật</span></span></div>
    <div class="stat"><b class="grad">${categories.length}</b><span><span class="en">industries</span><span class="vi">nhóm ngành</span></span></div>
    <div class="stat"><b style="color:var(--ok)">VI · EN</b><span><span class="en">bilingual naming</span><span class="vi">thương hiệu Việt &amp; gốc EN</span></span></div>
  </div>
</div></section>

<div class="ctrl"><div class="wrap">
  <div class="ctrl-top">
    <div class="mode-tabs" role="group" aria-label="View mode">
      <button type="button" id="m-top" aria-pressed="true">⭐ <span class="en">Top Picks</span><span class="vi">Top Mẫu Nổi Bật</span> (<span id="cnt-top">0</span>)</button>
      <button type="button" id="m-all" aria-pressed="false">🌐 <span class="en">Full Library</span><span class="vi">Xem Full Thư Viện</span> (${liveItems.length})</button>
    </div>
    <div class="search-box">
      <span>🔍</span>
      <input id="q" type="search" placeholder="Tìm tên ngành, nhà hàng, khách sạn, BĐS..." aria-label="Search demos">
    </div>
  </div>
  <div class="cats" id="cats"></div>
</div></div>

<main class="wrap">
  <div class="meta-bar">
    <span id="showing"></span>
    <span><span class="en">Tip: Click ★ on any card to star your Top Picks</span><span class="vi">Mẹo cho anh Bách: Bấm nút ★ trên từng mẫu để chọn/bỏ chọn Top Showcase</span></span>
  </div>
  <div class="grid" id="grid"></div>

  <div class="full-banner" id="full-banner">
    <div>
      <h2><span class="en">Want to see all ${liveItems.length} templates across ${categories.length} industries?</span><span class="vi">Muốn xem đủ trọn bộ ${liveItems.length} mẫu web theo ${categories.length} ngành?</span></h2>
      <p><span class="en">Switch to Full Library to filter every hospitality, real estate, F&amp;B, e-commerce, event &amp; SaaS demo live.</span><span class="vi">Chuyển sang Full Thư Viện để lọc và mở chạy thử toàn bộ mẫu Khách sạn, BĐS, F&amp;B, Bán lẻ, Sự kiện, Agency &amp; SaaS.</span></p>
    </div>
    <button type="button" class="btn-big" id="go-full"><span class="en">Explore all ${liveItems.length} demos →</span><span class="vi">Xem full ${liveItems.length} mẫu theo ngành →</span></button>
  </div>

  <section class="cta-end">
    <h2><span class="en">Like a style? Let's build it for your brand.</span><span class="vi">Ưng phong cách nào? Đặt dựng website riêng cho doanh nghiệp bạn.</span></h2>
    <p><span class="en">Every concept above can be customized 100% with your brand identity, Vietnamese/bilingual copy, SEO, CMS &amp; fast global hosting.</span><span class="vi">Mọi mẫu trên đều có thể tùy biến 100% theo nhận diện thương hiệu, nội dung tiếng Việt/song ngữ, chuẩn SEO, quản trị dễ dàng và tốc độ tải cực nhanh.</span></p>
    <a class="btn-big" href="https://bachdigital.id.vn/#contact" target="_blank" rel="noopener"><span class="en">Contact BachDigital ↗</span><span class="vi">Nhận tư vấn &amp; báo giá Website ↗</span></a>
    <div class="cta-note"><span class="en">Interactive UI/UX Concepts &amp; Demos · Fictional brand names used for showcase purposes.</span><span class="vi">Interactive UI/UX Concept / Demo · Tên thương hiệu hiển thị là tên giả lập phục vụ trình diễn giao diện mẫu.</span></div>
  </section>
</main>

<div class="picker-dock" id="dock">
  <b>★ <span id="dock-cnt">0</span> <span class="en">Top Picks</span><span class="vi">mẫu đã chọn</span></b>
  <button type="button" id="copy-picks"><span class="en">Copy list</span><span class="vi">Copy danh sách chọn</span></button>
  <button type="button" class="sec" id="reset-picks"><span class="en">Reset</span><span class="vi">Mặc định</span></button>
</div>

<script>
const DATA = ${DATA_JSON};
const STORE_KEY = 'bd_showcase_picks_v1';
const defaultPicks = DATA.items.filter(i => i.top_suggested).map(i => i.id);

function loadPicks() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch {}
  return new Set(defaultPicks);
}
let picks = loadPicks();
function savePicks() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(picks))); } catch {}
}

let mode = 'top'; // 'top' | 'all'
let activeCat = 'all';
let query = '';

const root = document.documentElement;
const grid = document.getElementById('grid');
const catsEl = document.getElementById('cats');
const showingEl = document.getElementById('showing');
const cntTopEl = document.getElementById('cnt-top');
const dockCntEl = document.getElementById('dock-cnt');
const fullBanner = document.getElementById('full-banner');
const qInput = document.getElementById('q');
const catMap = Object.fromEntries(DATA.categories.map(c => [c.id, c]));

function setLang(l) {
  root.lang = l;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  qInput.placeholder = l === 'vi' ? 'Tìm tên ngành, nhà hàng, khách sạn, BĐS...' : 'Search industry, hotel, F&B, SaaS...';
  render();
}

document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

document.getElementById('m-top').addEventListener('click', () => { mode = 'top'; activeCat = 'all'; render(); });
document.getElementById('m-all').addEventListener('click', () => { mode = 'all'; render(); });
document.getElementById('go-full').addEventListener('click', () => {
  mode = 'all'; activeCat = 'all'; render();
  document.querySelector('.ctrl').scrollIntoView({ behavior: 'smooth' });
});
qInput.addEventListener('input', () => {
  query = qInput.value.trim().toLowerCase();
  if (query && mode === 'top') mode = 'all';
  render();
});

document.getElementById('copy-picks').addEventListener('click', async () => {
  const selected = DATA.items.filter(i => picks.has(i.id));
  const txt = selected.map((i, idx) => (idx + 1) + '. ' + i.id + ' — ' + i.vi_brand + ' (EN: ' + i.en_brand + ')').join('\\n');
  try { await navigator.clipboard.writeText(txt); } catch {}
  const btn = document.getElementById('copy-picks');
  const old = btn.innerHTML;
  btn.textContent = root.lang === 'vi' ? '✓ Đã copy ' + selected.length + ' mẫu!' : '✓ Copied ' + selected.length + ' picks!';
  setTimeout(() => { btn.innerHTML = old; }, 1800);
});

document.getElementById('reset-picks').addEventListener('click', () => {
  picks = new Set(defaultPicks);
  savePicks();
  render();
});

function renderCats() {
  const isVi = root.lang === 'vi';
  const baseList = mode === 'top' ? DATA.items.filter(i => picks.has(i.id)) : DATA.items;
  const counts = {};
  baseList.forEach(i => { counts[i.cat] = (counts[i.cat] || 0) + 1; });

  const btns = [{ id: 'all', label: isVi ? 'Tất cả' : 'All', n: baseList.length }];
  DATA.categories.forEach(c => {
    const n = counts[c.id] || 0;
    if (mode === 'all' || n > 0) btns.push({ id: c.id, label: isVi ? c.vi : c.en, n });
  });
  catsEl.innerHTML = btns.map(b =>
    '<button type="button" data-cat="' + b.id + '" aria-pressed="' + (activeCat === b.id) + '">' + b.label + ' <small>(' + b.n + ')</small></button>'
  ).join('');
  catsEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { activeCat = b.dataset.cat; render(); }));
}

function render() {
  const isVi = root.lang === 'vi';
  cntTopEl.textContent = picks.size;
  dockCntEl.textContent = picks.size;
  document.getElementById('m-top').setAttribute('aria-pressed', String(mode === 'top'));
  document.getElementById('m-all').setAttribute('aria-pressed', String(mode === 'all'));
  fullBanner.style.display = mode === 'top' ? 'flex' : 'none';

  renderCats();

  const filtered = DATA.items.filter(it => {
    if (mode === 'top' && !picks.has(it.id)) return false;
    if (activeCat !== 'all' && it.cat !== activeCat) return false;
    if (query) {
      const hay = (it.id + ' ' + it.vi_brand + ' ' + it.en_brand + ' ' + it.vi_desc + ' ' + it.en_desc + ' ' + (catMap[it.cat]?.vi || '') + ' ' + (catMap[it.cat]?.en || '')).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  showingEl.textContent = isVi
    ? 'Đang hiển thị ' + filtered.length + ' / ' + DATA.items.length + ' mẫu website chạy thật'
    : 'Showing ' + filtered.length + ' of ' + DATA.items.length + ' live interactive demos';

  grid.innerHTML = filtered.map(it => {
    const isPicked = picks.has(it.id);
    const catName = isVi ? catMap[it.cat].vi : catMap[it.cat].en;
    const title = isVi ? it.vi_brand : it.en_brand;
    const sub = isVi ? ('EN: ' + it.en_brand) : ('VI: ' + it.vi_brand);
    const desc = isVi ? it.vi_desc : it.en_desc;
    const thumbHtml = it.thumb
      ? '<img src="' + it.thumb + '" alt="' + title.replace(/"/g, '&quot;') + '" loading="lazy" decoding="async">'
      : '<div class="thumb-fb"><b>' + title + '</b><span>/' + it.id + '</span></div>';

    return '<article class="card' + (isPicked ? ' picked' : '') + '">' +
      '<div class="thumb">' + thumbHtml +
        '<span class="badge-cat">' + catName + '</span>' +
        '<button type="button" class="pick-btn" data-pick="' + it.id + '">' + (isPicked ? '★ Top' : '☆ ' + (isVi ? 'Chọn' : 'Pick')) + '</button>' +
      '</div>' +
      '<div class="body">' +
        '<div class="title-row"><h3>' + title + '</h3></div>' +
        '<div class="sub-en">' + sub + '</div>' +
        '<p class="desc">' + desc + '</p>' +
        '<div class="foot">' +
          '<span class="slug">/' + it.id + '</span>' +
          '<a class="open-btn" href="' + it.url + '" target="_blank" rel="noopener">' + (isVi ? 'Xem demo ↗' : 'Live demo ↗') + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');

  grid.querySelectorAll('[data-pick]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const id = btn.dataset.pick;
      if (picks.has(id)) picks.delete(id); else picks.add(id);
      savePicks();
      render();
    });
  });
}

setLang(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'vi');
</script>
</body>
</html>
`

fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html, 'utf-8')
console.log(`GALLERY_BUILT: ${liveItems.length} live demos across ${categories.length} categories -> dist/index.html`)
