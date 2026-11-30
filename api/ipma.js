
export default async function handler(req, res) {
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

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    return res.status(resposta.status).send(html);

  } catch (erro) {
    console.error('[PROXY IPMA] Erro:', erro);

    return res.status(500).json({
      error: 'Erro ao consultar o IPMA',
      message: erro.message
    });
  }
}
