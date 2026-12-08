// Black-box pointer, keyboard and emulated touch checks of the release HTML.
const { open } = require('./check.cjs'),
  fs = require('fs'),
  assert = require('node:assert/strict')
;(async () => {
  let [b, p] = await open(process.argv[2] || 'standalone.html'),
    report = [],
    errors = []
  try {
    p.on('pageerror', (x) => errors.push(x.message))
    const url = p.url().split('?')[0]
    await p.goto(url)
    await p.waitForFunction(() => window.inspectFold?.().rt > 2.246)
    let state = () => p.evaluate(() => inspectFold()),
      wait = (n) => p.waitForTimeout(n),
      key = (k) => p.keyboard.press(k)
    let f = async (label) => {
      let a = await state()
      report.push({ label, ...a })
      console.log(label, a.mode, a.index, a.rt.toFixed(3), a.visited, a.drawn, a.spray, a.plucks, a.expand)
      return a
    }
    let click = async (x, y) => p.mouse.click(x * 1280, y * 720),
      sweep = async (a, h, c, d, n = 14) => {
        await p.mouse.move(a * 1280, h * 720)
        await p.mouse.down()
        await p.mouse.move(c * 1280, d * 720, { steps: n })
        await p.mouse.up()
      }
    let shot = async (label) => p.screenshot({ path: 'review/' + label + '.jpg', quality: 91 })
    await key('Space')
    let r = await f('freeze')
    await wait(198)
    assert.equal(r.rt, (await state()).rt)
    for (let [a, h, c] of [
      [0.254, 0.44, 0.318],
      [0.462, 0.787, 0.548],
      [0.705, 0.163, 0.92],
    ])
      await sweep(a, h, c, h)
    await wait(660)
    r = await f('seams')
    assert(Math.abs(r.cuts[2] - 0.92) < 0.004)
    assert(Math.abs(r.cuts[0] - 0.318) < 0.004)
    await sweep(0.795, 0.74, 0.337, 0.68)
    await wait(75)
    let back = await f('back')
    assert(Math.abs(back.cam[0]) > 2.9)
    assert.equal(back.rt, r.rt)
    await key('d')
    await p.mouse.wheel(0, 147)
    await wait(230)
    await shot('rig')
    await key('d')
    await key('r')
    await key('Space')
    if (!(await state()).sound) await key('m')
    assert((await state()).sound)
    await key('m')
    assert(!(await state()).sound)
    await key('m')
    for (let i of [2, 0, 3, 1, 1, 3, 0, 2]) {
      await click([0.116, 0.36, 0.572, 0.853][i], 0.38)
      await wait(854)
      assert.equal((await f('enter')).index, i)
      if (i === 0) {
        await p.mouse.move(480, 508)
        await p.mouse.down()
        for (let j = 0; j <= 15; j++)
          await p.mouse.move(505 + 37 * j, 458 - 150 * Math.sin((j * Math.PI) / 15))
        await p.mouse.up()
        await wait(1141)
        r = await f('arch')
        assert(r.drawn.height > 0.79)
      } else if (i === 1) {
        await p.mouse.move(621, 301)
        await p.mouse.down()
        await wait(682)
        assert((await f('open')).expand > 0.9)
        await shot('opened')
        await p.mouse.up()
        await wait(622)
        assert((await f('close')).expand < 0.09)
      } else {
        await sweep(0.269, 0.25, 0.369, 0.57, 20)
        r = await f(i === 2 ? 'water' : 'strings')
        if (i === 2) assert(r.spray >= 1)
        else assert(r.plucks >= 2)
      }
      if (report.length % 2) await key('Escape')
      else await p.locator('#back').click()
      await wait(1000)
      assert.equal((await state()).mode, 'home')
    }
    assert.equal((await state()).visited, 15)
    await p.locator('#end').click()
    await wait(381)
    r = await f('unlock')
    assert(r.film > 26)
    await key('Space')
    await wait(120)
    let x = (await state()).film
    await wait(98)
    assert.equal((await state()).film, x)
    await p.locator('#watch').click()
    await wait(413)
    assert((await f('replay')).film < 2)
    await key('s')
    await key('h')
    await wait(132)
    assert((await state()).hidden)
    await key('h')
    await key('Escape')
    await p.setViewportSize({ width: 1000, height: 802 })
    await wait(212)
    assert.equal((await f('resize')).view[0], 1008)
    await p.setViewportSize({ width: 1280, height: 720 })
    await wait(150)
    let fps = async (n) =>
      p.evaluate(async (n) => {
        let start = performance.now(),
          i = 0,
          last = start,
          del = []
        for (; i < n; i++) {
          await new Promise(requestAnimationFrame)
          let now = performance.now()
          del.push(now - last)
          last = now
        }
        return { fps: (n * 1000) / (last - start), p95: del.sort((a, b) => a - b)[Math.floor(0.95 * n)] }
      }, n)
    for (let i of [-1, 0, 1, 2, 3]) {
      if (i >= 0) {
        await key(String(i + 1))
        await wait(850)
      }
      let result = { scene: i, ...(await fps(122)) }
      console.log(result)
      report.push(result)
      if (i >= 0) {
        await key('Escape')
        await wait(977)
      }
    }
    let q = await b.newPage({
      viewport: { width: 844, height: 390 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 1.5,
    })
    q.on('pageerror', (x) => errors.push(x.message))
    await q.goto(url)
    await q.waitForFunction(() => window.inspectFold?.().rt > 2.228)
    let c = await q.context().newCDPSession(q),
      touch = (type, ...xy) =>
        c.send('Input.dispatchTouchEvent', { type, touchPoints: xy.map(([x, y], id) => ({ x, y, id })) })
    await touch('touchStart', [252, 170])
    await touch('touchMove', [277, 160])
    await touch('touchEnd')
    await touch('touchStart', [350, 201], [514, 198])
    await touch('touchMove', [303, 200], [610, 200])
    await touch('touchEnd')
    let ts = await q.evaluate(() => inspectFold())
    report.push({ mobile: ts })
    assert(ts.cam[2] < 0.76)
    assert(ts.cuts[0] > 0.27)
    await q.touchscreen.tap(676, 172)
    await q.waitForTimeout(814)
    await touch('touchStart', [257, 128])
    await touch('touchMove', [262, 189])
    await touch('touchEnd')
    ts = await q.evaluate(() => inspectFold())
    assert(ts.index === 3 && ts.plucks > 0)
    await q.locator('#back').tap()
    await q.waitForTimeout(1000)
    assert.equal((await q.evaluate(() => inspectFold())).mode, 'home')
    report.push({ touchStrings: ts.plucks })
    assert.deepEqual(errors, [])
    console.log('PASS')
  } finally {
    fs.writeFileSync('review/walk.json', JSON.stringify({ report, errors }, null, 2))
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
