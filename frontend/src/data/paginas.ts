import type { Pagina } from '@/types'

export const URL_SITE = 'https://carlosabdoamaral-site.web.app'

/** Título e descrição de cada página. Toda view lê daqui. */
export const paginas = {
  inicio: {
    caminho: '/',
    titulo: 'Carlos Amaral · Sites, apps e agentes de IA sob medida',
    descricao:
      'Desenvolvedor fullstack em Florianópolis com pós em Ciência de Dados e IA. Crio sites, apps, sistemas e agentes de IA que resolvem problemas reais.',
  },
  ironman: {
    caminho: '/ironman-com-ia',
    titulo: 'Meio Ironman com IA · Carlos Amaral',
    descricao:
      'Como usei Python, dados do Garmin e o Claude para acompanhar minha preparação para um meio Ironman em Florianópolis.',
  },
  livros: {
    caminho: '/livros',
    titulo: 'Livros · Carlos Amaral',
    descricao:
      'Cartas para Deus, Anotações que fiz no silêncio da minha alma e Além da Corrida. Livros físicos e digitais de Carlos Amaral.',
  },
  naoEncontrada: {
    caminho: '/404',
    titulo: 'Página não encontrada · Carlos Amaral',
    descricao: 'O endereço acessado não existe.',
  },
} satisfies Record<string, Pagina>
