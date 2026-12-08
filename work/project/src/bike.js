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
import { R, L, bell, crank, bellTime } from './scoreboard.js'
export function bicycle(p) {
  const { wheel, pedal, t, rt } = p
  for (let s of [-1, 1]) {
    let h = V(L * s, R)
    mask(ALL)
    ring(h, 0.768, 0.052, RUBBER, 110, 12)
    if (mask(END)) ring(add(h, 0, 0, 0.029), 0.807, 0.0068, GOLD, 118, 6)
    mask(ALL)
    ring(h, 0.747, 0.021, CREAM, 100, 7)
    ring(h, 0.711, 0.024, RIM, 104, 8)
    ring(h, 0.688, 0.007, GOLD, 94, 6)
    for (let i = 0; i < 28; i++) {
      let a = (i * T) / 28 + wheel,
        q = i % 2 ? 1 : -1
      let pin = pol(h, 0.074, a + q * 0.54, 0.078 * q),
        tip = pol(h, 0.703, a)
      bar(pin, tip, 0.0055, SPOKE, 5)
      bar(mix(pin, tip, 0.934), tip, 0.009, RIM, 5)
      if (i % 7 === 2) bar(pol(h, 0.738, a, 0.032), pol(h, 0.781, a, 0.032), 0.012, RED, 6)
    }
    disc(h, 0.07, 0.26, STEEL)
    for (let q of [-1, 1]) {
      disc(add(h, 0, 0, 0.08 * q), 0.097, 0.023, GOLD)
      disc(add(h, 0, 0, 0.155 * q), 0.045, 0.045, PIN, 8)
    }
    if (mask(SEA)) {
      for (let i = 0; i < 5; i++) {
        let a = (i * T) / 5 + wheel * 1.24
        tube(
          path(27, (u) => pol(h, 0.78 + 0.025 * S(u * 6 + i), a + 0.91 * u, 0.045)),
          (u) => 0.003 + 0.012 * S(pi * u),
          FOAM,
          5,
        )
        for (let j = 0; j < 4; j++)
          ball(pol(h, 0.766 + 0.055 * S(9 * i + j), a + j * 0.14, 0.056), 0.01 + j * 0.002, PEARL, 7)
      }
    }
    if (mask(HARP | END)) {
      for (let i = 0; i < 7; i++) {
        let a = (i * T) / 7 + wheel
        let d = Math.abs(Math.atan2(S(a - pi / 2), C(a - pi / 2)))
        if (d < 0.81) {
          let v = pol(h, 0.69, a, 0.02)
          bar(h, v, 0.009, GLOW)
          ball(v, 0.024, GOLD)
        }
      }
    }
    mask(ALL)
    let a = s === 1 ? 1.46 : 0.15,
      b = s === 1 ? 2.83 : 3.31
    ring(h, 0.883, 0.028, FRAME, 52, 8, a, b)
    ring(add(h, 0, 0, 0.025), 0.879, 0.007, GOLD, 48, 5, a, b)
    for (let q of [-1, 1])
      bar(add(h, 0, 0, q * 0.118), pol(h, 0.88, s === 1 ? 2.64 : 2.947, q * 0.042), 0.011, STEEL)
  }
  mask(ALL)
  let seat = V(-0.51, 1.67),
    front = V(1.134, 1.727),
    joint = V(1.245, 1.415),
    rear = V(-L, R)
  function pipe(a, b, r = 0.044, k = FRAME) {
    bar(a, b, r, k, 14)
    for (let t of [0.035, 0.965]) bar(mix(a, b, t - 0.013), mix(a, b, t + 0.013), r + 0.005, GOLD, 12)
  }
  pipe(crank, seat, 0.056)
  pipe(crank, joint, 0.059)
  pipe(seat, front, 0.043)
  pipe(front, joint, 0.076)
  pipe(joint, V(1.09, 1.87), 0.032, STEEL)
  for (let s of [-1, 1]) {
    let h = add(rear, 0, 0, s * 0.125)
    pipe(h, add(seat, 0, 0, s * 0.047), 0.031)
    pipe(h, add(crank, 0, 0, s * 0.102), 0.034)
    let q = add(joint, 0, 0, s * 0.083)
    tube(
      cubic(q, add(q, 0.11, -0.36), V(1.402, 0.866, 0.12 * s), V(L, R, 0.132 * s)),
      (u) => 0.043 - 0.014 * u,
      FRAME,
      10,
    )
    ball(q, 0.052, GOLD)
  }
  pipe(seat, V(-0.583, 1.846), 0.039, STEEL)
  oval(V(-0.536, 1.838), 0.353, 0.074, 0.203, LEATHER, 0.014, 26, 12)
  oval(V(-0.541, 1.802), 0.326, 0.035, 0.184, GOLD, 0, 22, 10)
  let handle = V(1.361, 1.941, 0)
  tube(spline([V(1.1, 1.793), V(1.088, 1.923), V(1.232, 1.984), handle], 13), 0.031, STEEL, 9)
  for (let s of [-1, 1]) {
    let q = V(1.127, 1.942, 0.387 * s)
    tube(
      spline([handle, add(handle, 0.061, 0.033, 0.18 * s), V(1.35, 1.962, 0.34 * s), q], 18),
      0.03,
      STEEL,
      10,
    )
    bar(q, add(q, -0.21, -0.043), 0.044, LEATHER, 12)
    ball(add(q, -0.21, -0.043), 0.044, GOLD)
    tube(
      cubic(
        add(q, -0.077, -0.025),
        V(0.813, 1.601, 0.21 * s),
        V(1.26, 1.76, 0.166 * s),
        V(1.277, 1.35, 0.085 * s),
      ),
      0.009,
      DARK,
      6,
    )
  }
  let amp = t > bellTime ? Math.exp(-(t - bellTime) * 5) * 0.029 * S((t - bellTime) * 90) : 0
  bar(add(bell, 0, -0.15), bell, 0.021, STEEL)
  oval(add(bell, amp, -0.012), 0.111, 0.078, 0.111, GOLD, 0, 22, 12)
  oval(add(bell, amp, -0.054), 0.122, 0.024, 0.122, DARK)
  ball(add(bell, amp, 0.072), 0.022, RED)
  bar(add(bell, -0.068, -0.055), add(bell, -0.135, 0.031), 0.014, STEEL)
  ball(add(bell, -0.135, 0.031), 0.022, PIN)
  disc(crank, 0.103, 0.32, GOLD)
  const a = add(crank, 0, 0, 0.153),
    b = add(rear, 0, 0, 0.153)
  cog(a, 38, 0.305, pedal, GOLD)
  cog(b, 20, 0.305 / 1.9, pedal * 1.9, STEEL)
  for (let s of [-1, 1]) {
    let A = add(a, -0.03, 0.308 * s),
      B = add(b, -0.017, 0.161 * s)
    bar(A, B, 0.016, DARK, 6)
    for (let j = 0; j < 31; j++) {
      let u = ((j + (((((pedal * 0.305) / (a.x - b.x)) * 31 * s) % 1) + 1)) % 31) / 31
      let o = mix(A, B, u),
        v = mix(A, B, u + 0.019)
      bar(o, v, 0.015, STEEL, 6)
      disc(add(o, 0, 0, 0.011), 0.009, 0.021, GOLD, 6)
    }
  }
  for (let { s, target: q } of p.feet) {
    let h = add(crank, 0, 0, 0.196 * s),
      z = add(q, 0, 0, -s * 0.05)
    link(h, z, 0.031, STEEL)
    bar(add(q, 0, 0, -s * 0.07), add(q, 0, 0, 0.105 * s), 0.023, GOLD)
    oval(q, 0.137, 0.029, 0.111, LEATHER, 0, 12, 6)
    for (let i = -1; i <= 1; i++)
      bar(add(q, i * 0.09, -0.02, -0.09), add(q, i * 0.09, -0.02, 0.09), 0.009, STEEL)
  }
}
export function feet(p) {
  for (let { H, knee: k, ankle: a, target: q, s } of p.feet) {
    mask(ALL)
    sweep(
      [H, mix(H, k, 0.25), mix(H, k, 0.67), k],
      (u) => 0.061 + 0.112 * (1 - u),
      (u) => 0.06 + 0.047 * (1 - u),
      GREY,
      14,
    )
    ball(k, 0.077, ORANGE)
    tube(
      spline([k, mix(k, a, 0.2), mix(k, a, 0.82), a], 9),
      (u) => 0.034 + 0.025 * Math.pow(Math.abs(u - 0.5) * 2, 3),
      ORANGE,
      10,
    )
    for (let j = 0; j < 6; j++) {
      let u = 0.625 + j * 0.056
      bar(mix(k, a, u), mix(k, a, u + 0.01), 0.043, GOLD, 8)
    }
    ball(a, 0.058, ORANGE)
    let tips = path(8, (u, i) =>
      add(q, 0.189 + 0.062 * S(pi * u) + 0.018 * C(pi * i), 0.036 + 0.014 * S(pi * u), 0.137 * (u * 2 - 1)),
    )
    strip(
      tips,
      tips.map(() => a),
      ORANGE,
    )
    for (let j of [0, 2, 4, 6, 8])
      tube(
        cubic(a, add(a, 0.122, -0.01), add(tips[j], -0.052, 0.024), tips[j], 8),
        (u) => 0.034 - 0.023 * u,
        ORANGE,
        8,
      )
    oval(add(q, 0, 0.048), 0.142, 0.031, 0.094, ORANGE, 0, 14, 6)
    if (mask(MET)) {
      link(add(H, 0, 0, 0.066 * s), add(k, 0, 0, 0.066 * s), 0.044, GOLD)
      link(add(k, 0, 0, 0.066 * s), add(a, 0, 0, 0.066 * s), 0.025, STEEL)
    }
  }
}
