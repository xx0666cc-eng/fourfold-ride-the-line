// Indexed sweep surfaces. Local X is the direction of travel, Z faces the viewer.
import { Vector3, Matrix4, OrthographicCamera } from 'three'
export { Matrix4, OrthographicCamera }
export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z),
  pi = Math.PI,
  T = 2 * pi,
  S = Math.sin,
  C = Math.cos,
  sat = (x) => Math.min(1, Math.max(0, x)),
  lerp = (a, b, k) => a + (b - a) * k,
  sm = (x) => ((x = sat(x)), x * x * (3 - 2 * x)),
  ease = (t, a, b) => sm((t - a) / (b - a)),
  win = (t, a, b, c, d) => ease(t, a, b) * (1 - ease(t, c, d)),
  mix = (p, q, u) => p.clone().lerp(q, u),
  add = (p, x = 0, y = 0, z = 0) => V(p.x + x, p.y + y, p.z + z),
  rot = (p, a) => V(p.x * C(a) - p.y * S(a), p.y * C(a) + p.x * S(a), p.z),
  pol = (o, r, a, z = 0) => add(o, r * C(a), r * S(a), z)
export function bez(a, b, c, d, u) {
  let h = 1 - u,
    A = h * h * h,
    B = 3 * u * h * h,
    D = u * u * u,
    F = 3 * h * u * u
  return V(
    a.x * A + b.x * B + c.x * F + d.x * D,
    a.y * A + b.y * B + c.y * F + d.y * D,
    a.z * A + b.z * B + c.z * F + d.z * D,
  )
}
export const path = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))
export const cubic = (a, b, c, d, n = 16) => path(n, (u) => bez(a, b, c, d, u))
export function spline(ps, n = 24) {
  return path(n, (u) => {
    let f = u * (ps.length - 1),
      i = Math.min(ps.length - 2, Math.floor(f))
    f -= i
    let a = ps[Math.max(i - 1, 0)],
      b = ps[i],
      c = ps[i + 1],
      d = ps[Math.min(i + 2, ps.length - 1)]
    return b
      .clone()
      .multiplyScalar(1 - 2.5 * f * f + 1.5 * f ** 3)
      .addScaledVector(c, 0.5 * f + 2 * f * f - 1.5 * f ** 3)
      .addScaledVector(a, -0.5 * f * (1 - f) ** 2)
      .addScaledVector(d, 0.5 * f * f * (f - 1))
  })
}
export function at(p, u) {
  let a = sat(u) * (p.length - 1),
    i = Math.min(p.length - 2, Math.floor(a))
  return mix(p[i], p[i + 1], a - i)
}
export function rand(seed = 1) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export const INK = 1,
  MET = 2,
  SEA = 4,
  HARP = 8,
  END = 16,
  ALL = 31
// Finish IDs. Values below 32 index a five-column palette, larger values encode a literal colour.
export const DARK = 0,
  WHITE = 1,
  CREAM = 2,
  GREY = 3,
  BLACK = 4,
  RED = 5,
  ORANGE = 6,
  GOLD = 7,
  FRAME = 8,
  RIM = 9,
  SPOKE = 10,
  RUBBER = 11,
  LEATHER = 12,
  STEEL = 13,
  PIN = 14,
  GLOW = 15,
  LENS = 16,
  CORE = 17,
  THROAT = 18,
  FIN = 19,
  HAIR = 20,
  GLASS = 21,
  FOAM = 22,
  PEARL = 23
export const rgb = (h) => h + 64
const stride = 12,
  verts = new Float32Array(1350000 * stride),
  ids = new Uint32Array(6200000)
let iv = 0,
  ix = 0,
  m = 31,
  opacity = 1,
  live = 31
export function start(active) {
  iv = ix = 0
  live = active
  m = ALL
  opacity = 1
}
export function mask(val, alpha = 1) {
  m = val
  opacity = alpha
  return !!(m & live)
}
export const count = () => ix
export const data = () => [verts.subarray(0, iv * stride), ids.subarray(0, ix)]
function vertex(x, y, z, nx, ny, nz, u, v, k) {
  let l = iv++ * stride
  verts[l] = x
  verts[l + 1] = y
  verts[l + 2] = z
  verts[l + 3] = nx
  verts[l + 4] = ny
  verts[l + 5] = nz
  verts[l + 6] = u
  verts[l + 7] = v
  verts[l + 8] = k
  verts[l + 9] = m
  verts[l + 10] = opacity
  verts[l + 11] = 0
}
function quad(a, b, c, d) {
  ids[ix++] = a
  ids[ix++] = b
  ids[ix++] = c
  ids[ix++] = c
  ids[ix++] = d
  ids[ix++] = a
}
function grid(base, n, j) {
  for (let i = 0; i < n; i++) {
    let x = base + i
    quad(x, x + 1, x + j + 1, x + j)
  }
}
// Cross section of each loft has independent major and minor radii. The frame travels with the spine.
export function sweep(ps, rx, rz, k, n = 10, axis = null) {
  if (!(m & live)) return
  const a = V(),
    b = V(),
    tan = V(),
    N = ps.length,
    cache = angles(n)
  let old = null
  for (let i = 0; i < N; i++) {
    let p = ps[i],
      u = i / (N - 1),
      w = typeof rx === 'function' ? rx(u, i) : rx,
      h = rz == null ? w : typeof rz === 'function' ? rz(u, i) : rz
    w = Math.max(0.0001, w)
    h = Math.max(0.0001, h)
    tan.subVectors(ps[Math.min(i + 1, N - 1)], ps[Math.max(0, i - 1)]).normalize()
    if (axis) a.copy(axis).addScaledVector(tan, -axis.dot(tan)).normalize()
    else if (Math.abs(tan.z) < 0.965) a.set(-tan.y, tan.x, 0).normalize()
    else a.set(0, -tan.z, tan.y).normalize()
    if (old && a.dot(old) < 0) a.negate()
    b.crossVectors(tan, a).normalize()
    if (!old) old = a.clone()
    else old.copy(a)
    const idx = iv,
      ka = typeof k === 'function' ? k(u, i) : k
    let slope = 0
    if (typeof rx === 'function') {
      let j = Math.min(N - 1, i + 1),
        f = Math.max(0, i - 1)
      slope = (rx(j / (N - 1), j) - rx(f / (N - 1), f)) / Math.max(0.001, ps[j].distanceTo(ps[f]))
    }
    for (let j = 0; j <= n; j++) {
      let c = cache[2 * j],
        s = cache[2 * j + 1],
        x = c * w,
        y = s * h,
        l = (s * w) / h
      vertex(
        p.x + x * a.x + y * b.x,
        p.y + x * a.y + y * b.y,
        p.z + x * a.z + y * b.z,
        a.x * c + b.x * l - tan.x * slope,
        a.y * c + b.y * l - tan.y * slope,
        a.z * c + b.z * l - tan.z * slope,
        u,
        j / n,
        ka,
      )
    }
    if (i) grid(idx - n - 1, n, n + 1)
  }
}
let tables = {}
function angles(n) {
  if (!tables[n]) tables[n] = path(n, (u) => [C(T * u), S(T * u)]).flat()
  return tables[n]
}
export const tube = (p, r, k, n = 7) => sweep(p, r, null, k, n)
export const bar = (a, b, r, k, n = 8) => tube([a, b], r, k, n)
export function oval(p, x, y, z, k, ang = 0, n = 20, l = 12) {
  if (!(m & live)) return
  const ca = C(ang),
    sa = S(ang),
    cs = angles(n)
  for (let i = 0; i <= l; i++) {
    let u = i / l,
      h = (u - 0.5) * pi,
      r = C(h),
      w = S(h),
      idx = iv
    for (let j = 0; j <= n; j++) {
      let a = w * x,
        b = r * cs[2 * j] * y,
        c = r * cs[j * 2 + 1] * z
      let d = w / x,
        e = (r * cs[2 * j]) / y,
        f = (r * cs[2 * j + 1]) / z
      vertex(
        p.x + ca * a - sa * b,
        p.y + sa * a + ca * b,
        p.z + c,
        ca * d - sa * e,
        sa * d + ca * e,
        f,
        u,
        j / n,
        k,
      )
    }
    if (i) grid(idx - n - 1, n, n + 1)
  }
}
export const ball = (p, r, k, n = 10) => oval(p, r, r, r, k, 0, n, Math.max(5, n >> 1))
export function ring(p, R, r, k, n = 64, h = 7, a = 0, b = T) {
  if (!(m & live)) return
  const cs = angles(h)
  for (let i = 0; i <= n; i++) {
    let idx = iv,
      t = lerp(a, b, i / n),
      c = C(t),
      s = S(t)
    for (let j = 0; j <= h; j++) {
      let d = cs[2 * j],
        f = cs[2 * j + 1],
        e = R + r * d
      vertex(p.x + c * e, p.y + s * e, p.z + f * r, c * d, s * d, f, i / n, j / h, k)
    }
    if (i) grid(idx - h - 1, h, h + 1)
  }
}
export function strip(p, q, k, normal = V(0, 0, 1)) {
  if (!(m & live)) return
  for (let i = 0; i < p.length; i++) {
    let a = p[i],
      b = q[i],
      u = i / (p.length - 1),
      j = iv
    vertex(a.x, a.y, a.z, normal.x, normal.y, normal.z, u, 0, k)
    vertex(b.x, b.y, b.z, normal.x, normal.y, normal.z, u, 1, k)
    if (i) quad(j - 2, j - 1, j + 1, j)
  }
}
export function disc(p, r, h, k, n = 24) {
  if (!(m & live)) return
  for (let j of [-1, 1]) {
    let prev = iv
    const cs = angles(n)
    for (let i = 0; i <= n; i++) {
      let a = cs[i * 2],
        b = cs[i * 2 + 1]
      vertex(p.x + a * r, p.y + b * r, p.z + j * h * 0.5, a, b, 0.2 * j, i / n, j, k)
      vertex(p.x, p.y, p.z + j * h * 0.5, 0, 0, j, i / n, j, k)
      if (i) {
        quad(iv - 4, iv - 2, iv - 1, iv - 3)
        if (j == 1) quad(iv - 4, iv - 2, iv - 2 - 2 * (n + 1), iv - 4 - 2 * (n + 1))
      }
    }
  }
}
export function link(p, q, w, k, bolt = PIN) {
  bar(p, q, w, k, 10)
  for (let a of [p, q]) {
    disc(a, w * 1.55, w * 2, k, 14)
    disc(a, w * 0.78, w * 2.45, bolt, 12)
  }
}
export function cog(p, n, r, a, k = GOLD) {
  const tooth = (pi * 2) / n,
    d = r / n,
    tip = r + d * 0.9,
    root = r - d * 1.16
  let l = [],
    b = []
  for (let i = 0; i < n; i++)
    for (let [f, R] of [
      [0, root],
      [0.16, root],
      [0.3, tip],
      [0.64, tip],
      [0.8, root],
    ]) {
      let t = a + (i + f) * tooth
      l.push(pol(p, R, t))
      b.push(pol(p, root * 0.82, t))
    }
  l.push(l[0])
  b.push(b[0])
  for (let z of [-0.022, 0.022])
    strip(
      l.map((u) => add(u, 0, 0, z)),
      b.map((u) => add(u, 0, 0, z)),
      k,
    )
  for (let arr of [l, b])
    strip(
      arr.map((u) => add(u, 0, 0, -0.022)),
      arr.map((u) => add(u, 0, 0, 0.022)),
      k,
    )
  ring(p, root * 0.82, 0.012, STEEL, n * 3, 5)
  for (let j = 0; j < 5; j++) bar(p, pol(p, root * 0.86, a + (j * T) / 5), 0.012 + r * 0.037, k, 7)
  disc(p, Math.min(0.078, r * 0.28), 0.072, k)
  disc(p, Math.min(0.032, r * 0.14), 0.091, STEEL)
}
