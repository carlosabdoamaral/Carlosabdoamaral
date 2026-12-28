export interface Pagina {
  caminho: string
  titulo: string
  descricao: string
}

export interface LinkExterno {
  rotulo: string
  url: string
}

export type IconeServico = 'site' | 'app' | 'sistema' | 'agente'

export interface Servico {
  icone: IconeServico
  titulo: string
  texto: string
  entregas: string[]
}

export interface Projeto {
  id: string
  titulo: string
  cliente: string
  resumo: string
  problema: string
  solucao: string
  stack: string[]
  imagem: string | null
  imagemAlt: string
  link: string | null
  destaque: boolean
}

export interface EtapaProcesso {
  verbo: string
  texto: string
}

export interface Numero {
  valor: string
  unidade: string
  rotulo: string
}

export interface Livro {
  id: string
  titulo: string
  categoria: string
  resumo: string
  capa: string
  compras: LinkExterno[]
}

export interface Perfil {
  nome: string
  nomeCurto: string
  cargo: string
  cidade: string
  email: string
  /** Só dígitos, com código do país. */
  whatsapp: string
  foto: string
  fotoAlt: string
  redes: LinkExterno[]
}

export interface FotoProva {
  id: string
  legenda: string
  alt: string
}
