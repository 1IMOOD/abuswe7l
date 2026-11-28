// يسحب بيانات قناة أبو سويحل من كيك ويكتبها في data.json
import { writeFileSync, readFileSync } from 'node:fs';
const SLUG = 'abuswe7l';
const res = await fetch(`https://kick.com/api/v2/channels/${SLUG}`, {
  headers: {
    'Accept': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36'
  }
});
if (!res.ok) { console.log('Kick returned', res.status, '- keeping old data.json'); process.exit(0); }
const c = await res.json();
const ls = c.livestream;
const data = {
  followers: Number(c.followers_count ?? c.followersCount ?? 0),
  live: !!(ls && (ls.is_live ?? true)),
  viewers: Number(ls?.viewer_count ?? 0),
  title: ls?.session_title ?? '',
  category: ls?.categories?.[0]?.name ?? '',
  updated: new Date().toISOString()
};
let old = {}; try { old = JSON.parse(readFileSync('data.json', 'utf8')); } catch {}
writeFileSync('data.json', JSON.stringify(data, null, 2) + '\n');
console.log(data, 'changed:', old.followers !== data.followers || old.live !== data.live);
