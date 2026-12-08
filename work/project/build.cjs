const fs = require('fs')
require('esbuild').buildSync({
  entryPoints: ['src/entry.js'],
  bundle: true,
  minify: true,
  charset: 'utf8',
  outfile: 'fourfold.js',
  legalComments: 'inline',
  target: 'es2020',
})
fs.writeFileSync(
  'standalone.html',
  fs
    .readFileSync('index.html', 'utf8')
    .replace(
      '<script src="fourfold.js"></script>',
      () =>
        '<script>' +
        fs.readFileSync('fourfold.js', 'utf8').replaceAll('</script>', '<\\/script>') +
        '</script>',
    ),
)
fs.appendFileSync(
  'standalone.html',
  '\n<!--\n' + fs.readFileSync('node_modules/three/LICENSE', 'utf8') + '\n-->\n',
)
