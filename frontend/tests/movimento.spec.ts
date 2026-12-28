import { describe, expect, it, vi } from 'vitest'
import { hero } from '@/data/hero'
import { paginaServicos } from '@/data/pagina-servicos'
import { valorEm } from '@/utils/contagem'

describe('contagem', () => {
  it('mantém o formato do valor final', () => {
    expect(valorEm('1,9', 0)).toBe('0,0')
    expect(valorEm('21,1', 0.5)).toBe('10,6')
    expect(valorEm('541', 0.5)).toBe('271')
    expect(valorEm('7:28:46', 0.5)).toBe('3:44:23')
  })
  it('termina exatamente no valor do texto', () => {
    for (const v of ['1,9', '90', '21,1', '7:28:46']) expect(valorEm(v, 1)).toBe(v)
  })
})

describe('títulos em linhas', () => {
  it('formam as frases aprovadas', () => {
    expect(hero.tituloLinhas.join(' ')).toBe('Sites, apps e agentes de IA que trabalham pelo seu negócio')
    expect(paginaServicos.tituloLinhas.join(' ')).toBe('Sites, sistemas e aplicativos para o seu negócio')
  })
})

describe('v-revelar', () => {
  it('não esconde o que já estava pintado na primeira carga', async () => {
    vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} })
    const { revelar } = await import('@/services/revelar')
    const el = document.createElement('p')
    const montar = revelar as unknown as { mounted: (e: HTMLElement, b: { value?: number }) => void }
    montar.mounted(el, {})
    expect(el.classList.contains('visivel')).toBe(true)
    vi.unstubAllGlobals()
  })
})
