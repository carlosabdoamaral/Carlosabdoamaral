// Pós-build: 404.html na raiz (Firebase), sitemap.xml e llms.txt a partir de data/.
import { copyFileSync, writeFileSync } from 'node:fs'
import { paginas, URL_SITE } from '../src/data/paginas.ts'
import { perfil, sobre } from '../src/data/perfil.ts'
import { servicos } from '../src/data/servicos.ts'
import { projetos } from '../src/data/projetos.ts'

copyFileSync('dist/404/index.html', 'dist/404.html')

const indexaveis = [paginas.inicio, paginas.ironman, paginas.livros]
const hoje = new Date().toISOString().slice(0, 10)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexaveis
    .map((p) => `  <url><loc>${URL_SITE}${p.caminho}</loc><lastmod>${hoje}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)

writeFileSync(
  'dist/llms.txt',
  [
    `# ${perfil.nomeCurto}`,
    '',
    `> ${paginas.inicio.descricao}`,
    '',
    ...sobre.paragrafos,
    '',
    '## Serviços',
    ...servicos.map((s) => `- ${s.titulo}: ${s.texto}`),
    '',
    '## Projetos',
    ...projetos.map((p) => `- ${p.titulo} (${p.cliente}): ${p.resumo}${p.link ? ` ${p.link}` : ''}`),
    '',
    '## Páginas',
    ...indexaveis.map((p) => `- [${p.titulo}](${URL_SITE}${p.caminho}): ${p.descricao}`),
    '',
    `Contato: ${perfil.email}`,
    '',
  ].join('\n'),
)
console.log('pós-build: 404.html, sitemap.xml, llms.txt')
