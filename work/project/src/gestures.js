import {
  V,
  pi,
  T,
  S,
  C,
  sat,
  lerp,
  sm,
  ease,
  win,
  mix,
  add,
  rot,
  pol,
  bez,
  path,
  cubic,
  spline,
  at,
  mask,
  sweep,
  tube,
  bar,
  oval,
  ball,
  ring,
  strip,
  disc,
  link,
  cog,
  rgb,
  INK,
  MET,
  SEA,
  HARP,
  END,
  ALL,
  DARK,
  WHITE,
  CREAM,
  GREY,
  BLACK,
  RED,
  ORANGE,
  GOLD,
  FRAME,
  RIM,
  SPOKE,
  RUBBER,
  LEATHER,
  STEEL,
  PIN,
  GLOW,
  LENS,
  CORE,
  THROAT,
  FIN,
  HAIR,
  GLASS,
  FOAM,
  PEARL,
} from './loom.js'
import { R, L, bell, edge, span, far, hits, bellTime, defaults } from './scoreboard.js'
export const notes = [50, 57, 62, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88]
export const strike = (time, i, u = 0.46, power = 0.77) => ({
  time,
  i,
  u,
  power,
  damping: 1.85 + 0.055 * i,
  midi: notes[i],
  voice: 'harp',
  pan: u - 0.5,
})
export const passage = [
  [22.41, 3, 0.617, 1],
  [23.25, 4, 0.33],
  [23.67, 6, 0.63],
  [24.09, 5, 0.37],
  [24.5, 2, 0.3],
  [24.72, 4, 0.39],
  [24.96, 7, 0.53],
  [25.4, 8, 0.3],
  [25.67, 6, 0.7],
  [25.91, 4, 0.43],
  [26.21, 3, 0.47],
  [27.13, 2, 0.45],
  [27.46, 4, 0.44],
  [27.79, 5, 0.61],
].map((v) => strike(...v))
export function response(p) {
  let { t, rt } = p
  if (!p.freeMode) p.explode = win(t, 11.46, 12.14, 12.45, 13.52) * 0.49
  else p.explode = p.explode || 0
  let local = p.plucks || [],
    events = passage.filter((e) => t >= e.time && t < e.time + 2.7).map((e) => [t - e.time, e])
  for (let e of local) if (rt >= e.time && rt - e.time < 3) events.push([rt - e.time, e])
  p.vibration = (n, u) => {
    let d = 0
    for (let [a, e] of events) {
      let diff = Math.abs(n - e.i)
      if (diff > 2) continue
      let strength = e.power * (diff === 0 ? 1 : diff === 1 ? 0.246 : 0.097) * Math.exp(-e.damping * a)
      // Two reflected wavefronts on a finite string, with a deliberately slowed modal carrier.
      let wave = (x) => Math.exp(-155 * (Math.abs(x) - a * 1.93) ** 2)
      let w = wave(u - e.u) - wave(u + e.u) - wave(2 - u - e.u) + wave(2 - Math.abs(u - e.u))
      d +=
        strength *
        (0.151 * w + 0.073 * S(pi * u) * S(29 * a) + 0.041 * S(2 * pi * u) * S(51 * a)) *
        sm(u * 14) *
        sm((1 - u) * 14)
    }
    return d
  }
  p.resonance = events.reduce((v, [a, e]) => v + Math.exp(-a * 4) * e.power * S(23 * a), 0)
  p.ripples = (p.splashes || [])
    .map((e) => ({ ...e, age: rt - e.time }))
    .filter((e) => e.age >= 0 && e.age < 2.4)
  if (t >= 17.7 && t <= 20.1) p.ripples.push({ age: t - 17.7, i: 3, u: 0.83, power: 0.97 })
  p.ripple = (n, u) => {
    let v = 0
    for (let e of p.ripples) {
      let r = Math.hypot((n - e.i) * 0.119, (u - e.u) * 1.88),
        d = e.age - r / 2.8
      if (d > 0) v += e.power * 0.184 * Math.exp(-d * 3.4) * S(14 * d) * Math.exp(-0.42 * r)
    }
    return v
  }
  p.offroad = p.lift > 0.01 && t < 9.52 ? 1 : 0
}
export function ricepaper(p) {
  let { t, idx, lift, contacts } = p,
    finalize = ease(t, 6.05, 6.78),
    birth = ease(t, 5.19, 6.13)
  if (p.customInk) {
    birth = 1
    finalize = ease(t, 5.69, 6.31)
  }
  if (!mask(INK) || t >= 28) return
  // Capillarity is specified in seconds since tire passage, not frames since the last paint.
  for (let h of contacts) {
    let s = h.x > 0 ? 1 : -1
    for (let q = 0; q < 4; q++) {
      let trail = path(45, (u) => {
        let x = h.x - u * (s === 1 ? 3.01 : 4.82)
        return V(x, p.ground(x) + 0.016 + 0.012 * S(x * 9 + p.dist * 9 + q) * u, (q - 1) * 0.023)
      })
      mask(INK, 0.64 - q * 0.105)
      tube(
        trail,
        (u) => 0.001 + (0.012 + 0.021 * sm(u * 6)) * (1 - u * 0.92),
        rgb(q === 0 ? 0x141f21 : 0x44463e),
        6,
      )
    }
  }
  if (t < 5.18 || t > 10.04 || birth === 0) return
  let K = 7.22
  let A = V(1.98, 1.565, 0.015),
    B = V(2.67, 3.12, 0.018),
    D = V(3.77, 1.916, 0.03)
  let outline = (u, z = 0) => {
    let v = u * birth,
      x = K * u - idx,
      y = p.ground(x)
    let j = bez(A, B, V(3.38, 2.85, 0.02), D, v)
    if (birth < 1) j.lerp(p.tip, Math.pow(u, 3))
    return mix(j, V(x, y, z), finalize)
  }
  let spine = path(96, (u) => outline(u))
  mask(INK, 1)
  tube(spine, (u) => 0.019 + 0.033 * S(pi * u) ** 0.51 + 0.008 * S(28 * u), rgb(0x243134), 10)
  if (finalize < 1) {
    for (let j = 0; j < 7; j++) {
      let line = spine.map((v, i) =>
        add(v, 0.022 * S(i + j), (0.009 * j - 0.021) * S((pi * i) / 96), 0.023),
      )
      mask(INK, 0.66 - finalize * 0.52)
      tube(line, 0.0065, rgb(j % 2 ? 0x524f42 : 0x172426), 5)
    }
    for (let j = 0; j < 19; j++) {
      let u = (j * 0.618) % 1,
        a = at(spine, u)
      ball(add(a, 0.067 * S(j * 2), 0.135 * C(91 * j), 0.02), 0.016 + 0.017 * C(j) ** 2, DARK, 7)
    }
  }
  if (lift > 0.01) {
    let b = ease(t, 6.13, 6.92),
      rail = ease(t, 6.31, 7.05)
    if (b > 0) {
      const ledge = (u, s, down = 0) => {
        let a = outline(u, 0.56 * s * b)
        a.y -= down * b
        return a
      }
      let under = (u) => 0.195 + 0.898 * (Math.abs(u - 0.5) * 2) ** 3
      let back = path(72, (u) => ledge(u, -1)),
        front = path(72, (u) => ledge(u, 1))
      mask(INK)
      strip(back, front, rgb(0xb5aa8c), V(0, 1, 0))
      let lower = (u, s) => ledge(u, s, under(u))
      strip(
        path(64, (u) => lower(u, 1)),
        path(64, (u) => lower(u, -1)),
        rgb(0x373b39),
        V(0, -1, 0),
      )
      for (let s of [-1, 1]) {
        let top = path(72, (u) => ledge(u, s)),
          base = path(72, (u) => lower(u, s))
        strip(top, base, rgb(0x7f8071))
        tube(base, 0.041, DARK)
        tube(top, 0.041, BLACK)
        tube(
          top.map((v) => add(v, 0, 0.01, 0.027 * s)),
          0.013,
          CREAM,
        )
        for (let j = 0; j < 34; j++) {
          let u = j / 33,
            v = (j + 0.5) / 33
          bar(ledge(u, s, 0.014), lower(Math.min(1, v), s), 0.008, CREAM, 5)
        }
        if (rail > 0) {
          let hi = path(54, (u) => add(ledge(u, s), 0, 0.327 * rail))
          tube(hi, 0.022, LEATHER, 8)
          for (let j = 0; j <= 14; j++) {
            let u = j / 14,
              q = ledge(u, s),
              a = add(q, 0, 0.361 * rail)
            bar(q, a, 0.027, GREY)
            ball(a, 0.041, j % 4 ? CREAM : RED)
          }
        }
      }
    }
    if (p.offroad) {
      for (let s of [-1, 1]) {
        let x = s < 0 ? -idx : K - idx
        bar(V(x, -0.034), V(x + s * 20, -0.034), 0.034, DARK)
      }
    }
  }
}
export function water(p) {
  let { rt, t, fan, body } = p
  if (!mask(SEA)) return
  let side = C(p.look) > 0 ? 1 : -1,
    panic = p.ripples.reduce((a, e) => a + win(e.age, 0.051, 0.39, 0.48, 1.46), 0)
  // Fish inhabit an inner, camera-facing layer of the refractive body. Project to the near shell.
  for (let i = 0; i < 11; i++) {
    let u = i / 11,
      a = rt * 1.33 + i * 2.39
    let x = 0.103 + 0.73 * S(a * 0.59) + 0.116 * S(3 * a),
      y = -0.19 + 0.197 * S(a * 1.4 + i) + 0.04 * x + 0.118 * panic * S(i * 4)
    let z = 0.633 * Math.sqrt(Math.max(0.019, 1 - (x / 1.206) ** 2 - (y / 0.653) ** 2)) + 0.038
    let o = add(body, x, y, z * side),
      d = C(0.59 * a + panic * 1.47),
      sc = 0.057 + 0.039 * (0.5 + 0.5 * S(i * 5))
    let c = i % 3 ? rgb(0x064c69) : rgb(0xffaf55)
    mask(SEA, 0.88)
    oval(o, sc * (0.5 + 0.5 * Math.abs(d)), sc * 0.413, 0.021, c, 0.19 * S(a), 12, 7)
    let root = add(o, -d * sc * 0.64, 0)
    strip([root, add(o, -d * sc * 1.49, sc * 0.54)], [root, add(o, -d * sc * 1.49, -sc * 0.54)], c)
    ball(add(o, d * sc * 0.414, sc * 0.097, 0.021 * side), 0.009, FOAM, 6)
  }
  for (let i = 0; i < 43; i++) {
    let u = (i * 0.8347 + rt * 0.209) % 1,
      y = -0.54 + u * 0.97,
      x = 0.986 * S(i * 38.14) + 0.033 * S(rt * 5 + i)
    let q = 1 - (x * x) / 1.45 - (y * y) / 0.418
    if (q <= 0) continue
    let a = add(body, x, y, (0.63 * Math.sqrt(q) + 0.048) * side),
      rad = 0.009 + 0.023 * C(47 * i) ** 2
    mask(SEA, 0.68)
    ring(a, rad, 0.004, FOAM, 13, 4)
    ball(add(a, -0.36 * rad, 0.5 * rad), 0.005, PEARL, 6)
  }
  let edge = p.wing[1].feathers
  if (fan > 0.05) {
    for (let j = 0; j < 12; j++) {
      let a = edge[j].spine,
        b = edge[j + 1].spine
      let tear = 1 - ease(t, 18.47 + j * 0.043, 18.97 + j * 0.04)
      if (p.freeMode && p.steady) tear = 0.93
      let flow = (u, k) => {
        let v = u * (0.24 + 0.76 * tear),
          s = at(k ? b : a, v)
        return add(
          s,
          0.193 * win(t, 17.55, 18.06, 18.22, 18.73) * S(pi * u),
          -0.043 * S(pi * v) + p.ripple(j + k, v),
          0,
        )
      }
      mask(SEA, 0.53)
      let aa = path(24, (u) => flow(u, 0)),
        bb = path(24, (u) => flow(u, 1))
      strip(aa, bb, rgb(j % 2 ? 0x5ae5e0 : 0x92f8e5))
      if (tear < 0.975)
        tube(cubic(aa[24], add(aa[24], 0, -0.094), add(bb[24], 0, -0.067), bb[24], 8), 0.012, FOAM, 6)
    }
  }
  let hits = p.ripples.filter((e) => e.age >= 0)
  if (t > 18.46 && t < 21.73) hits.push({ age: t - 18.46, i: 3, u: 0.9, power: 1, automatic: true })
  for (let ev of hits) {
    let base = ev.point ? V(...ev.point) : at(edge[ev.i].spine, ev.u)
    if (ev.automatic) base = V(-2.39, 3.431, 2.19)
    for (let i = 0; i < 19; i++) {
      let dt = ev.age - 0.027 * i
      if (dt < 0 || dt > 1.63) continue
      let q = sat(dt / 0.964),
        target = pol(V(-L, R), R, 1.22 + 0.68 * S(i * 8.18), 0.028)
      let o = mix(base, target, q)
      o.y += (0.85 + 0.35 * C(7 * i)) * 4 * q * (1 - q)
      o.x += 0.49 * S(i * 6.82) * S(pi * q)
      let rad = (0.024 + 0.035 * (0.5 + 0.5 * S(18 * i))) * ev.power
      mask(SEA, 1)
      if (q < 1) {
        oval(o, rad, 0.042 + rad * 0.95, rad, GLASS, 0.32 * S(i), 10, 6)
        ball(add(o, -rad * 0.31, rad * 0.31, 0.8 * rad), rad * 0.38, FOAM, 7)
      } else {
        let u = sat((dt - 0.964) / 0.63),
          v = pol(V(-L, R), R + 0.169 * S(pi * u), 1.22 + 0.68 * S(i * 8.18) + u * 2.87, 0.084)
        ball(v, rad * (1 - u), FOAM, 7)
        if (i % 5 === 0) {
          mask(SEA, 0.78 * (1 - u))
          ring(v, 0.031 + u * 0.134, 0.008, FOAM, 20, 5)
        }
      }
    }
  }
}
export function musicDetail(p) {
  if (!mask(HARP)) return
  let t = p.t
  if (t > 21.59 && t < 22.43) {
    let u = ease(t, 21.63, 22.41),
      a = at(p.red, 0.617),
      q = add(a, -0.16 * (1 - u), 1.08 * (1 - u), 0)
    oval(q, 0.062, 0.091, 0.062, GLASS, 0, 20, 12)
    ball(add(q, -0.022, 0.038, 0.048), 0.019, PEARL)
  }
  let all = [...passage.map((e) => [t - e.time, e]), ...(p.plucks || []).map((e) => [p.rt - e.time, e])]
  for (let [age, e] of all) {
    if (age < 0 || age > 1.08) continue
    let q = p.wing[1].feathers[e.i].spine
    for (let s of [-1, 1]) {
      let u = (e.u + age * 1.93 * s + 4) % 2
      u = u > 1 ? 2 - u : u
      let a = at(e.i === 3 ? p.red : q, u),
        v = add(a, 0, p.vibration(e.i, u), 0.088)
      mask(HARP, 0.96 * (1 - age / 1.08))
      ball(v, 0.039 * e.power, GLOW, 10)
      ring(v, 0.041 + age * 0.13, 0.006, CREAM, 21, 4)
    }
  }
}
