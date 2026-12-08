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
import { crank } from './scoreboard.js'
const ribbon = (p, w, k, n = 12) =>
  sweep(
    p,
    (u) => w * Math.pow(Math.max(0.00002, S(pi * (u * 0.958 + 0.042))), 0.68) * (1 - 0.47 * u),
    (u) => w * 0.34 * (1 - u) + 0.002,
    k,
    n,
  )
const flesh = INK | SEA | END
function lattice(ps, width, depth, n, k, shape = 0) {
  let N = ps.length
  for (let j = 0; j < n; j++) {
    let l = path(N - 1, (u, i) => {
      let p = ps[i],
        a = ps[Math.max(0, i - 1)],
        b = ps[Math.min(i + 1, N - 1)],
        ang = (j * T) / n + u * shape
      let t = Math.atan2(b.y - a.y, b.x - a.x),
        r = width(u) * C(ang)
      return add(p, -r * S(t), r * C(t), depth(u) * S(ang))
    })
    tube(l, j % 4 === 0 ? 0.009 : 0.0058, j % 5 ? k : CREAM, 5)
  }
}
function plumage(p) {
  let B = p.body,
    { t, rt } = p
  for (let side of p.wing) {
    let { s, feathers, root, wrist, spread } = side
    for (let f of feathers) {
      let { i, u, k, start, end, spine } = f,
        scarlet = i === 3 && s > 0,
        width = 0.149 - 0.057 * u + 0.049 * k
      let high = i === 3 ? 0.147 : i * 0.002
      let layer = (j, d = 0) => add(j, 0, d, s * high)
      let line = spine.map((j) => layer(j)),
        crest = line.map((a, i) => add(a, 0, 0, s * (0.051 * (1 - i / 24) + 0.005)))
      if (scarlet) {
        p.red = line
        p.redTip = line[24]
      }
      let shade = scarlet ? RED : i < 2 ? GREY : i < 8 ? (i % 2 ? BLACK : DARK) : i % 2 ? CREAM : GREY
      if (mask(INK | END)) {
        ribbon(line, width, shade)
        tube(crest, (u) => 0.0105 * (1 - u) + 0.001, scarlet ? ORANGE : i < 8 ? GREY : WHITE, 5)
        for (let j = 0; j < 6; j++) {
          let a = 0.16 + j * 0.109,
            b = a + 0.118
          let e = add(at(crest, b), 0, -width * 0.62 * (1 - b * 0.5), s * -0.007)
          tube([at(crest, a), e], 0.0036, scarlet ? ORANGE : i < 8 ? GREY : WHITE, 4)
        }
      }
      if (mask(MET)) {
        let fall = p.explode || 0
        let slab = line.map((v, j) =>
          add(v, -0.26 * fall, 0.24 * fall * (5 - i) * 0.42, s * fall * (0.64 + u * 0.87)),
        )
        ribbon(slab, width * 0.84, scarlet ? RED : i % 3 ? WHITE : GREY, 8)
        let keel = slab.map((a, j) =>
          add(a, 0, 0.031 * S((j * pi) / 24), s * (0.05 * (1 - j / 24) + 0.005)),
        )
        tube(keel, 0.009, scarlet ? ORANGE : GOLD, 6)
        ball(add(slab[1], 0, 0, 0.059 * s), 0.029, PIN)
      }
      if (mask(SEA)) {
        let line2 = line.map((a, j) => {
          let v = j / 24
          return add(
            a,
            0,
            0.043 * S(v * 5.6 - rt * 4 + u * 2) * v * (1 - v) * 4 + (p.ripple?.(i, v) || 0),
            0,
          )
        })
        ribbon(line2, width * 0.96, scarlet ? RED : GLASS)
        tube(
          line2.map((a, j) => add(a, 0, 0.056 * S((pi * j) / 24), 0.057 * s * (1 - j / 24))),
          (v) => 0.004 + 0.008 * S(v * pi),
          scarlet ? ORANGE : FOAM,
          5,
        )
      }
      if (mask(HARP)) {
        let ring = path(48, (v) => {
          let q = at(line, v)
          return add(q, 0, (p.vibration?.(i, v) || 0) * (s < 0 ? 0.3 : 1), 0)
        })
        let tone = scarlet ? RED : i % 3 ? WHITE : GOLD
        tube(ring, scarlet ? 0.023 : 0.0108, tone, 7)
        tube(
          ring.map((a, j) => add(a, 0, 0.065 * S((pi * j) / 48), s * 0.016)),
          0.0047,
          scarlet ? RED : GREY,
          5,
        )
        ball(ring[0], 0.028, GOLD)
        ball(ring[48], 0.018, scarlet ? RED : WHITE)
        if (i === 12 || i === 0)
          tube(
            ring.map((a, j) => add(a, 0, (i === 0 ? 0.078 : -0.078) * S((pi * j) / 48), 0)),
            0.012,
            CREAM,
            6,
          )
      }
    }
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 8 - j; i++) {
        let u = i / (7 - j),
          h = j * 0.158
        let A = add(root, -0.117 * u - 0.234 * j, 0.064 - 0.228 * u - h, s * (0.154 + 0.091 * S(pi * u)))
        let F = feathers[Math.round(12 * u)]
        let E = add(
          at(F.spine, 0.17 + 0.18 * (2 - j) - u * 0.13),
          0.085 * j,
          0.015 - 0.02 * j,
          s * (0.138 + 0.059 * j),
        )
        let q = cubic(
          A,
          add(mix(A, E, 0.43), -0.05, 0.11 + 0.093 * spread, s * 0.142),
          add(mix(A, E, 0.86), 0, -0.03, s * 0.072),
          E,
          14,
        )
        if (mask(flesh)) {
          ribbon(q, 0.158 - 0.018 * j, (i + j) % 4 === 0 ? CREAM : j === 2 ? CREAM : WHITE)
          let a = q.map((p, k) => add(p, 0, 0.002, s * (0.047 * (1 - k / 14))))
          tube(a, (v) => 0.007 * (1 - v) + 0.001, CREAM, 5)
        }
        if (mask(MET) && j < 2) {
          let cut = q
            .slice(4)
            .map((v, k) =>
              add(
                v,
                -0.43 * (p.explode || 0),
                0.149 * (p.explode || 0) * (3 - i),
                s * (p.explode || 0) * 1.1,
              ),
            )
          ribbon(cut, 0.127, j ? GREY : WHITE, 8)
          tube(
            cut.map((v, k) => add(v, 0, 0, 0.04 * s * (1 - k / 10))),
            0.007,
            GOLD,
            5,
          )
        }
        if (mask(HARP) && j === 0) tube(q, 0.009, i % 2 ? CREAM : GREY, 5)
      }
    if (mask(HARP | MET)) {
      let a = feathers.map((f) => f.start),
        b = feathers.map((f) => f.end)
      tube(a, 0.025, GOLD, 8)
      tube(b, 0.011, GOLD, 6)
      link(root, wrist, 0.043, STEEL)
    }
    if (mask(MET)) {
      let loc = add(root, 0, 0, s * 0.305),
        q = add(wrist, 0, 0, s * 0.244)
      link(loc, q, 0.059, GOLD)
      link(add(loc, -0.125, -0.124), add(q, -0.15, -0.106), 0.027, STEEL)
      disc(q, 0.111, 0.171, LEATHER)
      cog(add(q, 0, 0, s * 0.11), 12, 0.099, p.pedal * 3)
    }
  }
}
function mechanism(p) {
  const b = p.body,
    X = p.explode || 0
  let c = add(b, 0.44, -0.122, 0.024),
    q = add(c, -0.465, 0.187),
    r = add(q, -0.391, -0.078)
  let a = p.pedal * 1.583
  for (let side of [-1, 1]) {
    let z = side * (0.245 + X * 0.45)
    let rim = path(69, (u) =>
      add(b, 0.085 + 1.159 * C(u * T), 0.008 + 0.611 * S(u * T) + 0.071 * C(u * T), z),
    )
    tube(rim, 0.046, GOLD)
    tube(
      rim.map((v) => add(v, 0, 0.058, 0)),
      0.013,
      STEEL,
    )
    for (let j = 0; j < 7; j++) {
      let v = rim[j * 9]
      bar(add(v, 0, 0, -z), add(v, 0, 0, z), 0.021, STEEL, 7)
      ball(v, 0.045, PIN)
    }
  }
  let A = add(c, 0, 0, X * 0.715 + 1.021),
    Q = add(q, 0, 0, -X * 0.42 + 1.021),
    F = add(r, 0, 0, X * 0.4 + 1.021)
  cog(A, 24, 0.301, a, GOLD)
  cog(Q, 16, 0.2, Math.atan2(0.187, -0.465) * 2.5 - a * 1.5 + pi / 16, STEEL)
  cog(F, 16, 0.2, a * 1.5 + 0.23, ORANGE)
  // Slender drive from bottom bracket through eccentric to wing rocker.
  let base = pol(add(crank, 0, 0, 0.188), 0.192, p.pedal)
  let top = pol(add(A, 0, 0, 0.087), 0.186, a)
  link(base, top, 0.026, STEEL)
  link(top, add(p.wing[1].root, 0, 0, 0.26), 0.038, GOLD)
  for (let pair of [A, Q, F]) {
    bar(add(pair, 0, 0, -0.6 - X * 0.64), add(pair, 0, 0, 0.13), 0.035, STEEL, 9)
    disc(add(pair, 0, 0, 0.131), 0.055, 0.038, PIN)
  }
  let spring = path(48, (u) =>
    add(q, -0.26 + 0.79 * u, -0.488 + 0.075 * S(u * 3 * pi + a) * S(pi * u) ** 2, 0.41 + X * 0.56),
  )
  tube(spring, 0.016, ORANGE)
  ball(spring[0], 0.032, GOLD)
  ball(spring[48], 0.032, GOLD)
}
export function bird(p) {
  const b = p.body,
    N = p.neck,
    H = p.head,
    M = p.muzzle,
    t = p.t,
    rt = p.rt
  if (mask(flesh)) {
    oval(b, 1.238, 0.668, 0.625, WHITE, 0.102, 46, 26)
    oval(add(b, 0.235, -0.033), 0.962, 0.604, 0.602, CREAM, 0.181, 32, 20)
    for (let j = 0; j < 7; j++) {
      let s = j / 6,
        r = add(b, -0.67, 0.035, (s - 0.5) * 0.7)
      ribbon(
        cubic(
          r,
          add(r, -0.82, -0.21),
          add(r, -1.28, 0.107),
          add(r, -1.76 - 0.28 * S(s * pi), -0.096 + 0.12 * s),
          13,
        ),
        0.174,
        j % 2 ? BLACK : GREY,
      )
    }
  }
  if (mask(MET)) mechanism(p)
  const width = (u) => 0.183 + 0.231 * (1 - u) ** 2 + 0.069 * sm((u - 0.7) * 4)
  const depth = (u) => width(u) * 1.12
  if (mask(HARP)) {
    let ps = path(41, (u) => add(b, (u - 0.5) * 2.51, 0.125 * (u - 0.5), 0))
    lattice(
      ps,
      (u) => 0.667 * S(pi * u) ** 0.56,
      (u) => 0.64 * S(pi * u) ** 0.56,
      21,
      GREY,
      0.66,
    )
    lattice(N, width, depth, 14, CREAM, 1.17)
  }
  if (mask(flesh)) {
    sweep(N, width, depth, WHITE, 27)
    for (let s of [-1, 1])
      for (let j = 0; j < 7; j++) {
        let q = path(19, (u) => {
          let f = 0.17 + u * 0.762,
            v = at(N, f),
            q = at(N, f + 0.005)
              .sub(v)
              .normalize(),
            a = 1 + 0.247 * j + 0.22 * S(f * 5)
          return add(v, -q.y * width(f) * C(a), q.x * width(f) * C(a), depth(f) * S(a) * s)
        })
        tube(q, (u) => 0.001 + 0.0065 * S(pi * u), j % 3 ? CREAM : GREY, 5)
      }
  }
  if (mask(MET)) {
    sweep(
      N,
      (u) => width(u) * 0.62,
      (u) => depth(u) * 0.62,
      DARK,
      14,
    )
    for (let i = 0; i < 15; i++) {
      let a = i / 15,
        q = path(5, (u) => at(N, Math.min(1, a + u * 0.062)))
      sweep(
        q,
        (u) => width(a) * (0.89 + 0.092 * S(u * pi)),
        (u) => depth(a) * (0.89 + 0.092 * S(u * pi)),
        i % 3 ? WHITE : STEEL,
        13,
      )
      disc(add(q[3], 0, 0, depth(a)), 0.032, 0.023, GOLD, 10)
    }
  }
  plumage(p)
  // The skull, crown and gular pouch share the same bill basis, including during the glance.
  if (mask(flesh | MET)) {
    oval(H, 0.406, 0.323, 0.305, WHITE, p.angle, 36, 22)
    oval(M(-0.147, -0.072), 0.322, 0.292, 0.274, WHITE, p.angle, 30, 18)
  }
  if (mask(HARP)) {
    let points = path(30, (u) => M(-0.445 + u * 0.86, 0.025 * S(pi * u)))
    lattice(
      points,
      (u) => 0.315 * S(pi * u) ** 0.55,
      (u) => 0.307 * S(pi * u) ** 0.55,
      15,
      CREAM,
      0.4,
    )
  }
  for (let j = 0; j < 11; j++) {
    let u = j / 10,
      r = M(-0.139, 0.205, (u - 0.5) * 0.319),
      q = M(-0.58 - 0.193 * S(u * pi), 0.092 - 0.127 * u + 0.027 * S(rt * 4 - u * 3), (u - 0.5) * 0.263)
    let plume = cubic(r, M(-0.374, 0.355, (u - 0.5) * 0.361), M(-0.47, 0.157, (u - 0.5) * 0.291), q, 11)
    if (mask(flesh | MET)) ribbon(plume, 0.066, j % 4 ? WHITE : CREAM, 8)
    if (mask(HARP) && j % 2 === 0) tube(plume, 0.009, CREAM, 6)
  }
  let stress = 0.026 * S(rt * 4.7 - 0.73) + 0.017 * S(p.pedal * 2 - 1.3) + 0.026 * (p.resonance || 0)
  let jaw = (u) => (0.06 + 0.35 * (1 - u) ** 0.78 + stress) * S(pi * u) ** 0.68
  let lower = (u) => -0.065 - jaw(u) - 0.056 * (1 - u)
  let upper = (u) => 0.075 + 0.023 * S(pi * u) - 0.053 * u
  let gap = (p.gape || 0) + 0.043 * win(t, 32.13, 32.5, 32.64, 32.9)
  let bill = path(39, (u) => M(0.15 + 2.459 * u, upper(u) * 0.43 + 0.04 * (1 - u)))
  if (mask(flesh | MET)) {
    sweep(
      bill,
      (u) => 0.019 + 0.079 * (1 - u) ** 0.67 + 0.021 * sm((u - 0.915) * 14),
      (u) => 0.042 + 0.148 * (1 - u) ** 0.71,
      GOLD,
      20,
    )
  }
  if (mask(flesh)) {
    let sack = path(37, (u) => M(0.115 + 2.461 * u, -0.049 + lower(u) * 0.51 - gap * (1 - u)))
    sweep(
      sack,
      (u) => 0.016 + jaw(u) * 0.48 + 0.04 * (1 - u),
      (u) => 0.013 + 0.171 * S(pi * u) ** 0.5 + 0.071 * (1 - u),
      THROAT,
      25,
    )
  }
  for (let s of [-1, 1]) {
    let side = path(35, (u) =>
      M(0.153 + 2.424 * u, -0.035 - gap * u, s * (0.043 + 0.161 * (1 - u) ** 0.72)),
    )
    let L = path(35, (u) => M(0.155 + 2.427 * u, lower(u) - gap * u, s * (0.016 + 0.093 * (1 - u))))
    let U = path(35, (u) => M(0.146 + 2.462 * u, upper(u) + 0.084 * (1 - u), s * (0.034 + 0.132 * (1 - u))))
    mask(ALL)
    tube(side, 0.014, BLACK, 7)
    tube(L, 0.012, ORANGE, 7)
    tube(U, 0.011, CREAM, 7)
    if (mask(INK | SEA | END)) {
      for (let j = 1; j <= 4; j++) {
        let q = path(28, (u) =>
          M(
            0.185 + 2.269 * u,
            lower(u) * (0.27 + j * 0.116) - gap * u,
            s * (0.033 + 0.19 * S(pi * u) ** 0.57 + 0.081 * (1 - u)) * (1 - 0.033 * j),
          ),
        )
        tube(q, (u) => 0.001 + 0.005 * S(pi * u), j === 4 ? ORANGE : GOLD, 5)
      }
    }
    if (mask(MET | HARP)) {
      for (let j = 0; j < 25; j++) {
        let u = (j + 0.3) / 25
        let q = at(L, u),
          d = at(side, u)
        bar(q, d, 0.006 + (j % 4) * 0.001, j % 4 ? WHITE : GOLD, 5)
        if (j % 4 === 1) {
          ball(q, 0.018, PIN, 7)
          bar(d, at(U, u), 0.009, STEEL)
        }
      }
      tube(L, 0.019, GOLD)
      tube(side, 0.019, STEEL)
    }
    mask(ALL)
    let ep = M(0.094, 0.091, s * 0.283)
    oval(M(0.127, 0.066, s * 0.252), 0.213, 0.142, 0.059, ORANGE, p.angle + 0.113, 24, 14)
    oval(ep, 0.109, 0.109, 0.039, DARK, 0, 26, 13)
    let iris = M(0.094, 0.091, s * 0.318)
    disc(iris, 0.084, 0.026, LENS, 28)
    ring(iris, 0.086, 0.008, GOLD, 36, 6)
    let blink =
      0.984 *
      Math.max(
        p.freeMode ? win(rt % 4.41, 3.96, 4.028, 4.059, 4.133) : 0,
        ...[2.34, 5.18, 11.84, 17.51, 26.44, 31.69, 34.52, 40.96, 43.45, 44.47].map((k) =>
          win(t, k - 0.074, k, k + 0.012, k + 0.103),
        ),
      )
    let pupil = M(
      0.117 - 0.055 * win(t, 0.25, 0.57, 1.23, 2.13) - 0.036 * p.peck,
      0.084 - 0.029 * p.inspect + 0.014 * S(rt * 3.47),
      s * 0.346,
    )
    oval(pupil, 0.051, 0.055, 0.019, BLACK, 0, 20, 12)
    ball(add(pupil, 0.018, 0.024, 0.018 * s), 0.016, PEARL, 9)
    if (blink > 0.01)
      oval(M(0.092, 0.091 + (1 - blink) * 0.097, s * 0.371), 0.108, 0.112 * blink, 0.017, CREAM, 0, 18, 8)
    tube(
      cubic(
        M(-0.02, 0.186, 0.284 * s),
        M(0.02, 0.225, 0.315 * s),
        M(0.143, 0.204, 0.294 * s),
        M(0.224, 0.17, 0.255 * s),
        12,
      ),
      (u) => 0.011 + 0.009 * S(pi * u),
      DARK,
      7,
    )
    oval(M(0.413, 0.079, s * 0.167), 0.073, 0.017, 0.014, LEATHER, p.angle, 14, 7)
    if (mask(MET)) {
      ring(iris, 0.114, 0.017, STEEL, 36, 6)
      for (let j = 0; j < 9; j++)
        bar(
          pol(iris, 0.065, (j * T) / 9, 0.022 * s),
          pol(iris, 0.094, (j * T) / 9 + 0.4, 0.022 * s),
          0.006,
          GOLD,
          5,
        )
    }
  }
  mask(ALL)
  let hook = cubic(M(2.488, 0.031), M(2.58, 0.075), M(2.684, 0.028), M(2.62, -0.077), 12)
  tube(hook, (u) => 0.055 * (1 - u) ** 0.38 + 0.005, ORANGE, 10)
  ball(M(2.618, -0.067), 0.014, RED)
}
