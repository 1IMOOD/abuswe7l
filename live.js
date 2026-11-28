/* ============================================================
   أبو سويحل — تحديث المتابعين وحالة البث تلقائياً
   ------------------------------------------------------------
   المصادر بالترتيب:
   1) PROXY_URL (اختياري): Cloudflare Worker يعطي بيانات كل ثواني → شبه فوري
   2) data.json: يتحدث من GitHub Actions كل 10 دقايق
   ============================================================ */
(() => {
const CONFIG = {
  slug: 'abuswe7l',
  PROXY_URL: '',          // حط رابط الـ Worker هنا لو سويته، مثال: 'https://abuswe7l.yourname.workers.dev'
  fastPoll: 20000,        // كل 20 ثانية لما يكون فيه Worker
  slowPoll: 60000         // كل دقيقة من data.json
};

const $$ = s => document.querySelectorAll(s);
const fmt = n => Number(n).toLocaleString('en-US');
const short = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : n >= 1e3 ? Math.floor(n / 1e3) + 'K' : String(n);

let shown = null, playerOn = false;

// 🔴 in the browser tab title while he is live (works with the AR/EN switch)
let isLive = false, fixing = false;
function liveTitle() {
  if (fixing) return;
  fixing = true;
  const base = document.title.replace(/^🔴 [^|]*\| /, '');
  const tag = document.documentElement.lang === 'en' ? '🔴 LIVE | ' : '🔴 لايف الحين | ';
  const t = isLive ? tag + base : base;
  if (document.title !== t) document.title = t;
  fixing = false;
}
const titleEl = document.querySelector('title');
if (titleEl) new MutationObserver(liveTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });

// logo for the offline card (reuse the embedded nav logo)
const navLogo = document.querySelector('nav .logo img');
$$('.js-logo').forEach(i => { if (navLogo) i.src = navLogo.src; else i.remove(); });

function animateTo(el, from, to) {
  const t0 = performance.now(), d = 1200;
  (function f(t) {
    const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(from + (to - from) * e));
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

function render(d) {
  if (!d || typeof d.followers !== 'number') return;

  // followers
  $$('.js-followers').forEach(el => animateTo(el, shown ?? Math.max(0, d.followers - 300), d.followers));
  $$('.js-followers-short').forEach(el => el.textContent = short(d.followers) + '+');
  shown = d.followers;

  // live state
  document.body.classList.toggle('is-live', !!d.live);
  isLive = !!d.live; liveTitle();
  $$('.js-viewers').forEach(el => el.textContent = fmt(d.viewers || 0));
  $$('.js-vc').forEach(el => el.textContent = d.live ? `${fmt(d.viewers || 0)} مشاهد الحين` : '');
  $$('.js-title').forEach(el => el.textContent = d.live ? (d.title || '') : '');

  const slot = document.getElementById('playerSlot');
  if (d.live && !playerOn) {
    slot.innerHTML = `<iframe src="https://player.kick.com/${CONFIG.slug}?autoplay=true&muted=true" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" title="بث أبو سويحل المباشر"></iframe>`;
    playerOn = true;
  } else if (!d.live && playerOn) {
    slot.innerHTML = ''; playerOn = false;
  }

  if (d.updated) {
    const mins = Math.round((Date.now() - new Date(d.updated)) / 60000);
    $$('.js-upd').forEach(el => el.textContent = mins <= 0 ? 'آخر تحديث: الحين' : `آخر تحديث: قبل ${mins} دقيقة`);
  }
}

async function get(url, ms = 8000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw 0; return await r.json(); }
  finally { clearTimeout(t); }
}

async function tick() {
  let data = null, fast = false;
  if (CONFIG.PROXY_URL) {
    try { data = await get(CONFIG.PROXY_URL); fast = true; } catch (e) {}
  }
  if (!data) {
    try { data = await get('data.json?t=' + Date.now()); } catch (e) {}
  }
  render(data);
  setTimeout(tick, fast ? CONFIG.fastPoll : CONFIG.slowPoll);
}
// YouTube subscribers (updated weekly by GitHub Actions)
get('youtube.json?t=' + Date.now()).then(y => {
  for (const k of ['main', 'second']) {
    if (y && y[k] && y[k].text) $$('.js-yt-' + k).forEach(el => el.textContent = y[k].text);
  }
}).catch(() => {});

tick();
})();
