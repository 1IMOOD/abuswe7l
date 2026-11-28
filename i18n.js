/* ============================================================
   أبو سويحل — عربي / English
   زر تبديل اللغة. النصوص العربية تنحفظ وترجع زي ما هي.
   ============================================================ */
(() => {
const TXT = {
  '★ قائد الشخصيات': '★ The Leader',
  'أول ما يبدأ البث يطلع لك هنا تلقائياً. ما عنده جدول ثابت، فتابع قناة الواتساب عشان يوصلك إعلان البث.': 'The stream shows up here automatically the moment he goes live. There is no fixed schedule, so follow the WhatsApp channel to get the stream announcements.',
  'قناة الواتساب: إعلانات البث': 'WhatsApp channel: stream alerts',
  'جديد القناتين على يوتيوب، ويتحدث تلقائياً.': 'Fresh uploads from both YouTube channels, updated automatically.',
  'كل فيديوهات القناة': 'All channel videos',
  'مين أبو سويحل': 'About',
  'الشخصيات': 'Characters',
  'البث المباشر': 'Live',
  'البثوث': 'Streams',
  'الحسابات': 'Socials',
  'للإعلان': 'Business',
  'تابعه على كيك': 'Follow on Kick',
  'لايف الحين ·': 'LIVE NOW ·',
  'مشاهد — ادخل البث': 'watching — Join the stream',
  'أبو سويحل': 'Abu Swe7l',
  'ادخل البث': 'Watch live',
  'انضم للدسكورد': 'Join Discord',
  'ادعم البث': 'Support',
  'انزل تحت': 'Scroll',
  'بث تاريخي': 'LEGENDARY STREAMS',
  'افتح البث في كيك ↗': 'Open on Kick ↗',
  'أول ما يبدأ البث يطلع لك هنا تلقائياً': 'The stream shows up here automatically the moment he goes live',
  'تابعه في كيك عشان يوصلك تنبيه': 'Follow on Kick to get notified',
  'متابع على كيك ·': 'Kick followers ·',
  'يتحدث تلقائياً': 'live-updated',
  'مشترك بالقناة الأساسية ·': 'main channel subscribers ·',
  'يتحدث أسبوعياً': 'updated weekly',
  'مشترك بقناة البثوث ·': 'streams channel subscribers ·',
  'ستريمر على كيك، وبثوثه تنتشر مقاطعها على تيك توك ويوتيوب.': 'A streamer on Kick whose stream moments go viral across TikTok and YouTube.',
  'جاء من أفغانستان بعد سنين قاد فيها الحروب، وانتقل للعاصمة وصار نائب وزير شرطة لوس سانتوس، وبعدها تولّى وزارة الداخلية، والحين صار رئيس السوات. معروف إنه يجمع بين الدبلوماسية والحنكة العسكرية، وصار من أكثر القادة تأثيراً في المدينة.':
    'He came from Afghanistan after years of leading wars, moved to the capital and became deputy to the Los Santos police minister, then took over the Ministry of Interior — and now he is the SWAT Chief. Known for blending diplomacy with military sharpness, he has become one of the most influential leaders in the city.',
  'زعيم عصابة السكراب ومن أشهر الوجوه في المدينة. له هيبة وقاعدة كبيرة من المخلصين، وكان له دور كبير في صعود السكراب لين صارت من أقوى العصابات، وسبق إنه مسك رئاسة عصابات الجنوب. معروف بالحكمة والدهاء في إدارة الأزمات.':
    'Leader of the Scrap gang and one of the best-known faces in the city. He carries real presence and a large, loyal following, played a big part in turning Scrap into one of the strongest gangs, and once led the southern gangs. Known for wisdom and cunning in handling a crisis.',
  'ضابط في وزارة الداخلية، كرّس نفسه لحماية أمن المدينة وملاحقة الخارجين عن القانون. خبرته واسعة في الجانب العسكري والإداري، ويؤمن إن العدالة هي أساس استقرار المجتمع.':
    'An officer in the Ministry of Interior who has dedicated himself to keeping the city safe and hunting down those who break the law. Broad military and administrative experience, and a firm belief that justice is the foundation of a stable society.',
  'كل البثوث والكليبات موجودة على قناته في كيك.': 'Every stream and clip lives on his Kick channel.',
  'كل البثوث': 'All streams',
  'الكليبات': 'Clips',
  'متابع · البيت الأساسي للبثوث': 'followers · his main streaming home',
  'انضم لمجتمع أبو سويحل على دسكورد.': 'Join the Abu Swe7l community on Discord.',
  'ادخل الدسكورد': 'Join Discord',
  'تبي توصل رسالتك على البث؟ ادعمه مباشرة عن طريق دكان.': 'Want your message on stream? Support him directly through Dokan.',
  'ادعم أبو سويحل': 'Support Abu Swe7l',
  'للتواصل بخصوص الإعلانات والرعايات.': 'Get in touch about ads and sponsorships.',
  'إعلان داخل البث': 'In-stream ads',
  'ذكر مباشر وعرض للمنتج قدام آلاف المشاهدين وهم لايف.': 'Live shout-outs and product showcases in front of thousands of live viewers.',
  'مقاطع ومحتوى': 'Clips & content',
  'حضور في المقاطع اللي تنتشر على تيك توك ويوتيوب.': 'Placement in the clips that spread across TikTok and YouTube.',
  'شراكات وفعاليات': 'Partnerships & events',
  'تعاون طويل المدى، فعاليات، وإطلاق منتجات.': 'Long-term collaborations, events and product launches.',
  'أبو سويحل · جميع الحقوق محفوظة': 'Abu Swe7l · All rights reserved',
  'أبو سويحل لايف الحين · ادخل البث': 'Abu Swe7l is LIVE · Join now',
  'القائمة': 'Menu',
  'شعار أبو سويحل': 'Abu Swe7l logo'
};
// headings with inner highlight markup (matched by their Arabic text)
const HEAD = {
  'آخر الفيديوهات': 'Latest <em>Videos</em>',
  'البث المباشر': 'Live <em>Stream</em>',
  'جمهور ما ينكسر': 'An <em>Unbreakable</em> Audience',
  'مين أبو سويحل؟': 'Who is <em>Abu Swe7l</em>?',
  'الشخصيات في المدينة': 'Characters <em>in the City</em>',
  'البثوث والكليبات': 'Streams <em>&amp; Clips</em>',
  'تابعه بكل مكان': 'Follow him <em>everywhere</em>',
  'للدعاية والإعلان': 'Business <em>&amp; Sponsorship</em>',
  'الدسكورد': 'Discord',
  'ادعم البث': 'Support <span style="color:var(--gold)">the Stream</span>',
  'أبو سويحل مو لايف الحين': 'Abu Swe7l is offline right now',
  'كيك': 'Kick', 'يوتيوب': 'YouTube', 'قناة البثوث': 'Streams Channel', 'تيك توك': 'TikTok',
  'سناب شات': 'Snapchat', 'إكس': 'X', 'مجتمع إكس': 'X Community', 'قناة الواتساب': 'WhatsApp Channel'
};
// text that live.js writes on the fly
const RULES = [
  [/^آخر تحديث: الحين$/, () => 'Updated just now'],
  [/^آخر تحديث: قبل (\d+) دقيقة$/, (m, n) => `Updated ${n} min ago`],
  [/^([\d,]+) مشاهد الحين$/, (m, n) => `${n} watching now`]
];

const AR_TITLE = document.title;
const EN_TITLE = 'Abu Swe7l | Official Website';
const orig = new WeakMap();
let lang = 'ar', busy = false;

const css = document.createElement('style');
css.textContent = `
.lang-btn{display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:40px;padding:0 12px;border-radius:999px;
  border:1.5px solid var(--line);background:rgba(255,255,255,.03);color:var(--text);font:700 14px 'Tajawal',sans-serif;cursor:pointer;transition:.2s;letter-spacing:.5px}
.lang-btn:hover{border-color:var(--green);color:var(--green)}
nav .nav-right{display:flex;align-items:center;gap:12px}
.typed-en{display:none}
html[lang=en] .typed{display:none}
html[lang=en] .typed-en{display:block;margin:28px auto 0;font-size:clamp(20px,2.6vw,28px);font-weight:700}
html[lang=en] .typed-en span{color:var(--gold)}
html[lang=en] .stat .num, html[lang=en] .plat .h, html[lang=en] .plat.big .f, html[lang=en] .char h3, html[lang=en] .biz-grid{text-align:left}
html[lang=en] .plat .arrow{left:auto;right:22px}
html[lang=en] .stat .src{left:auto;right:20px}
html[lang=en] .float-live{left:auto;right:22px}
html[lang=en] .hero h1{font-family:'Bebas Neue','Lalezar',sans-serif;letter-spacing:4px}
`;
document.head.appendChild(css);

// toggle button: next to the Kick button (desktop) / menu button (mobile)
const nav = document.getElementById('nav');
const btn = document.createElement('button');
btn.className = 'lang-btn'; btn.type = 'button';
const wrap = document.createElement('div'); wrap.className = 'nav-right';
const kickBtn = nav.querySelector(':scope > .btn'), menuBtn = document.getElementById('menuBtn');
nav.insertBefore(wrap, kickBtn);
wrap.appendChild(btn); wrap.appendChild(kickBtn); wrap.appendChild(menuBtn);

// static English line in place of the Arabic typewriter
const typed = document.querySelector('.typed');
if (typed) {
  const en = document.createElement('div'); en.className = 'typed-en';
  en.innerHTML = 'Legendary <span>streams</span>, every night';
  typed.after(en);
}

const norm = s => s.replace(/\s+/g, ' ').trim();
function trText(t) {
  const k = norm(t);
  if (TXT[k]) return t.replace(k, TXT[k]);
  for (const [re, fn] of RULES) { if (re.test(k)) return k.replace(re, fn); }
  return null;
}
function walk(root) {
  const heads = root.querySelectorAll ? root.querySelectorAll('h1,h2,h3') : [];
  heads.forEach(h => {
    if (h.closest('#typed')) return;
    const k = norm(h.textContent);
    if (HEAD[k]) { if (!h.dataset.ar) h.dataset.ar = h.innerHTML; h.innerHTML = HEAD[k]; }
  });
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    if (!/[؀-ۿ]/.test(n.nodeValue)) continue;
    const p = n.parentElement;
    if (!p || p.closest('script,style,#typed,.hero .en')) continue;
    const t = trText(n.nodeValue);
    if (t !== null) { if (!orig.has(n)) orig.set(n, n.nodeValue); n.nodeValue = t; }
  }
  (root.querySelectorAll ? root.querySelectorAll('[alt],[aria-label]') : []).forEach(e => {
    for (const a of ['alt', 'aria-label']) {
      const v = e.getAttribute(a); if (v && TXT[v]) { e.dataset['ar' + a.replace('-', '')] = v; e.setAttribute(a, TXT[v]); }
    }
  });
}
function restore() {
  document.querySelectorAll('[data-ar]').forEach(h => { h.innerHTML = h.dataset.ar; delete h.dataset.ar; });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { if (orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); } }
  document.querySelectorAll('[data-aralt],[data-ararialabel]').forEach(e => {
    if (e.dataset.aralt) { e.setAttribute('alt', e.dataset.aralt); delete e.dataset.aralt; }
    if (e.dataset.ararialabel) { e.setAttribute('aria-label', e.dataset.ararialabel); delete e.dataset.ararialabel; }
  });
}
function setLang(l) {
  busy = true;
  lang = l;
  const html = document.documentElement;
  if (l === 'en') {
    html.lang = 'en'; html.dir = 'ltr'; document.title = EN_TITLE;
    const g = document.querySelector('.glitch'); if (g) { g.dataset.tar = g.dataset.t; g.dataset.t = 'Abu Swe7l'; }
    const sub = document.querySelector('.hero .en'); if (sub) { sub.dataset.ar = sub.innerHTML; sub.textContent = 'أبو سويحل'; sub.style.letterSpacing = '0'; }
    walk(document.body);
    btn.textContent = 'ع'; btn.setAttribute('aria-label', 'العربية');
  } else {
    html.lang = 'ar'; html.dir = 'rtl'; document.title = AR_TITLE;
    restore();
    const g = document.querySelector('.glitch'); if (g && g.dataset.tar) g.dataset.t = g.dataset.tar;
    const sub = document.querySelector('.hero .en'); if (sub) sub.style.letterSpacing = '';
    btn.textContent = 'EN'; btn.setAttribute('aria-label', 'English');
  }
  try { localStorage.setItem('as7-lang', l); } catch (e) {}
  busy = false;
}

// translate text that changes later (live status, last-update line)
new MutationObserver(muts => {
  if (lang !== 'en' || busy) return;
  busy = true;
  for (const m of muts) {
    const el = m.target.nodeType === 3 ? m.target.parentElement : m.target;
    if (el && !el.closest('#typed')) walk(el);
  }
  busy = false;
}).observe(document.body, { childList: true, subtree: true, characterData: true });

btn.addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));

let start = 'ar';
const q = new URLSearchParams(location.search).get('lang');
if (q === 'en' || q === 'ar') start = q;
else { try { start = localStorage.getItem('as7-lang') || 'ar'; } catch (e) {} }
setLang(start);
})();
