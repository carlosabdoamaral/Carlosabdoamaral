import type { Pagina } from '@/types'

export const URL_SITE = 'https://carlosabdoamaral.com'

/** Título e descrição de cada página. Toda view lê daqui. */
export const paginas = {
  inicio: {
    caminho: '/',
    titulo: 'Carlos Amaral · Sites, apps e agentes de IA sob medida',
    descricao:
      'Desenvolvedor fullstack em Florianópolis com pós em Ciência de Dados e IA. Crio sites, apps, sistemas e agentes de IA que resolvem problemas reais.',
  },
  servicos: {
    caminho: '/servicos',
    titulo: 'Sites, sistemas e aplicativos para o seu negócio · Carlos Amaral',
    descricao:
      'Serviços de tecnologia para pequenos negócios e empresas: sites, sistemas, aplicativos e automações. Veja trabalhos reais e chame no WhatsApp.',
  },
  ironman: {
    caminho: '/ironman-com-ia',
    titulo: 'IRONMAN 70.3 com IA · Carlos Amaral',
    descricao:
      'Como usei Python, dados do Garmin e o Claude para acompanhar minha preparação para o IRONMAN 70.3 Florianópolis.',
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
