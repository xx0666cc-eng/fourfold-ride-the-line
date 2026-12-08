// Optional source preview. The double-click edition needs no HTTP service.
const fs = require('fs'),
  path = require('path'),
  http = require('http')
const port = Number(process.env.PORT || 8077)
http
  .createServer((req, res) => {
    if (req.url === '/favicon.ico') {
      res.writeHead(204)
      res.end()
      return
    }
    let file = new URL(req.url, 'http://127.0.0.1').pathname.slice(1) || 'source.html'
    if (!/^(source\.html|(src|vendor)\/[a-zA-Z0-9-.]+\.js)$/.test(file) || !fs.existsSync(file)) {
      res.writeHead(404)
      res.end()
      return
    }
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader(
      'Content-Type',
      file.endsWith('.js') ? 'text/javascript;charset=UTF-8' : 'text/html;charset=UTF-8',
    )
    res.end(fs.readFileSync(file))
  })
  .listen(port, '127.0.0.1', () =>
    console.log('FOURFOLD  http://127.0.0.1:' + port + '/   |   Ctrl+C to stop'),
  )
