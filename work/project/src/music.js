// Original score, generated per event in display and offline. No sound samples.
import { S, C, T, sat, rand, ease, win } from './loom.js'
import { hits, bellTime, duration } from './scoreboard.js'
import { passage, strike } from './gestures.js'
export const SR = 48000
const pitch = (m) => 440 * 2 ** ((m - 69) / 12)
export const motif = [62, 69, 71, 74]
export function score() {
  let A = [],
    put = (time, midi, voice, power = 0.6, pan = 0, len = 1.3) =>
      A.push({ time, midi, voice, power, pan, len })
  // Pickup, four bars in four distinct voices.
  ;[0.115, 0.594, 1.071, 1.79].forEach((t, i) =>
    put(t, motif[i], ['flute', 'harp', 'drop', 'bell'][i], i === 3 ? 0.55 : 0.83, -0.34 + i * 0.237, 2.3),
  )
  put(0.433, 83, 'spring', 0.25, -0.49)
  put(0.93, 65, 'air', 0.25, 0.04, 0.65)
  for (let i = 0; i < 8; i++)
    put(
      2.16 + i * 0.217,
      [50, 57, 62, 66, 69, 66, 64, 57][i],
      i % 2 ? 'harp' : 'key',
      0.41,
      0.28 * S(i),
      1.08,
    )
  let harmony = [
    [38, 45, 54, 61],
    [35, 42, 50, 57],
    [31, 38, 47, 54],
    [33, 40, 50, 56],
    [38, 45, 54, 59],
    [35, 42, 50, 57],
    [31, 38, 47, 57],
    [33, 40, 49, 56],
    [35, 42, 50, 57],
    [31, 38, 45, 54],
    [38, 45, 52, 57],
    [33, 40, 49, 59],
    [35, 42, 50, 57],
    [31, 38, 47, 54],
    [33, 40, 50, 59],
  ]
  harmony.forEach((ch, i) => {
    let t = i * 2 + 0.019
    ch.forEach((m, j) =>
      put(
        t + 0.04 * j,
        m + (j > 1 ? 12 : 0),
        j === 0 ? 'bass' : 'air',
        j ? 0.29 : 0.55,
        (j - 1.5) * 0.26,
        2.43,
      ),
    )
    if (i >= 2 && i < 13) put(t + 1.18, ch[1] + 12, 'bass', 0.34, 0.07, 0.75)
  })
  for (let i = 0; i < 15; i++) {
    let t = i * 2
    for (let j = 0; j < 8; j++) {
      let u = t + j * 0.25
      if (u < 0.4 || u > 29.74) continue
      let volume = u < 4 ? 0.44 : u < 10 ? 0.51 : u < 16 ? 0.91 : u < 22 ? 0.53 : 0.52
      put(u, 61, 'chain', volume * (j % 2 ? 0.37 : 0.64), j % 2 ? -0.36 : 0.29, 0.096)
      if (j % 4 === 0 || j === 5) put(u + 0.007, 34, 'kick', volume * (j === 5 ? 0.29 : 0.62), 0, 0.34)
      if (j % 4 === 2) put(u, 79, 'tick', volume * 0.53, 0.27, 0.134)
    }
  }
  ;[
    [4.06, 62],
    [4.53, 69],
    [5.04, 71],
    [5.89, 74],
    [6.83, 76],
    [7.4, 74],
    [7.78, 69],
    [8.5, 66],
    [9.07, 64],
    [9.56, 62],
  ].forEach(([t, m], i) => put(t, m, 'flute', i % 4 === 3 ? 0.91 : 0.73, -0.24, 1.245))
  put(4.64, 35, 'brush', 0.47, -0.22, 0.92)
  put(5.187, 74, 'drop', 0.44, 0.28)
  put(5.281, 50, 'brush', 0.77, 0.41, 1.47)
  put(6.23, 42, 'brush', 0.55, -0.24, 1.27)
  for (let i = 0; i < 13; i++) put(6.57 + 0.092 * i, 48 + (i % 3) * 7, 'tick', 0.34, 0.58 - i * 0.06, 0.097)
  let clockwork = [
    50, 62, 69, 71, 74, 71, 69, 66, 47, 59, 66, 69, 71, 74, 78, 76, 55, 62, 66, 71, 69, 66, 62, 57,
  ]
  clockwork.forEach((m, i) => {
    let t = 10 + i * 0.25
    put(t, m, i % 4 ? 'key' : 'spring', i % 4 ? 0.53 : 0.78, 0.34 * S(i * 1.32), 1.04)
    put(t + 0.076, m - 12, 'tick', 0.4, -0.19, 0.093)
  })
  for (let i = 0; i < 14; i++) put(13.09 + i * 0.096, 55 + i, 'spring', 0.21, -0.64 + i * 0.087, 0.73)
  for (let i = 0; i < 3; i++) put(16 + i * 1.84, 38 - i * 2, 'swell', 0.73, -0.24 + i * 0.22, 2.6)
  let water = [62, 69, 71, 74, 81, 76, 74, 69, 66, 69, 62, 59]
  water.forEach((m, i) => put(16.06 + i * 0.485, m, 'drop', 0.69, 0.44 * S(i * 1.71), 1.49))
  for (let i = 0; i < 17; i++)
    put(19.424 + i * 0.027, 72 + ((i * 7) % 19), 'drop', 0.15, 0.28 * S(3 * i), 0.64)
  A.push(...passage)
  put(22.407, 76, 'drop', 0.43, -0.3, 0.8)
  for (let i = 0; i < 12; i++)
    put(22.49 + i * 0.49, [38, 50, 45, 57, 35, 47, 42, 54, 31, 43, 38, 50][i], 'harp', 0.39, -0.31, 1.25)
  ;[28.09, 28.54, 29.01].forEach((t, i) => put(t, motif[i], 'flute', 0.75, 0.2, 1.51))
  put(29.67, 45, 'air', 0.5, 0.27, 1.48)
  put(30.23, 47, 'brush', 0.39, 0.22, 1.08)
  put(31.382, 47, 'tick', 0.26, 0.31, 0.23)
  put(32.232, 81, 'spring', 0.48, 0.18, 1.53)
  put(32.878, 79, 'key', 0.27, 0.18, 0.8)
  put(33.09, 62, 'pull', 0.56, 0.22, 0.96)
  put(33.61, 69, 'brush', 0.4, 0.32, 0.87)
  ;[34.48, 35.359, 36.301].forEach((t, i) => {
    put(t, 74 + i * 5, 'tick', 0.65, 0.18 + i * 0.17, 0.22)
    put(t - 0.62, 48 + 7 * i, 'pull', 0.36, -0.4 + i * 0.31, 0.67)
  })
  put(36.414, 86, 'spring', 0.47, 0.56, 1.12)
  hits.forEach((t, i) => {
    put(t, motif[i], 'line', 0.95, -0.32 + 0.32 * i, 2.62)
    put(t, motif[i] - 24, 'bass', 0.55, 0.04, 1.72)
    put(t + 0.078, motif[i] + 12, 'drop', 0.16, 0.17, 1.03)
  })
  put(bellTime, 74, 'bell', 1, 0, 2.618)
  return A.sort((a, b) => a.time - b.time)
}
export const events = score()
export function voice(e) {
  let { voice: v, midi, power: p, u = 0.49, damping = 2.87 } = e
  let length = e.len ?? (v === 'harp' ? 2.31 : 1.6)
  let f = pitch(midi),
    r = rand(6253 + Math.floor(midi * 888 + e.time * 6432)),
    n = Math.ceil(length * SR),
    a = new Float32Array(n)
  let pink = 0,
    air = 0,
    old = 0,
    lp = 0
  for (let i = 0; i < n; i++) {
    let t = i / SR,
      u0 = t / length,
      w = T * f * t,
      y = 0,
      white = r() * 2 - 1
    pink = 0.952 * pink + 0.048 * white
    air = 0.76 * air + 0.24 * white
    let attack = Math.min(1, t * 388),
      tail = Math.min(1, (length - t) * 18),
      env = attack * tail
    switch (v) {
      case 'flute': {
        let k = w + 0.11 * S(t * 31) + 0.035 * S(t * 18),
          b = Math.min(1, t * 12) * Math.exp(-1.09 * t) * Math.min(1, (length - t) * 2.38)
        y =
          0.222 * b * (S(k) + 0.194 * S(2 * k + 0.33) + 0.103 * S(3 * k) + 0.041 * S(4 * k) + air * 0.26) +
          0.027 * air * Math.exp(-7 * t)
        break
      }
      case 'harp':
      case 'line': {
        let x = v === 'line',
          z = 0
        for (let j = 1; j <= 8; j++)
          z +=
            (S(Math.PI * j * u) *
              S(j * w * (1 + 0.000084 * j * j)) *
              Math.exp(-(x ? 1.65 : damping) * (0.72 + 0.145 * j * j) * t)) /
            j ** 1.2
        y = (x ? 0.37 : 0.29) * z + 0.042 * air * Math.exp(-71 * t)
        if (x)
          y +=
            0.157 * S(w * 0.5 + 0.056 * S(14 * t)) * Math.exp(-1.75 * t) +
            0.054 * S(w * 2.002) * Math.exp(-1.37 * t)
        break
      }
      case 'bell': {
        y =
          0.205 *
            (S(w) * Math.exp(-1.343 * t) +
              0.47 * S(2.018 * w + 0.3) * Math.exp(-1.55 * t) +
              0.31 * S(2.676 * w) * Math.exp(-2.15 * t) +
              0.276 * S(4.131 * w) * Math.exp(-3.5 * t) +
              0.224 * S(5.37 * w) * Math.exp(-6.51 * t) +
              0.222 * S(1.005 * w) * Math.exp(-1.32 * t)) +
          0.051 * white * Math.exp(-130 * t)
        break
      }
      case 'key':
      case 'spring': {
        let k = v === 'key'
        y =
          0.182 *
            (S(w + 0.36 * S(w * (k ? 2.01 : 3.17)) * Math.exp(-22 * t)) +
              0.56 * S(w * (k ? 2 : 2.02)) * Math.exp(-4.3 * t) +
              0.29 * S(w * (k ? 3.01 : 4.37)) * Math.exp(-6 * t)) *
            Math.exp(-(k ? 4.85 : 3.2) * t) +
          0.047 * air * Math.exp(-83 * t)
        break
      }
      case 'bass':
        y = 0.29 * (S(w + 0.11 * S(w * 2)) + 0.142 * S(2 * w)) * Math.exp(-1.44 * t) * Math.min(1, t * 20)
        break
      case 'air':
        y = 0.106 * (S(w) + 0.49 * S(w * 1.004 + 0.37) + 0.22 * S(w * 2.005)) * S(Math.PI * u0) ** 1.6
        break
      case 'swell':
        y = (0.12 * S(w + 0.22 * S(t * 4.2)) + 0.135 * S(w * 0.5) + 0.223 * pink) * S(Math.PI * u0) ** 2
        break
      case 'drop': {
        let k = w + 1.7 * (1 - Math.exp(-44 * t)) - 4.4 * (1 - Math.exp(-15 * t))
        y =
          0.22 * (S(k) + 0.223 * S(2.042 * k)) * Math.exp(-5.4 * t) +
          0.063 * S(w * 0.5) * Math.exp(-2.83 * t)
        break
      }
      case 'brush':
        y =
          0.57 *
          (0.5 * air + 0.47 * pink + 0.05 * white) *
          S(Math.PI * u0) ** 1.16 *
          (0.75 + 0.19 * S(t * 44) + 0.11 * S(t * 156))
        break
      case 'tick':
        y = (0.21 * white + 0.32 * S(w * 2.04) + 0.25 * S(w * 3.33)) * Math.exp(-57 * t)
        break
      case 'chain':
        y = (0.153 * (white - old) + 0.08 * S(w * 5.2)) * Math.exp(-83 * t)
        break
      case 'kick':
        y = 0.37 * S(w + 13 * (1 - Math.exp(-33 * t))) * Math.exp(-12 * t)
        break
      case 'pull':
        y =
          0.166 * S(w * (0.5 + t * 0.26) + 0.25 * S(t * 39)) * S(Math.PI * u0) ** 2 +
          0.071 * air * S(Math.PI * u0)
        break
    }
    old = white
    a[i] = y * p * env
  }
  return a
}
export const taps = [
  [0, 1, 0],
  [0.079, 0.119, -0.68],
  [0.132, 0.084, 0.63],
  [0.232, 0.082, -0.27],
  [0.355, 0.041, 0.67],
  [0.501, 0.036, -0.3],
  [0.657, 0.023, 0.4],
]
export function mixdown() {
  const n = duration * SR,
    L = new Float32Array(n),
    R = new Float32Array(n)
  for (let e of events) {
    let a = voice(e)
    for (let [d, v, x] of taps) {
      let j = Math.round((e.time + d) * SR),
        pan = (e.pan || 0) * 0.83 + x
      let l = v * C(sat(0.5 + pan * 0.5) * Math.PI * 0.5),
        r = v * S(sat(0.5 + pan * 0.5) * Math.PI * 0.5)
      for (let i = 0; i < a.length && j < n; i++, j++) {
        L[j] += a[i] * l
        R[j] += a[i] * r
      }
    }
  }
  for (let i = 0; i < n; i++) {
    let v = 0.96 * Math.min(1, (n - i) / 6801)
    L[i] = v * Math.tanh(1.64 * L[i])
    R[i] = v * Math.tanh(1.64 * R[i])
  }
  return [L, R]
}
