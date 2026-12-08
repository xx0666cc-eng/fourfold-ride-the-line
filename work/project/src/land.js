import { rand, S, C, T, pi, lerp } from './loom.js'
// Ink, laid paper, brass watch plates, reef and the night harp. No image files.
export function atlas(gl) {
  const W = 2048,
    H = 1152,
    el = document.createElement('canvas')
  el.width = W
  el.height = H
  const ctx = el.getContext('2d'),
    r = rand(6201),
    tex = gl.createTexture(),
    tar = gl.TEXTURE_2D_ARRAY
  gl.bindTexture(tar, tex)
  gl.texStorage3D(tar, 12, gl.RGBA8, W, H, 10)
  gl.texParameteri(tar, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const sky = (...cs) => {
    let g = ctx.createLinearGradient(0, 0, 0, H)
    cs.forEach((c, i) => g.addColorStop(i / (cs.length - 1), c))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  }
  function line(ps, c, w = 1, fill = false) {
    ctx.beginPath()
    ps.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    if (fill) {
      ctx.fillStyle = c
      ctx.fill()
    } else {
      ctx.strokeStyle = c
      ctx.lineWidth = w
      ctx.stroke()
    }
  }
  function sun(x, y, a, c, fill = true, w = 1) {
    ctx.beginPath()
    ctx.arc(x, y, a, 0, T)
    ctx.fillStyle = ctx.strokeStyle = c
    ctx.lineWidth = w
    fill ? ctx.fill() : ctx.stroke()
  }
  function light(x, y, z, c) {
    let g = ctx.createRadialGradient(x, y, 0, x, y, z)
    g.addColorStop(0, c)
    g.addColorStop(1, c.slice(0, 7) + '00')
    ctx.fillStyle = g
    ctx.fillRect(x - z, y - z, z * 2, z * 2)
  }
  function peaks(base, size, c, seed, brush = false) {
    let points = []
    for (let x = 0; x <= W; x += 2) {
      let a = (x / W) * T,
        d = 0
      for (let i = 0; i < 9; i++) d += S(a * (2 ** i + 1) + seed * 3.37 * i + 2 * seed) * 0.53 ** i
      let y = base - size * (0.53 + 0.26 * d + 0.091 * S(a * 7))
      points.push([x, y])
      if (brush) {
        for (let j = 0; j < 4; j++) {
          let l = r() * r() * size * 0.72
          line(
            [
              [x, y + r() * 9],
              [x - 5, y + l * 0.3],
              [x - r() * 24, y + l],
            ],
            '#2735350b',
            r() * 2,
          )
        }
      }
    }
    line([...points, [W, H], [0, H]], c, 1, true)
  }
  for (let m = 0; m < 10; m++) {
    ctx.clearRect(0, 0, W, H)
    switch (m) {
      case 0:
        sky('#ecddbf', '#f6eed9', '#fff8e4', '#efdfbe')
        sun(669, 514, 85, '#d34c37')
        sun(669, 514, 92, '#b7443179', false, 1.1)
        for (let i = 0; i < 5; i++) peaks(720 + i * 47, 265 - i * 20, '#69767617', 11 + i, true)
        for (let j = 0; j < 11800; j++) {
          let x = r() * W,
            y = r() * H
          line(
            [
              [x, y],
              [x + r() * 19, y + (r() - 0.5) * 4],
            ],
            r() > 0.48 ? '#78593213' : '#ffffff80',
            r() * 0.8 + 0.2,
          )
        }
        break
      case 5:
        peaks(903, 201, '#32434434', 6, true)
        for (let j = 0; j < 194; j++) {
          let x = r() * W,
            y = 869 + r() * 165
          line(
            [
              [x, y],
              [x + r() * 125, y - 0.4],
            ],
            '#35423c34',
            0.3 + r() * 1.4,
          )
        }
        for (let j = 0; j < 15; j++) {
          let x = 380 + r() * 460,
            y = 466 + r() * 139
          line(
            [
              [x - 6, y - 3],
              [x, y],
              [x + 4, y - 4],
            ],
            '#293a39a0',
            1.3,
          )
        }
        break
      case 1:
        sky('#101016', '#201817', '#34211e', '#17151a')
        light(1060, 550, 543, '#97552a62')
        for (let j = 0; j < 1400; j++) sun(r() * W, r() * H, r() ** 4 * 2, '#ffc78948')
        break
      case 6:
        for (let i = 0; i < 18; i++) {
          let x = r() * W,
            y = r() * H,
            a = 72 + r() * 225
          for (let j = 0; j < 4; j++) sun(x, y, a - 9 * j, '#ffbc6433', false, j === 2 ? 3 : 1.3)
          for (let j = 0; j < 90; j++) {
            let t = (T * j) / 90,
              b = a - (j % 5 ? 13 : 28)
            line(
              [
                [x + C(t) * a, y + S(t) * a],
                [x + C(t) * b, y + S(t) * b],
              ],
              '#f6b56531',
              j % 5 ? 1.3 : 3.1,
            )
          }
        }
        break
      case 2:
        sky('#b5f1dd', '#3ccec8', '#087ca3', '#022f55')
        light(974, 370, 522, '#94ebdb6c')
        for (let j = 0; j < 80; j++) {
          let x = r() * W,
            a = r() * 55
          line(
            [
              [x, 0],
              [x + a, 0],
              [x - 187, 832],
              [x - 275, 832],
            ],
            '#dcffed08',
            1,
            true,
          )
        }
        for (let i = 0; i < 7; i++) peaks(980, 168 + i * 11, '#0038591c', i * 2)
        break
      case 7:
        peaks(1020, 240, '#00355876', 11)
        for (let i = 0; i < 520; i++) {
          let x = r() * W,
            y = r() * H,
            a = 1 + r() ** 5 * 6
          sun(x, y, a, '#c7fff642', false, 1)
          sun(x - a * 0.32, y - a * 0.6, a * 0.24, '#efffff80')
        }
        for (let j = 0; j < 48; j++) {
          let x = 960 + r() * 784,
            y = 537 + S(x / 170) * 134 + r() * 105,
            h = 4 + r() * 10
          line(
            [
              [x, y],
              [x - h, y - h * 0.3],
              [x - h * 1.7, y + h * 0.32],
              [x - h * 1.7, y - h * 0.36],
              [x - h, y + h * 0.27],
            ],
            '#064e665f',
            1,
            true,
          )
        }
        break
      case 3:
        sky('#09091d', '#171337', '#241445', '#0e1026')
        light(1352, 690, 568, '#6537c054')
        for (let i = 0; i < 1300; i++) {
          let x = r() * W,
            y = r() * H
          sun(x, y, 0.25 + r() ** 5 * 1.7, r() > 0.4 ? '#fbe0b86a' : '#b7bdff7c')
        }
        break
      case 8:
        for (let j = 0; j < 31; j++) {
          let ps = []
          for (let i = 0; i <= 256; i++) {
            let x = i * 8
            ps.push([x, 650 + j * 8 + S((T * i) / 256 + j * 0.053) * 168 + S((T * i) / 128) * 58])
          }
          line(ps, j % 7 ? '#ae8df32a' : '#f6b79262', j % 7 ? 1 : 1.3)
        }
        break
      case 4:
        sky('#141327', '#272348', '#674064', '#dd8262', '#161e3e')
        light(1370, 770, 461, '#ffbe7974')
        sun(1340, 662, 127, '#ffd99bc9')
        sun(1340, 662, 141, '#ffe2a361', false, 1.6)
        for (let j = 0; j < 690; j++) sun(r() * W, r() * 765, r() ** 4 * 1.83, '#ffd5bb83')
        peaks(927, 156, '#393255a1', 5)
        break
      case 9:
        peaks(965, 124, '#111933b2', 4)
        for (let i = 0; i < 920; i++) {
          let x = r() * W,
            y = 925 + r() * 225
          line(
            [
              [x, y],
              [x + r() * 104, y],
            ],
            '#ffa88526',
            r() + 0.32,
          )
        }
    }
    gl.texSubImage3D(tar, 0, 0, 0, m, W, H, 1, gl.RGBA, gl.UNSIGNED_BYTE, el)
  }
  gl.generateMipmap(tar)
  return tex
}
