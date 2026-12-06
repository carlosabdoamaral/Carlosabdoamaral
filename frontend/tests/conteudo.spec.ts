import { describe, expect, it } from 'vitest'
import { perfil, sobre } from '@/data/perfil'
import { servicos } from '@/data/servicos'
import { projetos } from '@/data/projetos'
import { livros } from '@/data/livros'
import { ironman } from '@/data/ironman'
import { etapas, processoTexto, processoTitulo } from '@/data/processo'
import { paginas } from '@/data/paginas'
import { urlSegura } from '@/utils/contato'

const todoTexto = JSON.stringify({ perfil, sobre, servicos, projetos, livros, ironman, etapas, processoTexto, processoTitulo, paginas })

describe('conteúdo', () => {
  it('não usa travessões', () => {
    expect(todoTexto).not.toMatch(/[–—]/)
  })

  it('todos os links externos são http(s) válidos', () => {
    const links = [
      ...perfil.redes.map((r) => r.url),
      ...projetos.flatMap((p) => (p.link ? [p.link] : [])),
      ...livros.flatMap((l) => l.compras.map((c) => c.url)),
    ]
    for (const l of links) expect(urlSegura(l), l).not.toBeNull()
  })

  it('projeto com imagem tem texto alternativo', () => {
    for (const p of projetos.filter((x) => x.imagem)) expect(p.imagemAlt.length).toBeGreaterThan(10)
  })

  it('há exatamente um projeto em destaque e ids únicos', () => {
    expect(projetos.filter((p) => p.destaque)).toHaveLength(1)
    expect(new Set(projetos.map((p) => p.id)).size).toBe(projetos.length)
  })

  it('títulos e descrições de página têm tamanho bom para SEO', () => {
    for (const p of Object.values(paginas)) {
      expect(p.titulo.length).toBeLessThanOrEqual(65)
      expect(p.descricao.length).toBeLessThanOrEqual(170)
    }
  })
})
