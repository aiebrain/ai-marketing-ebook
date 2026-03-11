const http = require('http');
const fs = require('fs');
const path = require('path');
const BASE = 'C:/Users/aibra/projects/ebook-appstore';
http.createServer((req, res) => {
  const filePath = req.url === '/' ? path.join(BASE, 'index.html') : path.join(BASE, req.url);
  try {
    const data = fs.readFileSync(filePath);
    const ext = path.extname(filePath);
    const mime = ext === '.html' ? 'text/html' : ext === '.png' ? 'image/png' : 'text/plain';
    res.writeHead(200, {'Content-Type': mime});
    res.end(data);
  } catch(e) {
    res.writeHead(404); res.end('Not found');
  }
}).listen(4500, () => console.log('OK'));
