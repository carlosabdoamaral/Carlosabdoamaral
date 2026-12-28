import type { Perfil } from '@/types'

export const perfil: Perfil = {
  nome: 'Carlos Alberto Barcelos do Amaral',
  nomeCurto: 'Carlos Amaral',
  cargo: 'Desenvolvedor fullstack e de soluções com IA',
  cidade: 'Florianópolis, SC',
  email: 'carlosabdoamaral@gmail.com',
  whatsapp: '5548999734977',
  foto: '/img/carlos.webp',
  fotoAlt: 'Carlos Amaral sorrindo, de gorro branco, em frente à Fontana di Trevi à noite',
  redes: [
    { rotulo: 'LinkedIn', url: 'https://www.linkedin.com/in/carlosabdoamaral/' },
    { rotulo: 'GitHub', url: 'https://github.com/carlosabdoamaral' },
    { rotulo: 'Instagram', url: 'https://instagram.com/carlosamaral._' },
    { rotulo: 'YouTube', url: 'https://www.youtube.com/@carlosabdoamaral' },
  ],
}

export const sobre = {
  titulo: 'Engenharia de software com a IA no time',
  paragrafos: [
    'Sou analista e desenvolvedor de sistemas, com pós-graduação em Ciência de Dados e Inteligência Artificial. Trabalho com Java e Spring Boot, TypeScript com Vue e Angular, Python, Flutter e Swift.',
    'No dia a dia construo sistemas internos, pipelines de dados e agentes de IA para uma instituição de inovação. Fora dela, monto sites, apps e automações para quem quer resolver um problema real sem montar uma equipe inteira.',
  ],
}
