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
import { ricepaper, water, response, musicDetail } from './gestures.js'
export function scene(p) {
  response(p)
  let { t, rt } = p
  p.shift = [0, 0, 0]
  p.take = [0, 0, 0]
  p.pin = [0, 0, 0]
  p.zipper = [1, 1, 1]
  if (t > 29) {
    let y = p.project(V(0, 0), false),
      k = ease(t, 30.27, 32.57),
      q = p.project(p.tip),
      x = p.project(V(edge, 0), false).x
    p.cent[2] = lerp(0.59, 1 - q.y, k)
    p.cuts[2] = lerp(defaults[2], p.project(V(3.735, 0), false).x, k)
    p.bend[2] = k * (q.x - p.cuts[2])
    p.shift[2] = k * (x - p.cuts[2])
    for (let i = 0; i < 3; i++) {
      let a = [35.27, 34.35, 33.04][i],
        b = [36.29, 35.38, 33.56][i]
      p.take[i] = ease(t, a, b)
      p.pin[i] = ease(t, a - (i === 2 ? 1.09 : 0.14), a + (i === 2 ? 0 : 0.36))
      p.zipper[i] = 1 - ease(t, a - 0.09, a + (b - a) * 0.91)
    }
    p.closing = ease(t, 34.85, 36.53)
    if (t > 36.52) p.closing = 1
  } else if (t > 26.97) {
    for (let i = 0; i < 3; i++) {
      let elapsed = t - 27.13 - i * 0.33
      if (elapsed > 0) {
        p.cent[i] = 0.6 - i * 0.044
        p.bend[i] = 0.036 * S(29 * elapsed) * Math.exp(-4.4 * elapsed)
      }
    }
  }
}
export function boundary(p, i, y) {
  let h = p.cent[i],
    d = Math.abs(h - y),
    q = Math.max(0, 1 - d / (y > h ? 1 - h : h))
  return p.cuts[i] + p.bend[i] * q * Math.exp(-d * 2.5) + p.shift[i] * sat((h - y) / (h - 0.184))
}
function screenPoint(p, i, y) {
  let x = boundary(p, i, y)
  return V((x - 0.5) * p.w, ((y - 0.5) * p.w * 9) / 16, -32).applyMatrix4(p.cam.matrixWorld)
}
function songBridge(p) {
  let { t, rt, D, gap: g } = p,
    H = (p.w * 9) / 16,
    y0 = p.y - H / 2
  let road = (j, u) => {
    let x = g + ((j + u) * span) / 3
    return V(x, p.ground(x), 0)
  }
  const warm = [0xffdc76, 0x8bfff7, 0xff9d86].map(rgb)
  function joint(a, i, scale = 1) {
    let col = warm[Math.min(i, 2)]
    ball(a, 0.064 * scale, rgb(0xba6c36))
    ring(a, 0.058 * scale, 0.014 * scale, rgb(0xffedab), 20, 6)
    disc(add(a, 0, 0, 0.065 * scale), 0.032 * scale, 0.014, col, 12)
  }
  for (let j = 0; j < 3; j++) {
    let i = 2 - j,
      b = p.take[i],
      pin = p.pin[i],
      wire,
      from = road(j, 0),
      to = road(j, 1)
    let yMin = lerp(0, -y0 / H, pin)
    let lo = screenPoint(p, i, yMin)
    lo.z = 0
    let hi = screenPoint(p, i, 1)
    hi.z = 0
    if (j === 0) {
      let mouth = p.global(p.tip),
        h = p.cent[i],
        catching = ease(t, 31.4, 32.57)
      let grip = screenPoint(p, i, h)
      grip.z = 0
      grip.lerp(mouth, catching)
      let toss = ease(t, 33.56, 34.52)
      from = lo.lerp(from, catching)
      if (t <= 33.56) {
        let lower = path(44, (u) => {
          let q = screenPoint(p, i, lerp(yMin, h, u))
          q.z = 0
          return q.lerp(grip, Math.pow(u, 16) * catching)
        })
        let upper = path(35, (u) => {
          let q = screenPoint(p, i, lerp(h, 1, u * (1 - b)))
          q.z = 0
          q.x += 0.46 * S(pi * u * 0.87) * S(pi * b)
          return q.lerp(grip, Math.pow(1 - u, 9) * catching)
        })
        wire = lower.concat(upper.slice(1))
        if (t > 32.17) joint(upper[35], 0, 0.82)
      } else if (t < 34.52) {
        let free = mouth.clone().lerp(to, toss)
        free.x += 1.19 * S(pi * toss)
        free.y += 0.66 * S(pi * toss)
        wire = path(60, (u) =>
          mix(from, free, u).add(V(-0.32 * S(pi * u) * (1 - toss), -0.41 * S(pi * u) * S(toss * pi), 0)),
        )
      } else wire = path(64, (u) => road(j, u))
    } else if (b < 1) {
      let latch = ease(t, j === 1 ? 34.4 : 35.31, j === 1 ? 34.94 : 35.83)
      let tail = lo.clone().lerp(from, latch)
      let lead = hi.clone().lerp(to, b)
      lead.y += 1.1 * S(pi * b)
      wire = path(65, (u) =>
        mix(tail, lead, u).add(
          V(-0.78 * S(pi * u) * S(pi * b), (0.77 - 1.44 * b) * S(pi * u) * S(pi * b), 0),
        ),
      )
    } else wire = path(64, (u) => road(j, u))
    let k = j === 0 ? ease(t, 31.2, 33.88) : sat(b * 2.85)
    let join = wire[wire.length - 1],
      width = lerp(0.0084, 0.025, k)
    mask(ALL, 1)
    tube(wire, width, warm[j], 9)
    if (k > 0.01) {
      tube(
        wire.map((v) => add(v, 0, 0.005, 0.026)),
        0.009,
        rgb(0xfff5ce),
        6,
      )
      joint(join, j, k)
    }
    if (pin > 0.01) joint(wire[0], j, 0.96 * pin)
    mask(ALL, 0.082 + 0.061 * k)
    tube(wire, width * 2.4, warm[j], 8)
    if (t > 36.35 && D < 9.35) {
      for (let k = 1; k < 13; k++) {
        let u = k / 13,
          x = road(j, u)
        if (j === 0) {
          mask(ALL, 0.73)
          bar(add(x, -0.061, -0.034), add(x, 0.058, -0.032), 0.005, rgb(0x432133), 5)
        }
        if (j === 1) {
          let dy = (0.019 + 0.036 * S(pi * u)) * C(rt * 3.94 + 12 * k)
          mask(ALL, 0.81)
          ball(add(x, 0, -0.032 - Math.abs(dy)), 0.013 + 0.008 * S(k) ** 2, FOAM, 7)
        }
        if (j === 2) {
          mask(ALL, 0.73)
          ball(add(x, 0, 0.041 * S(rt * 4 + k)), 0.0095, GLOW, 6)
        }
      }
    }
    let dt = t - hits[j]
    if (dt > 0 && dt < 1.47) {
      let u = sat(dt * 1.54),
        a = 1 - u
      mask(ALL, 0.86 * a)
      let point = road(j, 0.24)
      for (let z of [-1, 1]) {
        let v = path(27, (x) => {
          let f = 0.24 + z * u * 0.97 + (x - 0.5) * 0.28
          return add(
            road(j, sat(f)),
            0,
            0.147 * S(pi * x) * a * S(pi * 4 * x - 12 * dt) * S(pi * sat(f)),
            0.043,
          )
        })
        tube(v, 0.017, warm[j], 6)
      }
      for (let n = 0; n < 10; n++) {
        let r = n * 2.4,
          pr = (0.33 + 0.19 * S(n)) * u
        let v = add(point, C(r) * pr, S(r) * pr + 0.42 * u - 0.29 * u * u, 0.06)
        ball(v, 0.005 + 0.025 * a, n % 3 ? warm[j] : FOAM, 7)
      }
    }
  }
  mask(ALL)
  for (let x of [g, g + span]) {
    let d = x === g ? -1 : 1
    if (x > 10 || x < -10) continue
    for (let z of [-0.42, 0.42]) {
      bar(V(x, -0.61, z), V(x, 0, z), 0.038, rgb(0xd6975a))
      ball(V(x, 0.004, z), 0.051, rgb(0xffdd92))
      for (let i = 0; i < 3; i++)
        bar(
          V(x, -0.15 - i * 0.123, z),
          V(x + d * (0.27 + i * 0.47), -0.15 - i * 0.123, z),
          0.014,
          rgb(0x583d43),
        )
    }
    let A = V(x, -0.052, 0),
      B = add(A, 13 * d)
    bar(A, B, 0.051, rgb(0x2c2331))
    bar(add(A, 0, 0.042), add(B, 0, 0.042), 0.015, rgb(0xffcf79))
  }
  if (t > 36.91 && t < 41.53) {
    for (let c of p.contacts) {
      if (c.x < g || c.x > g + span) continue
      let pos = add(c, 0, 0.008, 0.069)
      mask(ALL, 1)
      oval(pos, 0.073, 0.018, 0.013, rgb(0xfff2b5), 0, 16, 6)
      mask(ALL, 0.21)
      oval(add(pos, 0, 0, -0.003), 0.127, 0.046, 0.012, rgb(0xffbe82), 0, 16, 6)
    }
  }
  if (t > bellTime) {
    let dt = t - bellTime
    for (let i = 0; i < 3; i++) {
      let u = sat((dt - i * 0.13) * 1.21)
      if (u > 0 && u < 1) {
        mask(ALL, 0.94 * (1 - u))
        ring(p.global(bell), 0.13 + 0.53 * u, 0.012, rgb(0xffe9ad), 34, 5, 0.06, 2.85)
      }
    }
  }
}
export function after(p) {
  water(p)
  musicDetail(p)
}
function atmosphere(p) {
  const { t, rt, ground, contacts, rolling, dist } = p
  for (let c of contacts) {
    if (t < 30.25 || c.x <= p.gap || c.x >= p.gap + span) {
      mask(ALL, 0.19)
      oval(add(c, 0, -0.002), 0.276, 0.009, 0.091, rgb(0x10101b), 0, 18, 6)
    }
  }
  if (t > 29.71) return
  for (let i = 0; i < 17; i++) {
    let z = -1.08 - (i % 5) * 0.397,
      x = 8 - ((i * 7.119 + dist * (0.42 + 0.18 * (i % 4))) % 16),
      y = 0.3 + ((i * 1.399) % 4.35)
    let a = V(x, y + 0.061 * S(rt * 2 + i), z)
    mask(INK, 0.26)
    bar(a, add(a, -0.12 - (i % 4) * 0.113, -0.011), 0.003, rgb(0x6a5038), 5)
    mask(MET | HARP, 0.6)
    ball(a, 0.004 + 0.009 * (0.5 + 0.5 * C(rt * 2 + i)), GLOW, 7)
    mask(SEA, 0.51)
    ring(add(a, 0, 0.14 * S(rt + i)), 0.024 + 0.011 * S(i * 7), 0.003, FOAM, 11, 4)
  }
}
export function fx(p) {
  let t = p.t
  atmosphere(p)
  if (p.manualOrbit && p.lift <= 0.01) {
    p.offroad = 1
    for (let [bit, col] of [
      [INK, 0x2c3435],
      [MET, 0xe3aa69],
      [SEA, 0xbbf6f0],
      [HARP, 0xd5b6fd],
    ]) {
      if (!mask(bit, 0.93)) continue
      bar(V(-24, -0.015), V(24, -0.015), 0.015, rgb(col), 8)
      mask(bit, 0.38)
      for (let i = 0; i < 42; i++) {
        let x = i * 0.55 - 11.38 - (p.dist % 0.55)
        bar(V(x, -0.069, 0.037), V(x + 0.334, -0.069, 0.037), 0.009, rgb(col), 6)
      }
    }
  }
  ricepaper(p)
  if (t > 30.22) songBridge(p)
  else {
    for (let i = 0; i < 3; i++) {
      let u = p.cuts[i]
      if (u <= 0 || u >= 1) continue
      let pts = path(80, (y) => screenPoint(p, i, y))
      mask(ALL, 0.96)
      tube(pts, p.w * 0.0007, rgb(0xffe6b9), 7)
      let h = (0.14 + p.rt * 0.23 + i * 0.371) % 1
      mask(ALL, 0.86)
      tube(
        path(11, (y) => screenPoint(p, i, sat(h + 0.05 * y))),
        (v) => p.w * (0.00069 + 0.00069 * S(pi * v)),
        rgb(0xfffef1),
        6,
      )
    }
  }
}
