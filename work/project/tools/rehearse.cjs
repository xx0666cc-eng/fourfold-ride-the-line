const { open } = require('./check.cjs'),
  fs = require('fs'),
  assert = require('node:assert/strict')
;(async () => {
  const [b, p] = await open(process.argv[2] || 'standalone.html', {
    viewport: { width: 1024, height: 576 },
  })
  let errors = [],
    requests = []
  try {
    p.on('pageerror', (e) => errors.push(String(e)))
    p.on('request', (r) => {
      if (!r.url().startsWith('file:')) requests.push(r.url().slice(0, 80))
    })
    await p.goto(p.url().split('?')[0])
    await p.waitForFunction(() => window.inspectFold?.().rt > 0.12)
    await p.locator('#watch').click()
    let a = await p.evaluate(async () => {
      const now = () => performance.now(),
        t0 = now(),
        c = document.querySelector('canvas'),
        w = document.createElement('canvas')
      w.width = 384 * 4
      w.height = 216 * 5
      let ctx = w.getContext('2d')
      let times = [
          0.09, 0.39, 1.13, 5.26, 7.7, 11.86, 14.9, 18, 19.3, 22.57, 27.52, 31.56, 32.94, 33.41, 34.03,
          35.1, 36.57, 38.48, 39.24, 43.39,
        ],
        stamps = [],
        last = 0,
        frames = 0,
        tmax = 0,
        prev = -1,
        back = 0
      while (now() - t0 < 76000) {
        await new Promise(requestAnimationFrame)
        let a = inspectFold()
        if (a.film < prev) back++
        if (prev >= 0) tmax = Math.max(tmax, a.film - prev)
        prev = a.film
        frames++
        if (a.film >= times[stamps.length]) {
          let i = stamps.length
          ctx.drawImage(c, (i % 4) * 384, (i >> 2) * 216, 384, 216)
          stamps.push(a.film)
        }
        if (a.mode === 'done') break
      }
      return {
        sheet: w.toDataURL('image/jpeg', 0.91),
        stamps,
        wall: (now() - t0) / 1000,
        frames,
        tmax,
        back,
        end: inspectFold(),
      }
    })
    fs.writeFileSync('review/rehearsal.jpg', Buffer.from(a.sheet.split(',')[1], 'base64'))
    delete a.sheet
    assert(a.end.mode === 'done' && a.back === 0)
    await p.locator('#watch').click()
    await p.waitForTimeout(350)
    a.replay = await p.evaluate(() => inspectFold().film)
    await p.keyboard.press('Escape')
    a.exit = await p.evaluate(() => inspectFold().mode)
    assert(a.replay < 2 && a.exit === 'home')
    assert.deepEqual(errors, [])
    assert.deepEqual(requests, [])
    console.log(JSON.stringify(a))
    fs.writeFileSync('review/rehearsal.json', JSON.stringify({ ...a, errors, requests }, null, 2))
  } finally {
    await b.close()
  }
})()
