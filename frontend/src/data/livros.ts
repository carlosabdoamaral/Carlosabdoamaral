import type { Livro } from '@/types'

export const livrosTitulo = 'Também escrevo livros'
export const livrosTexto =
  'Espiritualidade, silêncio e disciplina. Os mesmos valores que levo para cada projeto.'

export const livros: Livro[] = [
  {
    id: 'cartas-para-deus',
    titulo: 'Cartas para Deus',
    categoria: 'Espiritualidade cristã',
    resumo:
      'Reflexões escritas como cartas antigas, entregues à mão, para lembrar cada pessoa de que ela é vista, amada e acolhida pelo Pai.',
    capa: '/img/livro-cartas-para-deus.webp',
    compras: [
      { rotulo: 'Livro físico', url: 'https://pay.hotmart.com/W105987188Q' },
      { rotulo: 'E-book', url: 'https://pay.hotmart.com/U105959798T' },
    ],
  },
  {
    id: 'silencio-da-alma',
    titulo: 'Anotações que fiz no silêncio da minha alma',
    categoria: 'Literatura contemplativa',
    resumo:
      'Um livro para ser vivido: cada capítulo termina com reflexões práticas para meditar e aplicar na sua jornada espiritual.',
    capa: '/img/livro-silencio-da-alma.webp',
    compras: [{ rotulo: 'Amazon', url: 'https://www.amazon.com/dp/B0G4C8V1JS' }],
  },
  {
    id: 'alem-da-corrida',
    titulo: 'Além da Corrida',
    categoria: 'Reflexão humana',
    resumo:
      'O que a corrida me ensinou sobre procrastinação e mentalidade, e como aplicar essas lições fora das pistas.',
    capa: '/img/livro-alem-da-corrida.webp',
    compras: [{ rotulo: 'E-book', url: 'https://pay.hotmart.com/X97524329M' }],
  },
]
