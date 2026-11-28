// يسحب عدد مشتركين قنوات يوتيوب ويكتبه في youtube.json (يشتغل كل أسبوع)
import { writeFileSync, readFileSync } from 'node:fs';

const CHANNELS = { main: 'AbuSwe7l', second: 'AbuSwee7l' };

const toNum = s => {
  const m = String(s).replace(/,/g, '').match(/([\d.]+)\s*([KMB])?/i);
  if (!m) return null;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || '').toUpperCase()] || 1;
  return Math.round(parseFloat(m[1]) * mult);
};

let old = {}; try { old = JSON.parse(readFileSync('youtube.json', 'utf8')); } catch {}
const out = { ...old };

for (const [key, handle] of Object.entries(CHANNELS)) {
  try {
    const res = await fetch(`https://www.youtube.com/@${handle}?hl=en&gl=US`, {
      headers: {
        'Accept-Language': 'en-US,en;q=0.9',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36',
        'Cookie': 'CONSENT=YES+1; SOCS=CAI'
      }
    });
    const html = await res.text();
    const m = html.match(/"content":"([\d.,]+[KMB]?) subscribers"/) ||
              html.match(/"subscriberCountText":\{[^}]*?"simpleText":"([\d.,]+[KMB]?) subscribers"/);
    if (!m) { console.log(handle, 'not found, keeping old value'); continue; }
    out[key] = { handle, text: m[1], count: toNum(m[1]) };
    console.log(handle, m[1]);
  } catch (e) { console.log(handle, 'error', e.message); }
}
out.updated = new Date().toISOString();
writeFileSync('youtube.json', JSON.stringify(out, null, 2) + '\n');
