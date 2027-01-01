// A thumbnail for a Short: one frame without captions, with two lines of title across the bottom.
// node engine/thumb.js <episode> <seconds> "LINE ONE" "LINE TWO" <out.jpg>
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), [ep, at, a, b, out] = process.argv.slice(2);
const TYPE = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const p = path.join(ROOT, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!p.startsWith(ROOT) || !fs.existsSync(p)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TYPE[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r) });
server.listen(0, async () => {
  const br = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), page = await br.newPage();
  page.on('pageerror', e => { console.error(e.message); process.exit(1) });
  await page.goto(`http://localhost:${server.address().port}/engine/index.html?ep=${ep}`); await page.waitForFunction('window.ready');
  const data = await page.evaluate(([at, a, b]) => {
    const c = document.getElementById('o'), x = c.getContext('2d'), s = x.strokeText, f = x.fillText; const rr = x.roundRect; x.strokeText = x.fillText = x.roundRect = () => {}; draw(at); x.strokeText = s; x.fillText = f; x.roundRect = rr;
    const g = x.createLinearGradient(0, 1250, 0, 1920); g.addColorStop(0, 'rgba(15,17,28,0)'); g.addColorStop(1, 'rgba(15,17,28,.8)'); x.fillStyle = g; x.fillRect(0, 1250, 1080, 670);
    x.lineJoin = 'round'; x.textAlign = 'center';
    const T = (t, Y, sz, col, lw) => { x.font = `900 ${sz}px Inter`; const k = Math.min(1, 980 / x.measureText(t).width); x.font = `900 ${sz * k}px Inter`; x.strokeStyle = '#14161f'; x.lineWidth = lw; x.strokeText(t, 540, Y); x.fillStyle = col; x.fillText(t, 540, Y) };
    T(a, 1560, 112, '#fff6e6', 30); T(b, 1730, 180, '#ffb347', 38); return c.toDataURL('image/jpeg', .95).split(',')[1]
  }, [+at, a, b]);
  fs.writeFileSync(out, Buffer.from(data, 'base64')); await br.close(); server.close();
});
