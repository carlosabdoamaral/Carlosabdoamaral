// Pós-build: sitemap.xml e llms.txt a partir de data/.
import { writeFileSync } from 'node:fs'
import { paginas, URL_SITE } from '../src/data/paginas.ts'
import { perfil, sobre } from '../src/data/perfil.ts'
import { servicos } from '../src/data/servicos.ts'
import { projetos } from '../src/data/projetos.ts'

const indexaveis = [paginas.inicio, paginas.servicos, paginas.ironman, paginas.livros]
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
    `Contato: ${perfil.email} ou WhatsApp https://wa.me/${perfil.whatsapp}`,
    '',
  ].join('\n'),
)
console.log('pós-build: sitemap.xml, llms.txt')
