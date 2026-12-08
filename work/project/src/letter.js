// A plotter alphabet in a 6 by 10 grid. UI lettering and signature share these strokes.
export const letters = {
  A: '0A307A/1656',
  B: '0A005061635405/045465685A0A',
  C: '6101200010091A5A69',
  D: '0A004061694A0A',
  E: '60000A6A/0555',
  F: '60000A/0555',
  G: '61201001091A5A696535',
  H: '000A/6000606A/0565',
  I: '0060/303A/0A6A',
  J: '006060591A09',
  K: '000A/60046A',
  L: '000A6A',
  M: '0A0035606A',
  N: '0A006A60',
  O: '105061695A1A090110',
  P: '0A005061645505',
  Q: '105061695A1A090110/476B',
  R: '0A005061645505/356A',
  S: '6110100103145667695A1A09',
  T: '0060/303A',
  U: '00091A5A6960',
  V: '003A60',
  W: '001A355A60',
  X: '006A/600A',
  Y: '003560/353A',
  Z: '00600A6A',
  0: '105061695A1A090110/0852',
  1: '12303A/1A5A',
  2: '011050616355070A6A',
  3: '0010506163355566695A0A',
  4: '504006665A/505A',
  5: '6000054566695A1A09',
  6: '501003091A5A6965450514',
  7: '00601A',
  8: '105061635505146361501001031405091A5A696655',
  9: '65150401105061693A1A',
  '·': '3536',
  '-': '1565',
  '/': '0A60',
  ':': '3233/3738',
  '.': '3A39',
  '@': '8676563432252728475754587873827040200105193A7A',
  l: '2030394A',
  i: '343A/3132',
  o: '14245465695A2A191514',
  t: '31384A5A/1454',
  e: '1767442415192A5A',
}
letters.H = '000A/606A/0565'
letters.C = '61501001091A5A69'
letters.G = '61501001091A5A696535'
export function glyphs(text, fn) {
  let x = 0
  for (let c of text) {
    let g = letters[c]
    if (g)
      for (let seg of g.split('/')) {
        let arr = []
        for (let i = 0; i + 1 < seg.length; i += 2)
          arr.push([x + parseInt(seg[i], 16), parseInt(seg[i + 1], 16)])
        fn(arr)
      }
    x += c === ' ' ? 5 : c === 'i' || c === 'l' ? 5.35 : c === '@' ? 11 : 9.2
  }
  return x - 2
}
export function word(text) {
  let d = '',
    w = glyphs(text, (p) => (d += 'M' + p.map((a) => a.join(',')).join('L')))
  return (
    '<svg class="word" aria-hidden="true" viewBox="-1 -1 ' +
    (w + 1.5) +
    ' 12" style="width:' +
    (w + 1.5) / 12 +
    'em"><path d="' +
    d +
    '"/></svg>'
  )
}
