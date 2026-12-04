import { readFile, rm, writeFile } from 'node:fs/promises';
import { renderizar } from '../dist-ssr/entry-server.js';

const ROTAS = { '/': 'index', '/cardapio': 'cardapio', '/sobre': 'sobre', '/carrinho': 'carrinho' };
const CABECA_PADRAO = /<title>.*?<\/title>\s*<meta\s+name="description"[^>]*>/s;
const TAGS_DE_CABECA = /^(?:<(?:title|meta|link)[^>]*>(?:[^<]*<\/title>)?)+/;

const modelo = await readFile('dist/index.html', 'utf8');

for (const [rota, arquivo] of Object.entries(ROTAS)) {
  const html = await renderizar(rota);
  const cabeca = html.match(TAGS_DE_CABECA)?.[0] ?? '';
  const corpo = html.slice(cabeca.length);
  const pagina = modelo
    .replace(CABECA_PADRAO, cabeca)
    .replace('<div id="root"></div>', `<div id="root">${corpo}</div>`);

  await writeFile(`dist/${arquivo}.html`, pagina);
}

await rm('dist-ssr', { recursive: true });
console.log(`Páginas pré-renderizadas: ${Object.keys(ROTAS).join(', ')}`);
