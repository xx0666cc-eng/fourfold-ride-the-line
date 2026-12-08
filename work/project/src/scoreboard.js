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
  Matrix4,
  OrthographicCamera,
} from './loom.js'
export const R = 0.82,
  L = 1.63,
  bell = V(1.39, 2.125, 0.22),
  crank = V(-0.075, 0.802),
  duration = 46,
  edge = 1.755,
  span = 5.94,
  far = edge + span
export const drive = 4.72,
  ratio = 1.9,
  stopping = 31.45,
  cross = 36.95,
  finish = 41.65,
  runout = far + 1.98
export const defaults = [0.254, 0.462, 0.705]
const integral = (t, a, b) => {
  let d = b - a,
    u = sat((t - a) / d)
  return d * (u ** 3 - 0.5 * u ** 4) + Math.max(0, t - b)
}
export const over = (t) =>
  (runout * (integral(t, cross, cross + 1.1) - integral(t, finish - 1.2, finish))) / (finish - cross - 1.15)
export const brake = (t) => drive * (t - integral(t, 29.6, stopping))
export const travel = (t) => brake(t) + over(t)
export const speed = (t) => (travel(t + 0.0001) - travel(t - 0.0001)) * 5000
export function noteTime(x) {
  let a = cross,
    b = finish
  for (let i = 0; i < 36; i++) {
    let m = (a + b) / 2
    if (over(m) < x) a = m
    else b = m
  }
  return (a + b) / 2
}
export const hits = [0, 1, 2].map((i) => noteTime(edge + ((i + 0.24) * span) / 3 - L))
export const bellTime = 43.38
export function director(t) {
  let cuts = defaults.slice(),
    look = 0,
    alt = 0.047,
    w = 8.64,
    x = 0.17,
    y = 2.13
  let ink = win(t, 3.66, 4.45, 9.67, 10.38),
    brass = win(t, 9.67, 10.38, 15.75, 16.45),
    sea = win(t, 15.75, 16.45, 21.66, 22.35),
    harp = win(t, 21.66, 22.35, 26.21, 27.2)
  for (let i = 0; i < 3; i++)
    cuts[i] =
      lerp(cuts[i], 1, ink) +
      brass * ((i === 0 ? 0 : 1) - defaults[i]) +
      sea * ((i === 2 ? 1 : 0) - defaults[i]) -
      harp * defaults[i]
  let reveal = win(t, 5.6, 7.32, 8.43, 9.94),
    macro = win(t, 9.29, 10.22, 11.08, 13.74),
    chest = win(t, 10.62, 11.96, 12.47, 14.53)
  w += 2.13 * reveal + 0.46 * ink - 5.31 * macro - 1.46 * chest + 0.382 * brass
  x += 1.574 * reveal - 0.24 * macro
  y += -1.29 * macro + 1.03 * chest + 0.164 * reveal
  look += 0.459 * reveal - 0.26 * brass + 0.093 * sea
  alt += 0.136 * reveal + 0.093 * brass
  let wet = win(t, 16.03, 17.52, 19.67, 21.34)
  x -= 0.37 * wet
  y += 0.216 * wet
  w += 0.54 * wet
  look -= 0.49 * wet
  let detail = win(t, 20.45, 22.4, 23.44, 25.88)
  w -= 5.32 * detail
  x -= 1.86 * detail
  y += 0.91 * detail
  alt += 0.21 * detail
  look -= 0.16 * detail
  let orbit = win(t, 26.9, 28.36, 28.36, 30.35)
  look += 0.735 * orbit
  alt += 0.163 * orbit
  w += 0.66 * orbit
  let stop = ease(t, 28.83, 31.26),
    away = ease(t, 39.5, 42.27)
  look *= 1 - stop
  alt *= 1 - stop
  x = lerp(x, 2.42, stop) - 2.15 * away
  w = lerp(w, 12.28, stop) - 3.43 * away
  y = lerp(y, 2.18, stop) + 0.078 * away
  let pan = over(t)
  x -= pan * (1 - ease(t, 37, 40.25)) * 0.44
  return { cuts, look, alt, w, x, y, ink, brass, sea, harp }
}
export function solve(t, ctrl = {}) {
  let p = director(t),
    rt = ctrl.rt ?? t,
    act = ctrl.action ?? 1
  Object.assign(p, ctrl)
  let f = t >= 28.83,
    dist = ctrl.dist ?? travel(rt),
    D = over(t)
  let free =
    integral(rt, 14.53, 14.92) -
    integral(rt, 15.63, 16) +
    integral(rt, 17.12, 17.7) -
    integral(rt, 19.36, 19.95)
  let pedal = ctrl.pedal ?? 0.63 - (dist - drive * free) / (R * ratio),
    wheel = -dist / R
  let lift = act * win(t, 5.75, 6.58, 9.52, 10.05),
    idx = ctrl.bridgePhase ?? (t - 7.045) * drive
  let height = ctrl.bridgeHeight ?? 0.85
  function arch(x) {
    let u = sat((x + idx) / 7.22)
    return height * S(pi * u) ** 2 * (1 + (ctrl.skew || 0) * (2 * u - 1))
  }
  let gap = edge + brake(stopping) - brake(t) - D
  let bridgeY = (x) => {
    let u = (x - gap) / span
    if (u < 0 || u > 1) return 0
    let sag = -0.125 * S(pi * u),
      tension = ease(t, 36.19, 36.84)
    for (let v of [-L, L]) {
      let a = (v - gap) / span,
        d = x - v
      if (a > 0 && a < 1) sag -= 0.222 * Math.exp((-d * d) / 0.484) * sm(a * 6) * sm((1 - a) * 6)
      if (d < 0 && a > 0) sag += 0.076 * S(-d * 6) * Math.exp(d * 0.68) * S(pi * u)
    }
    return sag * tension
  }
  let ground = f ? bridgeY : lift > 0 ? (x) => arch(x) * lift : () => 0
  let pitch = 0,
    cy = R,
    contacts = []
  function support(x) {
    if (!lift && !f) return V(x, 0, 0)
    let a = -R * 0.88,
      b = R * 0.88,
      F = (d) => ground(x + d) + Math.sqrt(R * R - d * d)
    for (let i = 0; i < 31; i++) {
      let h = (b - a) / 3
      if (F(a + h) > F(b - h)) b -= h
      else a += h
    }
    let d = (a + b) / 2
    return V(x + d, ground(x + d), F(d) - R)
  }
  for (let j = 0; j < 5; j++) {
    let a = support(-L * C(pitch)),
      b = support(L * C(pitch))
    contacts = [a, b]
    pitch = Math.asin((b.z - a.z) / (L * 2))
    cy = R + (a.z + b.z) / 2
  }
  contacts.forEach((v) => (v.z = 0))
  const model = new Matrix4()
    .makeTranslation(0, cy, 0)
    .multiply(new Matrix4().makeRotationZ(pitch))
    .multiply(new Matrix4().makeTranslation(0, -R, 0))
  const global = (v) => v.clone().applyMatrix4(model)
  const rolling = ctrl.rolling ?? sat(speed(rt) / 3),
    pulse = S(pedal * 2) * 0.032 * rolling,
    sway = 0.046 * S(pedal) * rolling + 0.056 * S(t * 5.9) * win(t, 37.5, 38, 40.7, 41.45)
  let lean = win(t, 30.45, 31.5, 31.55, 32.4) * 0.195,
    breath = 0.022 * S(rt * 2.81)
  let body = V(-0.47 + lean, 2.48 + breath + pulse, sway)
  const hip = add(body, -0.035, -0.36),
    feet = []
  for (let s of [-1, 1]) {
    let a = pedal + (s < 0 ? pi : 0),
      target = pol(crank, 0.342, a, s * 0.246),
      ankle = add(target, -0.143, 0.079, 0),
      H = add(hip, 0, -0.025, s * 0.244)
    let d = ankle.clone().sub(H),
      l = d.length(),
      e = d.normalize(),
      m = 0.74,
      n = 0.84
    let extra = Math.max(0, l - (m + n - 0.016))
    H.y -= extra
    d.subVectors(ankle, H)
    l = d.length()
    d.normalize()
    let q = (l * l + m * m - n * n) / (2 * l),
      height = Math.sqrt(Math.max(0, m * m - q * q))
    let knee = H.clone()
      .addScaledVector(d, q)
      .addScaledVector(V(-d.y, d.x, 0).normalize(), height)
    feet.push({ s, H, knee, ankle, target })
  }
  let nod = act * win(t, 4.36, 5.19, 5.34, 6.18),
    draw = act * win(t, 5.17, 6.19, 6.42, 7.12)
  let glance = win(t, 0.484, 1.045, 1.276, 2.064),
    inspect = win(t, 30.7, 31.85, 32.05, 32.69)
  let tug = win(t, 32.32, 32.95, 33.05, 33.58),
    throwing = win(t, 33.32, 33.78, 33.84, 34.35),
    peck = win(t, 42.17, bellTime, bellTime + 0.025, 44.04),
    happy = win(t, 44.06, 44.32, 44.36, 44.85)
  let head = V(
    0.925 + lean + 0.048 * S(pedal) * rolling,
    3.775 + pulse * 0.85 + 0.028 * S(rt * 3.03),
    sway * 0.7,
  )
  let angle = -0.151 + 0.029 * S(rt * 3.14) + 0.016 * S(pedal * 2) * rolling
  angle += 0.105 * glance - 0.3 * inspect + 0.12 * tug + 0.329 * throwing + 0.087 * happy
  head.y += 0.085 * glance - 0.16 * inspect + 0.14 * throwing - 0.08 * happy
  head.x += -0.205 * glance - 0.45 * tug + 0.27 * throwing
  let yaw = glance * 2.946
  const B = 2.62
  function place(tip, ang, k) {
    angle = lerp(angle, ang, k)
    let h = tip.clone().sub(rot(V(B, -0.077, 0), ang))
    head.lerp(h, k)
  }
  place(V(1.98, 1.565, 0.015), -1.027, nod)
  place(V(3.77, 1.91 + 0.77 * S(pi * ease(t, 5.27, 6.43)), 0.03), -0.6, draw)
  place(add(bell, 0, 0.07, 0), -0.744, peck)
  const muzzle = (x, y = 0, z = 0) => {
    let a = rot(V(x, y, z), angle)
    return add(head, a.x * C(yaw) - a.z * S(yaw), a.y, a.x * S(yaw) + a.z * C(yaw))
  }
  let tip = muzzle(B, -0.077),
    eye = muzzle(0.094, 0.091, 0.283)
  let neck = spline(
    [
      add(body, 0.67, -0.19),
      add(body, 1.08, 0.14),
      mix(add(body, 1.22, 0.49), head, 0.13),
      add(head, -0.385, -0.426),
      add(head, -0.297, -0.138),
      add(head, 0.015, 0),
    ],
    34,
  )
  let open = act * win(t, 12.8, 14.94, 15.15, 16.83),
    fan = act * win(t, 16.02, 17.77, 19.42, 21.22),
    play = act * win(t, 21.15, 22, 25.2, 27.59),
    balance = win(t, 36.9, 37.7, 40.4, 41.57)
  if (peck > 0.0001) {
    let tuck = spline(
      [
        add(body, 0.67, -0.19),
        add(body, 0.891, 0.089),
        add(body, 0.35, 0.261),
        add(head, -0.207, -0.807),
        add(head, -0.324, -0.348),
        head,
      ],
      34,
    )
    neck = neck.map((v, i) => mix(v, tuck[i], peck))
  }
  let wing = [],
    red
  for (let s of [-1, 1]) {
    let spread =
      s > 0
        ? Math.max(open, fan, 0.75 * play, balance * (0.36 + 0.12 * S(t * 5)))
        : Math.max(open * 0.94, balance * (0.41 - 0.15 * S(t * 5)), fan * 0.16)
    let root = add(body, 0.67, 0.265, s * 0.51),
      wrist = add(body, -0.74 + spread * 0.44, 0.234 + spread * 0.685, s * (0.586 + spread * 1.14))
    let feathers = []
    for (let i = 0; i < 13; i++) {
      let u = i / 12,
        k = sat(spread * 1.24 - 0.227 * (1 - u)),
        lag = 0.054 * S(rt * 4.4 - u * 2.6) + 0.027 * S(pedal * 2 - u * 1.2) * rolling
      let start = add(wrist, 0.965 * u, -0.62 * u + 0.085 * S(pi * u), s * 0.098 * S(pi * u))
      let flick = i === 3 && s > 0 ? Math.max(win(t, 0.02, 0.37, 0.41, 0.84), p.invite || 0) : 0
      let end = add(
        body,
        -2.52 + 1.92 * u ** 1.48 + 0.25 * k,
        0.17 - 1.02 * u + 0.32 * u ** 3 + lag + k * (1.03 - 0.61 * u),
        s * (0.33 + 0.23 * u + k * (1.53 + 1.42 * u)),
      )
      if (i === 3) {
        end.x -= 0.135
        end.y += 0.015 + 0.305 * flick
        end.x += 0.18 * flick
      }
      let A = add(mix(start, end, 0.32), -0.01, 0.082 + 0.182 * k, s * (0.128 + 0.04 * k)),
        b = add(mix(start, end, 0.7), 0, -0.015 + 0.12 * k, s * (0.11 + 0.08 * k))
      let spine = cubic(start, A, b, end, 24)
      if (i === 3 && s === 1) red = spine
      feathers.push({ spine, i, u, s, k, start, end })
    }
    wing.push({ s, root, wrist, spread, feathers })
  }
  return Object.assign(p, {
    t,
    rt,
    pitch,
    cy,
    contacts,
    model,
    global,
    dist,
    wheel,
    pedal,
    body,
    hip,
    feet,
    head,
    angle,
    yaw,
    muzzle,
    tip,
    eye,
    neck,
    wing,
    red,
    rolling,
    ground,
    gap,
    lift,
    idx,
    height,
    arch,
    spread: Math.max(open, fan),
    fan,
    play,
    D,
    f,
    glance,
    peck,
    lean,
    inspect,
  })
}
export function camera(p) {
  let h = (p.w * 9) / 16,
    cam = new OrthographicCamera(-p.w / 2, p.w / 2, h / 2, -h / 2, 0.1, 180),
    o = V(p.x, p.y, 0)
  cam.position.copy(add(o, 40 * S(p.look) * C(p.alt), 40 * S(p.alt), 40 * C(p.look) * C(p.alt)))
  cam.lookAt(o)
  cam.updateMatrixWorld()
  let vp = new Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
    mvp = vp.clone().multiply(p.model),
    project = (v, local = true) => {
      let q = v.clone().applyMatrix4(local ? mvp : vp)
      return V(0.5 + 0.5 * q.x, 0.5 - 0.5 * q.y, q.z)
    }
  Object.assign(p, { cam, vp, mvp, project, view: cam.position.clone().sub(o).normalize() })
  return p
}
