// (اختياري) Cloudflare Worker مجاني — يخلي المتابعين وحالة البث شبه فورية
// انسخه في workers.cloudflare.com ← Create Worker، وبعدين حط رابطه في PROXY_URL داخل live.js
export default {
  async fetch() {
    const r = await fetch('https://kick.com/api/v2/channels/abuswe7l', {
      headers: { 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131 Safari/537.36' },
      cf: { cacheTtl: 15 }
    });
    const h = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'max-age=15' };
    if (!r.ok) return new Response(JSON.stringify({ error: r.status }), { status: 502, headers: h });
    const c = await r.json(), ls = c.livestream;
    return new Response(JSON.stringify({
      followers: c.followers_count ?? 0,
      live: !!(ls && (ls.is_live ?? true)),
      viewers: ls?.viewer_count ?? 0,
      title: ls?.session_title ?? '',
      updated: new Date().toISOString()
    }), { headers: h });
  }
};
