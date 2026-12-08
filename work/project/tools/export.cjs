// Offline capture. Draw each sample once at the master resolution, then pack BT.709 YUV on GPU.
// The temporary loopback endpoint accepts only frames of the expected size, in order.
const http = require('http'),
  { spawn } = require('child_process'),
  fs = require('fs'),
  path = require('path'),
  { chromium } = require('playwright-core'),
  { args } = require('./check.cjs')
const W = Number(process.env.WIDTH) || 3840,
  H = (W * 9) / 16,
  N = Number(process.env.FRAMES) || 2760,
  start = Number(process.env.START) || 0,
  F = 60
const dest = process.env.OUT || 'export',
  size = W * H * 1.5,
  token = require('crypto').randomBytes(16).toString('hex')
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true })
const master = path.join(dest, 'FOURFOLD-' + H + 'p60.mp4'),
  copy = path.join(dest, 'FOURFOLD-1080p60.mp4')
for (let p of W === 3840 ? [master, copy] : [master])
  if (fs.existsSync(p)) throw Error('Output exists: ' + p)
const base = [
  '-hide_banner',
  '-loglevel',
  'warning',
  '-nostdin',
  '-f',
  'rawvideo',
  '-pix_fmt',
  'yuv420p',
  '-s',
  W + 'x' + H,
  '-framerate',
  '60',
  '-i',
  'pipe:0',
  '-ss',
  String(start / 60),
  '-t',
  String(N / 60),
  '-i',
  'score.wav',
]
const tags = [
  '-color_primaries',
  'bt709',
  '-color_trc',
  'bt709',
  '-colorspace',
  'bt709',
  '-color_range',
  'tv',
  '-metadata',
  'title=FOURFOLD · Ride the Line',
  '-g',
  '120',
  '-c:a',
  'aac',
  '-ar',
  '48000',
  '-ac',
  '2',
  '-b:a',
  '320k',
  '-movflags',
  '+faststart',
  '-video_track_timescale',
  '60000',
]
const codec = process.env.CPU
  ? ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15']
  : ['-c:v', 'h264_qsv', '-preset', 'medium', '-global_quality:v', '16', '-profile:v', 'high']
const outputs = ['-map', '0:v', '-map', '1:a', ...codec, ...tags, master]
if (W === 3840)
  outputs.push(
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-vf',
    'scale=1920:1080:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '15',
    '-threads',
    '6',
    ...tags,
    copy,
  )
let frames = 0,
  clock = Date.now(),
  failure
const encoder = spawn(process.env.FFMPEG || 'ffmpeg', [...base, ...outputs], {
  windowsHide: true,
  stdio: ['pipe', 'ignore', 'inherit'],
})
const done = new Promise((r) =>
  encoder.on('exit', (code) => {
    if (code) failure = code
    r(code)
  }),
)
encoder.stdin.on('error', (e) => (failure = e.message))
const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204)
    res.end()
    return
  }
  if (req.url === '/' + token + '?studio=1' && req.method === 'GET') {
    res.setHeader('Content-Type', 'text/html;charset=UTF-8')
    res.end(fs.readFileSync('standalone.html'))
    return
  }
  if (
    req.url !== '/' + token + '/' + frames ||
    +req.headers['content-length'] !== size ||
    req.method !== 'POST' ||
    failure
  ) {
    res.writeHead(400)
    res.end('bad frame ' + frames + ' ' + failure)
    return
  }
  let buf = Buffer.allocUnsafe(size),
    k = 0
  req.on('data', (c) => {
    c.copy(buf, k)
    k += c.length
  })
  req.on('end', () => {
    if (k !== size) {
      res.writeHead(422)
      res.end()
      return
    }
    encoder.stdin.write(buf, (err) => {
      if (err) {
        res.writeHead(500)
        res.end()
        return
      }
      frames++
      if (frames % 120 === 0 || frames === 20 || frames === N)
        console.log(
          'frame',
          frames,
          '/',
          N,
          'fps',
          Math.round((frames * 100000) / (Date.now() - clock)) / 100,
        )
      res.end('ok')
    })
  })
})
async function capture({ W, H, N, start, token, base }) {
  window.paint(start / 60, {}, W)
  const c = document.querySelector('canvas'),
    g = c.getContext('webgl2'),
    P = g.createProgram()
  function attach(ty, s) {
    let sh = g.createShader(ty)
    g.shaderSource(sh, s)
    g.compileShader(sh)
    if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(sh))
    g.attachShader(P, sh)
  }
  attach(
    g.VERTEX_SHADER,
    `#version 300 es
 void main(){vec2 q=vec2((gl_VertexID<<1)&2, gl_VertexID&2);gl_Position=vec4(2.*q-1.,0.,1.);}`,
  )
  attach(
    g.FRAGMENT_SHADER,
    `#version 300 es
 precision highp float;precision highp int;
 uniform sampler2D film;
 const int W=${W}, H=${H};
 out vec4 frag;
 float val(int i){
 if(i<W*H){ivec2 p=ivec2(i%W,H-1-i/W);return (16.+219.*dot(texelFetch(film,p,0).rgb,vec3(.2126,.7152,.0722)))/255.;}
 i-=W*H;bool blue=i<W*H/4;i=i%(W*H/4);
 vec2 p=(vec2(i%(W/2),i/(W/2))+.5)/vec2(W/2,H/2);
 vec3 v=textureLod(film,vec2(p.x,1.-p.y),0.).rgb;
 return (128.+224.*dot(v,blue?vec3(-.114572,-.385428,.5):vec3(.5,-.454153,-.045847)))/255.;
 }
 void main(){int i=(int(gl_FragCoord.y)*(W/4)+int(gl_FragCoord.x))*4;frag=vec4(val(i),val(i+1),val(i+2),val(i+3));}`,
  )
  g.linkProgram(P)
  if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P))
  const img = g.createTexture(),
    out = g.createTexture(),
    fb = g.createFramebuffer(),
    tex = g.TEXTURE_2D
  g.activeTexture(g.TEXTURE1)
  for (let [x, w, h] of [
    [img, W, H],
    [out, W / 4, (3 * H) / 2],
  ]) {
    g.bindTexture(tex, x)
    g.texStorage2D(tex, 1, x === img ? g.RGB8 : g.RGBA8, w, h)
    g.texParameteri(tex, g.TEXTURE_MIN_FILTER, g.LINEAR)
    g.texParameteri(tex, g.TEXTURE_MAG_FILTER, g.LINEAR)
  }
  g.bindFramebuffer(g.FRAMEBUFFER, fb)
  g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, tex, out, 0)
  if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) throw Error('FBO')
  g.bindFramebuffer(g.FRAMEBUFFER, null)
  g.useProgram(P)
  g.uniform1i(g.getUniformLocation(P, 'film'), 1)
  g.bindTexture(tex, img)
  let ck = (q) => {
    let e = g.getError()
    if (e) throw Error(q + e)
  }
  ck('init ')
  let arr = new Uint8Array(W * H * 1.5)
  let pending = null
  for (let j = 0; j < N; j++) {
    g.bindFramebuffer(g.FRAMEBUFFER, null)
    g.activeTexture(g.TEXTURE0)
    window.drawAt((j + start) / 60)
    ck('render ')
    g.activeTexture(g.TEXTURE1)
    g.copyTexSubImage2D(tex, 0, 0, 0, 0, 0, W, H)
    ck('copy ')
    g.bindFramebuffer(g.FRAMEBUFFER, fb)
    g.viewport(0, 0, W / 4, H * 1.5)
    g.useProgram(P)
    g.disable(g.DEPTH_TEST)
    g.disable(g.BLEND)
    g.disable(g.DITHER)
    g.drawArrays(g.TRIANGLES, 0, 3)
    ck('yuv ')
    g.readPixels(0, 0, W / 4, H * 1.5, g.RGBA, g.UNSIGNED_BYTE, arr)
    g.enable(g.DITHER)
    let err = g.getError()
    if (err) throw Error('WebGL ' + err + ' at ' + j)
    if (pending) await pending
    pending = fetch('/' + token + '/' + (base + j), { method: 'POST', body: new Blob([arr]) }).then(
      async (r) => {
        if (!r.ok) throw Error(await r.text())
        await r.text()
      },
    )
  }
  await pending
}
server.listen(0, '127.0.0.1', async () => {
  let b
  try {
    b = await chromium.launch({ channel: process.env.BROWSER || 'msedge', headless: true, args })
    clock = Date.now()
    let retries = 0
    while (frames < N) {
      const base = frames,
        n = Math.min(145, N - base)
      const p = await b.newPage()
      p.on('pageerror', (e) => console.error(e))
      p.on('console', (m) => {
        if (m.type() !== 'debug') console.error(m.text().slice(0, 180))
      })
      await p.goto('http://127.0.0.1:' + server.address().port + '/' + token + '?studio=1')
      try {
        await p.evaluate(capture, { W, H, N: n, start: start + base, token, base })
        if (frames !== base + n) throw Error('frame count ' + frames)
        retries = 0
      } catch (e) {
        if (++retries > 2 || failure) throw e
        console.log('Retry from', frames, e.message.slice(0, 96))
      } finally {
        await p.close()
      }
    }
    if (frames !== N) throw Error('frame count ' + frames)
  } catch (err) {
    console.error(err)
    process.exitCode = 1
  } finally {
    encoder.stdin.end()
    if (b) await b.close()
    server.close()
    let c = await done
    console.log('encoder exit', c)
    if (c) process.exitCode = 1
  }
})
