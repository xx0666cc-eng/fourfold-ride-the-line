const fs = require('fs'),
  assert = require('assert/strict'),
  { open } = require('./check.cjs')
let bundle = require('esbuild').buildSync({
  stdin: {
    contents: "export * from './src/loom.js';export * from './src/scoreboard.js'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
}).outputFiles[0].text
let M = { exports: {} }
Function('module', 'require', bundle)(M, require)
const { V, camera, solve, L, R, bell, bellTime, span, hits, edge, over, crank } = M.exports
let results = {
    times: 2760,
    legLength: 0,
    pedalRadialError: 0,
    tireRadialError: 0,
    kneeMin: 1,
    crankMismatch: 0,
    reverse: 0,
    bell: 0,
    bridgeHits: [],
    clipping: {},
  },
  last = 0
for (let i = 0; i < 2760; i++) {
  let t = i / 60,
    p = camera(solve(t)),
    r = results
  if (i && p.wheel > last + 0.00001) r.reverse++
  last = p.wheel
  for (let s of [-1, 1]) {
    let q = p.feet[s > 0 ? 1 : 0],
      w = p.global(V(s * L, R)),
      c = p.contacts[s > 0 ? 1 : 0]
    r.tireRadialError = Math.max(r.tireRadialError, Math.abs(w.distanceTo(c) - R))
    let { H, knee, ankle, target } = q
    let a = knee.clone().sub(H),
      b = ankle.clone().sub(H)
    r.kneeMin = Math.min(r.kneeMin, a.y * b.x - a.x * b.y)
    r.legLength = Math.max(
      r.legLength,
      Math.abs(H.distanceTo(knee) - 0.74),
      Math.abs(knee.distanceTo(ankle) - 0.84),
    )
    r.pedalRadialError = Math.max(
      r.pedalRadialError,
      Math.abs(Math.hypot(target.x - crank.x, target.y - crank.y) - 0.342),
    )
  }
  let [f, g] = p.feet
  r.crankMismatch = Math.max(
    r.crankMismatch,
    f.target.clone().add(g.target).multiplyScalar(0.5).distanceTo(crank),
  )
  if (t < 9.55 || (t > 13.78 && t < 20.8) || t > 25.87) {
    let pts = [
      p.tip,
      p.head.clone().add(V(0, 0.36)),
      p.red[24],
      ...p.contacts.map((u) => u.clone().applyMatrix4(p.model.clone().invert())),
    ]
    for (let [j, v] of pts.entries()) {
      let a = p.project(v),
        e = Math.min(a.x, a.y, 1 - a.x, 1 - a.y)
      if (!r.clipping[j] || e < r.clipping[j][0]) r.clipping[j] = [+e.toFixed(5), +t.toFixed(4)]
    }
  }
}
let p = solve(bellTime)
results.bell = p.tip.distanceTo(bell.clone().add(V(0, 0.07)))
results.bridgeHits = hits.map((t, i) => {
  let p = solve(t)
  return { i, t, u: ((p.contacts[1].x - p.gap) / span) * 3, sag: p.contacts[1].y }
})
console.log(results)
;(async () => {
  let [b, page] = await open()
  try {
    let rows = await page.evaluate(() => {
      let rows = []
      for (let [look, alt] of [
        [0, 0],
        [0.62, 0.21],
        [1.48, 0.27],
        [2.63, 0.18],
        [Math.PI, 0.01],
      ]) {
        let poses = []
        for (let cuts of [
          [1, 1, 1],
          [0, 1, 1],
          [0, 0, 1],
          [0, 0, 0],
          [0.174, 0.534, 0.836],
        ]) {
          paint(2.73, { look, alt, cuts }, 1280)
          let p = pose(),
            ax = []
          for (let x of [-1.63, 1.63]) {
            let v = p.body.clone().set(x, 0.82, 0)
            ax.push(v, v.clone().set(x, 0.82 + 0.82, 0), v.clone().set(x + 0.82, 0.82, 0))
          }
          let q = [
            p.tip,
            p.eye,
            p.head,
            p.wing[1].root,
            p.wing[1].wrist,
            p.red[0],
            p.red[12],
            p.red[24],
            ...p.feet.flatMap((v) => [v.H, v.ankle, v.target]),
            ...ax,
          ]
          let points = q.map((v) => p.project(v)).concat(p.contacts.map((v) => p.project(v, false)))
          poses.push(points.map((v) => [v.x * 1280, v.y * 720]))
        }
        let delta = 0
        for (let a of poses.slice(1))
          for (let [j, [x, y]] of a.entries())
            delta = Math.max(delta, Math.hypot(x - poses[0][j][0], y - poses[0][j][1]))
        rows.push({ look, alt, anchors: poses[0].length, delta })
      }
      return rows
    })
    results.projections = rows
    console.log(rows)
    assert(rows.every((r) => r.delta < 0.01))
    assert(results.tireRadialError < 0.001)
    assert(results.legLength < 0.001)
    assert(results.kneeMin > 0)
  } finally {
    await b.close()
    fs.writeFileSync('review/geometry.json', JSON.stringify(results, null, 2))
  }
})()
