import {
  V,
  mask,
  ALL,
  add,
  bar,
  ball,
  at,
  pol,
  tube,
  ring,
  disc,
  strip,
  path,
  rgb,
  pi,
  S,
  C,
  lerp,
} from './loom.js'
import { L, R, crank } from './scoreboard.js'
import { glyphs } from './letter.js'
const logo = []
const lw = glyphs('@Elliot', (s) => logo.push(s))
export function marks(p) {
  const view = (x, y, z = -27) =>
    V((x - 0.5) * p.w, ((0.5 - y) * p.w * 9) / 16, z).applyMatrix4(p.cam.matrixWorld)
  if (p.debug) {
    let dot = (a, k = 0xffb925) => {
      mask(ALL)
      ball(view(a.x, a.y, -24.4), p.w * 0.0044, rgb(k), 10)
    }
    let link = (a, b, k = 0x53ffde) => {
      a = p.project(a)
      b = p.project(b)
      mask(ALL, 0.89)
      bar(view(a.x, a.y, -24.6), view(b.x, b.y, -24.6), p.w * 0.00104, rgb(k), 6)
      dot(a)
      dot(b)
    }
    for (let q of p.feet) {
      link(q.H, q.knee)
      link(q.knee, q.ankle)
      link(q.ankle, q.target)
      link(q.target, crank)
    }
    for (let s of [-1, 1]) {
      let a = V(L * s, R)
      link(a, crank)
      link(a, V(L * s, 0))
      let u = p.project(p.contacts[s === 1 ? 1 : 0], false)
      dot(u, 0xff4864)
    }
    for (let wing of p.wing) {
      link(wing.root, wing.wrist)
      link(wing.root, p.body)
    }
    for (let i = 0; i < p.neck.length - 1; i += 3)
      link(p.neck[i], p.neck[Math.min(i + 3, p.neck.length - 1)])
    link(p.head, p.tip)
    dot(p.project(p.eye), 0xff6f55)
    for (let j = 0; j < 24; j += 4) link(p.red[j], p.red[j + 4], 0xff2550)
  }
  if (p.hover !== undefined && p.hover >= 0) {
    let x = p.cuts[p.hover],
      u = p.hoverY || 0.53
    mask(ALL, 0.88)
    for (let s of [-1, 1])
      tube(
        [view(x + s * 0.01, u - 0.009), view(x + s * 0.015, u), view(x + s * 0.01, u + 0.009)],
        p.w * 0.0012,
        rgb(0xffe4a6),
      )
  }
  if (p.stroke && p.stroke.length > 1) {
    mask(ALL, 0.87)
    tube(
      p.stroke.map(([x, y]) => view(x, y)),
      p.w * 0.00239,
      rgb(0x192628),
    )
  }
  // Signature lives in the render surface, so it survives UI hide, direct export and replay.
  let dark = p.cuts[0] > 0.95 && p.closing < 0.45,
    ux = 0.001075
  for (let pass of [0, 1]) {
    mask(ALL, pass ? 0.7 : 0.36)
    for (let a of logo) {
      let ps = a.map(([x, y]) =>
        view(0.975 + (x - lw) * ux, 0.941 + (y * ux * 16) / 9 + (pass ? 0 : 0.00133), pass ? -23 : -23.5),
      )
      tube(ps, p.w * (pass ? 0.00077 : 0.00108), rgb((pass ? !dark : dark) ? 0xfff6df : 0x202133), 7)
    }
  }
}
