import { frame, cv, gl, state } from './stage.js'
import { V, T, pi, S, C, at, add, win, ease, sat, lerp, sm, mix } from './loom.js'
import { L, R, ratio, drive, director, defaults, duration, hits, travel } from './scoreboard.js'
import { boundary } from './story.js'
import { strike } from './gestures.js'
import { Sound } from './sound.js'
import { word } from './letter.js'
const $ = (id) => document.getElementById(id),
  studio = new URLSearchParams(location.search).has('studio')
const sound = new Sound(),
  stage = $('stage')
const icon = (d, fill = false) =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path ' +
  (fill ? 'fill="currentColor" ' : '') +
  'd="' +
  d +
  '"/></svg>'
const tri = icon('M6 4L19 12L6 20Z', true),
  again = icon('M4 9A8.5 8.5 0 1 1 4 16 M4 4V9H9')
$('brand').innerHTML = word('FOURFOLD') + word('RIDE THE LINE')
$('reset').innerHTML = icon(
  'M12 2A10 10 0 0 1 22 12M22 12A10 10 0 0 1 2 12M2 12A10 10 0 0 1 12 2M9 4V20M15 4V20M4 12H20',
)
$('hide').innerHTML = icon('M3 8V4H7M17 4H21V8M3 16V20H7M17 20H21V16')
$('back').innerHTML = icon('M19 12H4L10 6M4 12L10 18') + word('BACK')
$('end').innerHTML = tri + word('RIDE THE LINE')
const names = ['INK', 'BRASS', 'TIDE', 'STRINGS'],
  hints = ['DRAW AN ARCH', 'HOLD TO OPEN', 'SWEEP THE WING', 'PLUCK A STRING']
let mode = 'home',
  index = -1,
  visited = 0,
  rt = 0,
  ct = 0,
  film = 0,
  elapsed = 0,
  entry = 0,
  depart = 0,
  fromT = 0,
  slomo = 1,
  paused = false,
  hide = false,
  debug = false,
  endAt = -1,
  autohide = 0
let cuts = defaults.slice(),
  cam = [0, 0, 1],
  hover = -1,
  hoverY = 0.5,
  drag = null,
  touches = new Map(),
  pinch = null,
  release = null,
  clock = 0,
  expand = 0,
  holding = false,
  distance = 0,
  pedal = 0.63,
  phase = 0,
  drawn = null,
  stroke = [],
  plucks = [],
  spray = [],
  dirty = true,
  current = null,
  old = performance.now()
const clamp = (a, b, x) => Math.max(a, Math.min(b, x))
function showUI() {
  let inside = index >= 0 || mode === 'show' || mode === 'done',
    dark = index === 0 || mode === 'home'
  $('brand').hidden = inside
  $('back').hidden = !inside
  $('back').style.color = dark ? '#24272b' : '#fff3dd'
  $('watch').innerHTML =
    (mode === 'show' || mode === 'done' ? again : tri) +
    word(mode === 'show' || mode === 'done' ? 'REPLAY' : 'FILM')
  $('watch').setAttribute('aria-label', mode === 'show' || mode === 'done' ? 'Replay film' : 'Play film')
  $('play').innerHTML =
    paused || mode === 'done'
      ? tri
      : icon('M8 5V19M16 5V19').replace('class="icon"', 'class="icon" style="stroke-width:3.15"')
  $('play').setAttribute('aria-label', paused ? 'Resume' : 'Pause')
  $('tempo').innerHTML = word(slomo === 1 ? '1X' : '.35X')
  $('sound').innerHTML = icon(
    'M3 9H7L12 5V19L7 15H3Z ' +
      (sound.on ? 'M16 9Q19 12 16 15M18.5 6Q24 12 18.5 18' : 'M16 9L22 15M16 15L22 9'),
  )
  $('sound').setAttribute('aria-label', sound.on ? 'Mute' : 'Enable sound')
  $('hint').innerHTML = mode === 'home' && visited !== 15 ? word('DRAG A LINE  ·  TAP A WORLD') : ''
  $('note').innerHTML = index >= 0 ? word(names[index] + '   /   ' + hints[index]) : ''
  $('end').hidden = mode !== 'home' || visited !== 15
  stage.classList.toggle('quiet', hide)
  dirty = true
}
function wake() {
  autohide = performance.now() + 2650
  if (!hide) stage.classList.remove('quiet')
}
function home() {
  mode = 'home'
  ct = 2.83
  index = -1
  elapsed = 0
  expand = 0
  holding = false
  drawn = null
  stroke = []
  spray = []
  plucks = []
  entry = depart = 0
  paused = false
  cam = [0, 0, 1]
  hover = -1
  release = null
  if (visited === 15) endAt = rt
  sound.stop()
  showUI()
  wake()
}
function enter(i) {
  if (mode !== 'home') return
  if (!sound.on && !mutedByChoice) sound.enable(true)
  mode = 'world'
  index = i
  visited |= 1 << i
  elapsed = 0
  entry = 0
  depart = 0
  drawn = null
  holding = false
  paused = false
  hover = -1
  release = null
  sound.event(['brush', 'spring', 'drop', 'harp'][i], [66, 69, 74, 76][i], 0.41, -0.55 + 0.36 * i, 0.87)
  showUI()
  wake()
}
function back() {
  hide = false
  if (mode === 'world') {
    fromT = current?.t ?? 2.83
    mode = 'back'
    depart = 0
    holding = false
    stroke = []
    paused = false
    wake()
    return
  }
  home()
}
function movie(from = 0) {
  home()
  mode = 'show'
  film = from
  paused = false
  hide = false
  slomo = 1
  debug = false
  showUI()
  wake()
}
function toggle() {
  if (mode === 'done') {
    movie()
    return
  }
  paused = !paused
  if (paused) sound.stop()
  showUI()
  wake()
}
function reset() {
  cam = [0, 0, 1]
  cuts = defaults.slice()
  release = null
  hover = -1
  dirty = true
  wake()
}
function audio() {
  sound.enable(!sound.on)
  showUI()
  wake()
}
function tempo() {
  slomo = slomo === 1 ? 0.35 : 1
  sound.stop()
  showUI()
  wake()
}
function hideUi() {
  hide = !hide
  showUI()
  wake()
}
let mutedByChoice = false
const actions = {
  watch: () => {
    if (!sound.on && !mutedByChoice) sound.enable(true)
    movie()
  },
  play: toggle,
  sound: () => {
    audio()
    mutedByChoice = !sound.on
  },
  reset,
  back,
  hide: hideUi,
  tempo,
  end: () => {
    if (!sound.on && !mutedByChoice) sound.enable(true)
    movie(26.78)
  },
}
for (let [id, fn] of Object.entries(actions)) {
  let b = $(id),
    lastTap = -1000
  b.onpointerup = (e) => {
    if (e.pointerType === 'touch' && e.isPrimary) {
      e.preventDefault()
      lastTap = performance.now()
      fn()
      b.blur()
    }
  }
  b.onclick = (e) => {
    if (e.detail && performance.now() - lastTap < 620) return
    fn()
    b.blur()
  }
}
window.addEventListener('keydown', (e) => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
  let key = e.key.toLowerCase(),
    action = {
      ' ': toggle,
      escape: back,
      r: reset,
      a: actions.watch,
      m: actions.sound,
      h: hideUi,
      s: tempo,
      d: () => {
        debug = !debug
        dirty = true
      },
      1: () => enter(0),
      2: () => enter(1),
      3: () => enter(2),
      4: () => enter(3),
    }[key]
  if (action) {
    e.preventDefault()
    action()
  }
})
function resize() {
  if (studio) return
  let a = cv.getBoundingClientRect(),
    w = Math.round(Math.min(1920, Math.max(640, a.width * Math.min(2, devicePixelRatio))) / 16) * 16
  if (w !== cv.width) {
    cv.width = w
    cv.height = (w * 9) / 16
    dirty = true
  }
}
window.addEventListener('resize', resize)
function getTime(i, a) {
  if (i === 0) return Math.min(9.14, drawn ? 5.73 + a : 4.39 + a)
  if (i === 1) return Math.min(14.96, 10.42 + a)
  if (i === 2) return a < 4.56 ? 16.43 + a : lerp(20.99, 18.128, ease(a, 4.56, 5.97))
  return Math.min(25.7, 21.99 + a)
}
function renderGame(dt) {
  let t,
    ctrl = {},
    world = mode === 'world' || mode === 'back',
    expo = 0,
    steady = false
  if (mode === 'show' || mode === 'done') {
    if (mode === 'show') film = Math.min(duration, film + dt)
    t = film
    if (film >= duration && mode !== 'done') {
      mode = 'done'
      paused = true
      hide = false
      showUI()
      wake()
    }
    if (!paused) sound.clock('show', film, slomo)
    let z = director(t)
    ctrl = { look: z.look + cam[0], alt: z.alt + cam[1], w: z.w * cam[2], debug }
  } else {
    rt += dt
    ct += dt
    distance += dt * drive
    if (world) {
      if (mode === 'back') {
        depart += dt
        expo = 1 - ease(depart, 0.103, 0.826)
        t = fromT
        if (depart >= 0.834) {
          home()
          world = false
          t = 2.832
          expo = 0
        }
      } else {
        entry += dt
        expo = ease(entry, 0, 0.65)
        if (entry > 0.65) elapsed += dt
        t = getTime(index, elapsed)
      }
      steady = elapsed > 5.911
    } else t = Math.min(ct, 2.83)
    let coast =
      world &&
      ((index === 2 && elapsed > 1.021 && elapsed < 3.63) ||
        (index === 1 && elapsed > 3.76 && elapsed < 4.72))
    pedal -= ((dt * drive) / (R * ratio)) * (coast ? 0 : 1)
    expand = lerp(expand, holding ? 1 : 0, 1 - Math.exp(-dt * 5.91))
    if (!paused) {
      let music = world ? [4, 10, 16, 22][index] + (elapsed % 5.83) : rt % 28
      sound.clock(world ? 'w' + index : 'home', music, slomo)
    }
    let bnd = cuts.map((x, j) => lerp(x, j >= index ? 1 : 0, expo)),
      bend = [0, 0, 0],
      cent = [0.551, 0.53, 0.5]
    let act = world ? (mode === 'back' ? 1 - ease(depart, 0, 0.562) : ease(entry, 0.64, 1.27)) : 0
    if (!world && ct < 1.51)
      bend[0] =
        0.044 * win(ct, 0.026, 0.38, 0.42, 0.56) +
        (ct > 0.48 ? 0.017 * S((ct - 0.46) * 32) * Math.exp(-6 * (ct - 0.48)) : 0)
    if (visited === 15 && mode === 'home') {
      let u = (rt - endAt) % 4.9
      bend[0] +=
        0.038 * win(u, 0.21, 0.55, 0.64, 0.85) + 0.013 * S(27 * (u - 0.78)) * win(u, 0.69, 0.81, 0.83, 1.44)
    }
    if (drag?.kind === 'seam') {
      cent[drag.i] = 1 - drag.y
      bend[drag.i] = drag.b
    }
    if (release) {
      let q = clock - release.time
      if (q > 1.17) release = null
      else {
        bend[release.i] = release.v * S(q * 24 + 0.61) * Math.exp(-6.2 * q)
        cent[release.i] = release.cent
      }
    }
    let base = director(0),
      shot = director(t)
    if (world) {
      if (index === 1) {
        shot.w = 9.42
        shot.x = 0.061
        shot.y = 2.204
        shot.look = -0.292
        shot.alt = 0.106
      }
      if (index === 2) {
        shot.w = 9.31
        shot.x = -0.162
        shot.y = 2.188
        shot.look = -0.317
        shot.alt = 0.093
      }
      if (index === 3) {
        shot.w = 8.87
        shot.x = -0.106
        shot.y = 2.14
        shot.look = -0.182
        shot.alt = 0.107
      }
    }
    let follow = world ? act : 0
    ctrl = {
      manualOrbit: Math.abs(cam[0]) + 0.2 * Math.abs(cam[1]) > 0.016,
      invite: visited === 15 && mode === 'home' ? win((rt - endAt) % 4.9, 0.08, 0.51, 0.62, 0.97) : 0,
      rt,
      dist: distance,
      pedal,
      rolling: 1,
      cuts: bnd,
      bend,
      cent,
      debug,
      freeMode: true,
      action: world ? act : 1,
      steady,
      explode: expand * expo,
      plucks,
      splashes: spray,
      stroke,
      customInk: !!drawn,
      bridgeHeight: drawn?.height ?? 0.85,
      skew: drawn?.skew || 0,
      look: cam[0] + lerp(base.look, shot.look, follow),
      alt: cam[1] + lerp(base.alt, shot.alt, follow),
      w: lerp(base.w, shot.w, follow) * cam[2],
      x: lerp(base.x, shot.x, follow),
      y: lerp(base.y, shot.y, follow),
      hover: world ? -1 : hover,
      hoverY,
    }
  }
  current = frame(t, ctrl)
  stage.style.setProperty(
    '--label',
    current.cuts[0] > 0.115 && current.closing < 0.34 ? '#2c2a27' : '#fff1dd',
  )
  dirty = false
}
function loop(now) {
  const dt = Math.max(0, Math.min(0.087, (now - old) / 1000))
  old = now
  clock += dt
  if (!paused || dirty || release) renderGame(paused ? 0 : dt * slomo)
  if (!hide && mode === 'show' && !paused && now > autohide) stage.classList.add('quiet')
  requestAnimationFrame(loop)
}
function point(e) {
  let a = cv.getBoundingClientRect()
  return {
    x: sat((e.clientX - a.left) / a.width),
    y: sat((e.clientY - a.top) / a.height),
    x0: e.clientX,
    y0: e.clientY,
  }
}
function seam(x, y) {
  if (!current || mode !== 'home') return -1
  let best = Math.max(0.011, 14 / cv.clientWidth),
    index = -1
  for (let i = 0; i < 3; i++) {
    let d = Math.abs(boundary(current, i, 1 - y) - x)
    if (d < best) {
      best = d
      index = i
    }
  }
  return index
}
function choose(x, y) {
  for (let i = 0; i < 3; i++) if (x < boundary(current, i, 1 - y)) return i
  return 3
}
function hit(x, y) {
  let best = Infinity,
    h = null
  for (let f of current.wing[1].feathers) {
    let q = f.i === 3 ? current.red : f.spine
    for (let j = 0; j < q.length - 1; j++) {
      let a = current.project(q[j]),
        b = current.project(q[j + 1]),
        dx = b.x - a.x,
        dy = (b.y - a.y) * 0.5625,
        U = sat(((x - a.x) * dx + (y - a.y) * 0.5625 * dy) / (dx * dx + dy * dy + 1e-11))
      let d = Math.hypot(x - a.x - dx * U, (y - a.y) * 0.5625 - dy * U)
      if (d < best) {
        best = d
        let u = (j + U) / (q.length - 1)
        h = { d, i: f.i, u: clamp(0.035, 0.965, u), point: at(q, u).toArray() }
      }
    }
  }
  return h
}
function playWing(x, y, first = false) {
  let h = hit(x, y)
  if (!h || (!first && h.d > 0.067)) return
  let v = drag.speed || 0.67
  if (index === 3) {
    if (drag.last === h.i && clock - drag.lastAt < 0.17) return
    let ev = strike(rt, h.i, h.u, 0.43 + 0.58 * v)
    plucks.push(ev)
    plucks = plucks.slice(-36)
    sound.trigger(ev)
  } else {
    if (clock - drag.lastAt < 0.065 && !first) return
    spray.push({ ...h, time: rt, power: 0.54 + 0.61 * v })
    spray = spray.slice(-7)
    sound.event('drop', 65 + h.i, first ? 0.54 : 0.29, x - 0.5, 0.97)
  }
  drag.last = h.i
  drag.lastAt = clock
  dirty = true
}
cv.onpointerdown = (e) => {
  e.preventDefault()
  if (hide) {
    hide = false
    showUI()
    wake()
    return
  }
  wake()
  let a = point(e)
  touches.set(e.pointerId, a)
  cv.setPointerCapture(e.pointerId)
  if (touches.size === 2) {
    let [a, b] = [...touches.values()]
    pinch = { d: Math.hypot(a.x0 - b.x0, a.y0 - b.y0), zoom: cam[2] }
    drag = null
    holding = false
    return
  }
  let i = seam(a.x, a.y),
    kind = i >= 0 ? 'seam' : 'orbit'
  if (mode === 'world' && e.button === 0 && !e.shiftKey && !paused) {
    kind = ['draw', 'open', 'tide', 'harp'][index]
  }
  drag = {
    ...a,
    start: a,
    ox: cam[0],
    oy: cam[1],
    kind,
    i,
    b: 0,
    moved: false,
    last: -1,
    lastAt: -10,
    pid: e.pointerId,
    speed: 0.7,
  }
  if (kind === 'open') {
    holding = true
    sound.event('spring', 57, 0.59)
  }
  if (kind === 'draw') stroke = [[a.x, a.y]]
  if (kind === 'tide' || kind === 'harp') playWing(a.x, a.y, true)
  dirty = true
}
cv.onpointermove = (e) => {
  let a = point(e)
  wake()
  if (touches.has(e.pointerId)) touches.set(e.pointerId, a)
  if (pinch && touches.size > 1) {
    let [u, v] = [...touches.values()]
    cam[2] = clamp(0.43, 2.18, (pinch.zoom * pinch.d) / Math.max(2, Math.hypot(u.x0 - v.x0, u.y0 - v.y0)))
    dirty = true
    return
  }
  if (!drag) {
    hover = seam(a.x, a.y)
    hoverY = a.y
    cv.style.cursor = hover >= 0 ? 'ew-resize' : mode === 'world' && !paused ? 'crosshair' : 'grab'
    dirty = true
    return
  }
  let d = drag
  if (d.pid !== e.pointerId) return
  let dx = a.x - d.start.x,
    dy = a.y - d.start.y
  d.speed = sat(Math.hypot(a.x - d.x, a.y - d.y) * 46)
  if (Math.hypot(a.x0 - d.start.x0, a.y0 - d.start.y0) > 5) d.moved = true
  if (d.kind === 'seam') {
    let max = d.i < 2 ? cuts[d.i + 1] - 0.039 : 0.977,
      min = d.i ? cuts[d.i - 1] + 0.039 : 0.023
    let last = cuts[d.i]
    cuts[d.i] = clamp(min, max, a.x)
    d.b = clamp(Math.max(-0.013, min - cuts[d.i]), Math.min(0.013, max - cuts[d.i]), (a.x - last) * 0.28)
    d.y = clamp(0.11, 0.89, a.y)
    hover = d.i
    hoverY = d.y
  } else if (d.kind === 'orbit' && d.moved) {
    cam[0] = d.ox - dx * 6.65
    cam[1] = clamp(-1.12, 1.19, d.oy + dy * 3.41)
  } else if (d.kind === 'draw') stroke.push([a.x, a.y])
  else if (d.kind === 'tide' || d.kind === 'harp') {
    let count = Math.max(1, Math.min(16, Math.ceil(Math.abs(a.y - d.y) * 116)))
    for (let k = 1; k <= count; k++) playWing(lerp(d.x, a.x, k / count), lerp(d.y, a.y, k / count))
  }
  d.x = a.x
  d.y = a.y
  dirty = true
}
function finish(e, cancel = false) {
  touches.delete(e.pointerId)
  if (touches.size < 2) pinch = null
  if (!drag || drag.pid !== e.pointerId) return
  let d = drag
  drag = null
  holding = false
  dirty = true
  if (cancel) {
    stroke = []
    return
  }
  if (d.kind === 'seam') {
    if (!sound.on && !mutedByChoice) sound.enable(true)
    release = {
      time: clock,
      i: d.i,
      cent: clamp(0.12, 0.88, 1 - d.y),
      v: clamp(-0.019, 0.019, d.b * 2 + 0.009),
    }
    sound.event('harp', [62, 69, 71][d.i], 0.66, cuts[d.i] - 0.5)
    if (visited === 15 && d.i === 0 && !d.moved) actions.end()
  } else if (d.kind === 'draw') {
    let ys = stroke.map((a) => a[1]),
      xs = stroke.map((a) => a[0]),
      end = stroke[stroke.length - 1]
    drawn =
      stroke.length > 3
        ? {
            height: 0.45 + sat((Math.max(...ys) - Math.min(...ys)) * 2.9) * 0.76,
            skew: clamp(-0.46, 0.46, (end[1] - stroke[0][1]) * 1.71),
          }
        : { height: 0.86, skew: 0 }
    elapsed = 0
    entry = 0.96
    stroke = []
    sound.event('brush', 48, 0.55, 0, 1.01)
  } else if (d.kind === 'open') sound.event('key', 69, 0.48)
  else if (!d.moved && d.kind === 'orbit') {
    if (hide) {
      hide = false
      showUI()
      return
    }
    if (mode === 'home') enter(choose(d.x, d.y))
    else if (mode === 'done') actions.watch()
  }
}
cv.onpointerup = (e) => finish(e)
cv.onpointercancel = (e) => finish(e, true)
cv.onpointerleave = () => {
  if (!drag) {
    hover = -1
    dirty = true
  }
}
cv.oncontextmenu = (e) => e.preventDefault()
cv.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    cam[2] = clamp(0.41, 2.4, cam[2] * Math.exp(e.deltaY * 0.001))
    dirty = true
    wake()
  },
  { passive: false },
)
if (studio) {
  stage.classList.add('quiet')
  window.paint = (t, c = {}, w = 1280) => {
    if (cv.width !== w) {
      cv.width = w
      cv.height = (w * 9) / 16
    }
    let p = frame(t, c)
    return [p.tris, p.tip, p.redTip, gl.getError()]
  }
  window.drawAt = (t) => frame(t).tris
  window.pose = () => state
  window.paint(0.04)
} else {
  resize()
  showUI()
  wake()
  renderGame(0)
  old = performance.now()
  requestAnimationFrame(loop)
}
window.inspectFold = () => ({
  mode,
  index,
  visited,
  rt,
  film,
  paused,
  elapsed,
  expand,
  cuts,
  cam,
  debug,
  hidden: hide,
  sound: sound.on,
  plucks: plucks.length,
  spray: spray.length,
  drawn,
  triangles: state?.tris,
  view: [cv.width, cv.height],
  fps: 0,
  pose: state?.t,
  renderer: gl.getParameter(
    gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || gl.RENDERER,
  ),
})
