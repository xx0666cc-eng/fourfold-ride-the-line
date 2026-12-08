import {
  start,
  data,
  count,
  mask,
  ALL,
  INK,
  MET,
  SEA,
  HARP,
  END,
  V,
  add,
  ball,
  tube,
  path,
  ease,
  win,
  S,
  C,
  pi,
  at,
  lerp,
  rgb,
} from './loom.js'
import { solve, camera, span } from './scoreboard.js'
import { bird } from './pelican.js'
import { bicycle, feet } from './bike.js'
import { vs, fs, backvs, bg, colors } from './light.js'
import { marks } from './marks.js'
import { atlas } from './land.js'
import { scene, after, fx } from './story.js'
const cv = document.querySelector('#film'),
  gl = cv.getContext('webgl2', {
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
    desynchronized: false,
  })
if (!gl) throw new Error('WebGL 2 required')
function program(a, b) {
  let p = gl.createProgram()
  for (let [src, type] of [
    [a, gl.VERTEX_SHADER],
    [b, gl.FRAGMENT_SHADER],
  ]) {
    let s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p))
  return p
}
const space = program(backvs, bg),
  art = program(vs, fs),
  tex = atlas(gl)
const vao = gl.createVertexArray()
gl.bindVertexArray(vao)
const vbo = gl.createBuffer(),
  ibo = gl.createBuffer()
gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo)
for (let [i, n, o] of [
  [0, 3, 0],
  [1, 3, 12],
  [2, 2, 24],
  [3, 4, 32],
]) {
  gl.enableVertexAttribArray(i)
  gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, o)
}
gl.useProgram(art)
gl.uniform3fv(gl.getUniformLocation(art, 'palette'), colors)
const loc = (k, u) => gl.getUniformLocation(k, u)
export let state
export function frame(t, ctrl = {}) {
  let w = cv.width,
    h = cv.height,
    p = camera(solve(t, ctrl))
  state = p
  p.bend = p.bend || [
    0.026 * win(t, 0, 0.38, 0.419, 0.51) +
      (t > 0.485 ? 0.018 * Math.sin((t - 0.46) * 32) * Math.exp(-6 * (t - 0.485)) : 0),
    0,
    0,
  ]
  p.cent = p.cent || [0.56, 0.55, 0.57]
  p.closing = 0
  scene(p)
  const [a, b, c] = p.cuts
  p.active =
    p.closing >= 1 ? END : (a > 0 ? INK : 0) | (b > a ? MET : 0) | (c > b ? SEA : 0) | (c < 1 ? HARP : 0)
  start(p.active)
  bicycle(p)
  feet(p)
  bird(p)
  after(p)
  const cut = count()
  fx(p)
  marks(p)
  let total = count(),
    [v, i] = data()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
  gl.bufferData(gl.ARRAY_BUFFER, v, gl.STREAM_DRAW)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, i, gl.STREAM_DRAW)
  gl.viewport(0, 0, w, h)
  gl.clearColor(0.11, 0.12, 0.15, 1)
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
  for (let k of [space, art]) {
    gl.useProgram(k)
    gl.uniform2f(loc(k, 'res'), w, h)
    gl.uniform3fv(loc(k, 'cuts'), p.cuts)
    gl.uniform3fv(loc(k, 'bend'), p.bend)
    gl.uniform3fv(loc(k, 'cent'), p.cent)
    gl.uniform3fv(loc(k, 'shift'), p.shift)
    gl.uniform3fv(loc(k, 'zipper'), p.zipper)
    gl.uniform4f(loc(k, 'anim'), p.dist, p.look, p.rt, p.alt)
    gl.uniform4f(loc(k, 'fr'), p.w, p.y, p.x, 0)
    gl.uniform4f(loc(k, 'ex'), p.gap, p.gap + span, p.offroad || 0, 0)
    gl.uniform1f(loc(k, 'closing'), p.closing)
    if (k === space) {
      gl.disable(gl.DEPTH_TEST)
      gl.disable(gl.BLEND)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
  }
  gl.uniform3fv(loc(art, 'eye'), p.view.toArray())
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  let e = p.model.elements
  gl.uniformMatrix3fv(loc(art, 'N'), false, [e[0], e[1], 0, e[4], e[5], 0, 0, 0, 1])
  gl.uniformMatrix4fv(loc(art, 'P'), false, p.mvp.elements)
  gl.drawElements(gl.TRIANGLES, cut, gl.UNSIGNED_INT, 0)
  if (total > cut) {
    gl.uniformMatrix3fv(loc(art, 'N'), false, [1, 0, 0, 0, 1, 0, 0, 0, 1])
    gl.uniformMatrix4fv(loc(art, 'P'), false, p.vp.elements)
    gl.drawElements(gl.TRIANGLES, total - cut, gl.UNSIGNED_INT, cut * 4)
  }
  p.tris = total / 3
  return p
}
export { cv, gl }
