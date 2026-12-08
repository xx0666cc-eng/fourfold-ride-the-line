const { execFileSync } = require('node:child_process'),
  fs = require('fs'),
  path = require('path'),
  assert = require('assert/strict')
const dest = process.argv[2] || 'export',
  report = { files: [], extracted: [] }
const run = (program, args) =>
  execFileSync(program, ['-hide_banner', '-v', 'error', ...args], {
    windowsHide: true,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 ** 2,
  })
for (let h of [1080, 2160]) {
  const file = path.join(dest, 'FOURFOLD-' + h + 'p60.mp4')
  const data = JSON.parse(
    run('ffprobe', [
      '-show_entries',
      'stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,time_base,start_time,duration,sample_rate,channels,channel_layout,nb_frames,pix_fmt,color_space,bit_rate:format=duration,size',
      '-of',
      'json',
      file,
    ]),
  )
  let v = data.streams.find((s) => s.codec_type === 'video'),
    a = data.streams.find((s) => s.codec_type === 'audio')
  assert(
    v.height === h &&
      v.width === (h * 16) / 9 &&
      +v.nb_frames === 2760 &&
      v.avg_frame_rate === '60/1' &&
      v.pix_fmt === 'yuv420p',
  )
  assert(+a.sample_rate === 48000 && a.channels === 2 && +a.duration === 46 && +v.duration === 46)
  let pts = run('ffprobe', [
    '-select_streams',
    'v:0',
    '-show_entries',
    'packet=pts',
    '-of',
    'csv=p=0',
    file,
  ])
    .trim()
    .split(/\r?\n/)
    .map((x) => parseInt(x))
    .sort((a, b) => a - b)
  let tb = v.time_base.split('/').map(Number)
  let maxError = Math.max(...pts.map((x, i) => Math.abs((x * tb[0]) / tb[1] - i / 60)))
  assert(pts.length === 2760 && maxError < 1e-6)
  let st = Date.now()
  run('ffmpeg', ['-xerror', '-i', file, '-map', '0:v:0', '-map', '0:a:0', '-f', 'null', '-'])
  data.pts_checked = pts.length
  data.pts_max_delta_seconds = maxError
  data.full_decode = true
  console.log('checked', h, pts.length, maxError, 'decode seconds', (Date.now() - st) / 1000)
  report.files.push(data)
}
let dir = path.join(dest, 'Frames')
fs.mkdirSync(dir, { recursive: true })
for (let [id, t] of [
  ['01-Fourfold', 0],
  ['02-Rising-Ink', 7.48],
  ['03-Escapement', 11.82],
  ['04-Tide', 18.17],
  ['05-Strings', 22.54],
  ['06-Unhook', 33.43],
  ['07-Ride-the-Line', 38.86],
  ['08-Bell', 43.383],
]) {
  let n = Math.round(t * 60),
    f = path.join(dir, id + '.jpg')
  if (!fs.existsSync(f))
    run('ffmpeg', [
      '-ss',
      (n / 60 - 0.000003 < 0 ? 0 : n / 60 - 0.000003).toFixed(6),
      '-i',
      path.join(dest, 'FOURFOLD-1080p60.mp4'),
      '-frames:v',
      '1',
      '-q:v',
      '1',
      '-pix_fmt',
      'yuvj444p',
      f,
    ])
  report.extracted.push({ id, frame: n, seconds: n / 60 })
}
fs.writeFileSync('review/media-check.json', JSON.stringify(report, null, 2))
console.log('all media checks passed')
