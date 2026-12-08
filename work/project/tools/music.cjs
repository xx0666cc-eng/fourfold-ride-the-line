const fs = require('fs'),
  path = require('path')
let code = require('esbuild').buildSync({
  entryPoints: ['src/music.js'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
}).outputFiles[0].text
let moduleObj = { exports: {} }
Function('module', 'require', code)(moduleObj, require)
const { mixdown, events, SR } = moduleObj.exports,
  [L, R] = mixdown()
let n = L.length,
  s = Buffer.alloc(44 + n * 4)
s.write('RIFF', 0)
s.writeUInt32LE(36 + n * 4, 4)
s.write('WAVEfmt ', 8)
s.writeUInt32LE(16, 16)
s.writeUInt16LE(1, 20)
s.writeUInt16LE(2, 22)
s.writeUInt32LE(SR, 24)
s.writeUInt32LE(SR * 4, 28)
s.writeUInt16LE(4, 32)
s.writeUInt16LE(16, 34)
s.write('data', 36)
s.writeUInt32LE(n * 4, 40)
let peak = 0
for (let i = 0; i < n; i++) {
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]))
  s.writeInt16LE(Math.round(32767 * L[i]), 44 + i * 4)
  s.writeInt16LE(Math.round(32767 * R[i]), 46 + i * 4)
}
fs.writeFileSync('score.wav', s)
fs.writeFileSync('events.json', JSON.stringify(events, null, 1))
console.log(
  events.length,
  events.filter((e) => e.voice === 'line' || e.voice === 'bell'),
  peak,
)
