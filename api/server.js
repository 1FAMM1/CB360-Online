
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const ROOT = __dirname;

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;

  console.log('[SERVIDOR] Pedido recebido:', pathname);

  // =====================================================
  // PROXY IPMA
  // =====================================================
  if (pathname === '/api/ipma') {
    try {
      console.log('[PROXY IPMA] A consultar IPMA...');

      const resposta = await fetch(
        'https://www.ipma.pt/pt/riscoincendio/',
        {
          headers: {
            'User-Agent': 'Mozilla/5.0',
            'Accept': 'text/html'
          }
        }
      );

      const html = await resposta.text();

      console.log('[PROXY IPMA] Resposta:', resposta.status);
      console.log('[PROXY IPMA] HTML recebido:', html.length, 'caracteres');

      res.writeHead(resposta.status, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      });

      res.end(html);

    } catch (erro) {
      console.error('[PROXY IPMA] Erro:', erro);

      res.writeHead(500, {
        'Content-Type': 'text/plain; charset=utf-8'
      });

      res.end('Erro ao consultar o IPMA: ' + erro.message);
    }

    return;
  }

  // =====================================================
  // SERVIR O PAINEL E RESTANTES FICHEIROS
  // =====================================================
  let relativePath;

  try {
    relativePath = pathname === '/'
      ? 'painel.html'
      : decodeURIComponent(pathname).replace(/^\/+/, '');

  } catch (erro) {
    res.writeHead(400);
    res.end('Endereço inválido');
    return;
  }

  const filePath = path.resolve(ROOT, relativePath);

  if (
    filePath !== ROOT &&
    !filePath.startsWith(ROOT + path.sep)
  ) {
    res.writeHead(403);
    res.end('Acesso negado');
    return;
  }

  fs.readFile(filePath, (erro, data) => {
    if (erro) {
      console.log('[FICHEIRO] Não encontrado:', relativePath);

      res.writeHead(404, {
        'Content-Type': 'text/plain; charset=utf-8'
      });

      res.end('Ficheiro não encontrado');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();

    const types = {
      '.html': 'text/html; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
      '.webp': 'image/webp'
    };

    res.writeHead(200, {
      'Content-Type': types[ext] || 'application/octet-stream'
    });

    res.end(data);
  });
});

// =====================================================
// INICIAR SERVIDOR
// =====================================================
server.listen(PORT, '127.0.0.1', () => {
  console.log('----------------------------------------');
  console.log('CB360 PAINEL');
  console.log('Servidor disponível em:');
  console.log('http://localhost:' + PORT);
  console.log('----------------------------------------');
});
