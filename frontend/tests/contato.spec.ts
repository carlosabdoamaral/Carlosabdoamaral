import { describe, expect, it } from 'vitest'
import { linkEmail, urlSegura } from '@/utils/contato'

describe('linkEmail', () => {
  it('codifica assunto e corpo sem usar +', () => {
    const url = linkEmail('a@b.com', 'Projeto pelo site', 'Olá, tudo bem?')
    expect(url).toBe('mailto:a@b.com?subject=Projeto%20pelo%20site&body=Ol%C3%A1%2C%20tudo%20bem%3F')
  })
})

describe('urlSegura', () => {
  it('aceita só http(s)', () => {
    expect(urlSegura('https://exemplo.com/x')).toBe('https://exemplo.com/x')
    expect(urlSegura('javascript:alert(1)')).toBeNull()
    expect(urlSegura('')).toBeNull()
    expect(urlSegura('não é url')).toBeNull()
  })
})
