import type { UseHeadInput } from '@unhead/vue'
import type { Pagina } from '@/types'
import { URL_SITE } from '@/data/paginas'
import { perfil } from '@/data/perfil'

export function urlCanonica(caminho: string): string {
  return `${URL_SITE}${caminho === '/' ? '/' : caminho}`
}

/** JSON-LD da pessoa, igual em todas as páginas. */
export function jsonLdPessoa(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nome,
    alternateName: perfil.nomeCurto,
    jobTitle: perfil.cargo,
    email: `mailto:${perfil.email}`,
    image: `${URL_SITE}${perfil.foto}`,
    url: URL_SITE,
    address: { '@type': 'PostalAddress', addressLocality: 'Florianópolis', addressRegion: 'SC', addressCountry: 'BR' },
    sameAs: perfil.redes.map((r) => r.url),
    knowsAbout: ['Inteligência Artificial', 'Agentes de IA', 'Desenvolvimento web', 'Apps mobile', 'Engenharia de dados'],
  }
}

/** Objeto para useHead a partir dos metadados de `data/paginas.ts`. */
export function montarHead(pagina: Pagina, extras: Record<string, unknown>[] = []): UseHeadInput {
  const url = urlCanonica(pagina.caminho)
  const imagem = `${URL_SITE}${perfil.foto}`
  return {
    title: pagina.titulo,
    htmlAttrs: { lang: 'pt-BR' },
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: pagina.descricao },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: pagina.titulo },
      { property: 'og:description', content: pagina.descricao },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imagem },
      { property: 'og:locale', content: 'pt_BR' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    script: [jsonLdPessoa(), ...extras].map((g) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(g),
    })),
  }
}
