// يسحب آخر فيديوهات قناتين يوتيوب أبو سويحل ويكتبها في videos.json
import { writeFileSync } from 'node:fs';
const CHANNELS = [
  { id: 'UCOAN09K-QQSYN0mXktXqKMA', key: 'main' },
  { id: 'UCj4xJcfVWLt_CGhHUAh2y5g', key: 'second' }
];
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const all = [];
for (const ch of CHANNELS) {
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${ch.id}`);
    if (!r.ok) { console.log(ch.key, 'HTTP', r.status); continue; }
    const xml = await r.text();
    for (const e of xml.split('<entry>').slice(1)) {
      const id = (e.match(/<yt:videoId>([^<]+)</) || [])[1];
      const title = (e.match(/<title>([^<]*)</) || [])[1];
      const published = (e.match(/<published>([^<]+)</) || [])[1];
      const views = +((e.match(/<media:statistics views="(\d+)"/) || [])[1] || 0);
      if (id && title) all.push({ id, title: dec(title), published, views, channel: ch.key });
    }
  } catch (err) { console.log(ch.key, 'error', err.message); }
}
if (!all.length) { console.log('no videos fetched, keeping old videos.json'); process.exit(0); }
all.sort((a, b) => new Date(b.published) - new Date(a.published));
writeFileSync('videos.json', JSON.stringify({ videos: all.slice(0, 6) }, null, 2) + '\n');
console.log('saved', Math.min(6, all.length), 'videos');
