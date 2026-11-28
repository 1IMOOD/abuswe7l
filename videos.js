/* آخر فيديوهات يوتيوب — تنقرى من videos.json (يتحدث تلقائياً من GitHub Actions) */
(() => {
const grid = document.getElementById('videoGrid');
if (!grid) return;
let data = [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function ago(iso, lang) {
  const s = (new Date(iso) - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), u);
  return rtf.format(0, 'minute');
}
function render() {
  const en = document.documentElement.lang === 'en';
  const ch = { main: en ? 'Main channel' : 'القناة الأساسية', second: en ? 'Streams Channel' : 'قناة البثوث' };
  grid.innerHTML = data.map((v, i) => `
    <a class="vid rv in" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">
      <div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="">
        <span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
        ${i === 0 ? `<span class="rank">${en ? 'NEW' : 'جديد'}</span>` : ''}</div>
      <div class="meta"><h3 dir="auto">${esc(v.title)}</h3><div class="v">${ch[v.channel] || ''} · ${ago(v.published, en ? 'en' : 'ar')}</div></div>
    </a>`).join('');
}
fetch('videos.json?t=' + Date.now(), { cache: 'no-store' })
  .then(r => r.json()).then(j => { data = (j && j.videos) || []; if (data.length) { render(); document.getElementById('videos').hidden = false; } })
  .catch(() => {});
new MutationObserver(() => data.length && render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
