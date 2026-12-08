const { chromium } = require('playwright-core'),
  { pathToFileURL } = require('url'),
  path = require('path'),
  fs = require('fs')
const args = [
  '--enable-gpu',
  '--use-angle=d3d11',
  '--ignore-gpu-blocklist',
  '--force_high_performance_gpu',
  '--disable-renderer-backgrounding',
  '--disable-background-timer-throttling',
  '--disable-backgrounding-occluded-windows',
]
async function open(url = 'standalone.html', options = {}) {
  let b = await chromium.launch({ channel: process.env.BROWSER || 'msedge', headless: true, args }),
    p = await b.newPage({ viewport: { width: 1280, height: 720 }, ...options })
  p.on('pageerror', (err) => console.error(err))
  p.on('console', (m) => {
    if (m.type() !== 'debug') console.log(m.text().slice(0, 420))
  })
  await p.goto(pathToFileURL(path.resolve(url)).href + '?studio=1')
  return [b, p]
}
module.exports = { open, args }
if (require.main === module)
  (async () => {
    let [b, p] = await open()
    try {
      for (let spec of process.argv.slice(2)) {
        let [t, n, w, look, alt] = spec.split(','),
          c = {}
        if (look) c.look = +look
        if (alt) c.alt = +alt
        let [a, s] = await p.evaluate(
          ([t, c, w]) => [paint(t, c, w), document.querySelector('#film').toDataURL('image/jpeg', 0.95)],
          [+t, c, +w || 1120],
        )
        console.log(t, a)
        fs.writeFileSync('review/' + (n || t) + '.jpg', Buffer.from(s.split(',')[1], 'base64'))
      }
    } finally {
      await b.close()
    }
  })()
