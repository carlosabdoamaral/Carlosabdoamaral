import type { Projeto } from '@/types'

export const projetosTitulo = 'Projetos recentes'

export const projetos: Projeto[] = [
  {
    id: 'fabrica-landing-pages',
    titulo: 'Fábrica de Landing Pages',
    cliente: 'Produto próprio',
    resumo:
      'Uma linha de montagem com 10 agentes de IA que transforma nome da empresa e links em uma landing page publicada e testada.',
    problema:
      'Pesquisa, texto, design, código, SEO, analytics, testes e publicação feitos à mão deixam uma landing page lenta e cara para pequenos negócios.',
    solucao:
      'Um orquestrador delega para agentes de pesquisa, estratégia, copy, design, código, SEO, analytics e QA. O CI reprova a entrega se o Lighthouse mobile ficar abaixo de 90 em performance ou de 100 em SEO.',
    stack: ['Claude Code', 'Vue 3', 'vite-ssg', 'GitHub Actions', 'Lighthouse CI', 'Playwright'],
    imagem: null,
    imagemAlt: '',
    link: null,
    destaque: true,
  },
  {
    id: 'jo-barcelos',
    titulo: 'Jô Barcelos',
    cliente: 'Terapeuta em Florianópolis',
    resumo: 'Landing page com agendamento em um toque pelo WhatsApp, feita pela Fábrica.',
    problema: 'Atendimento só pelo Instagram, sem um lugar claro para método, preço e horários.',
    solucao:
      'Página pré-renderizada com proposta, preço, passos para agendar, FAQ e mensagens de WhatsApp prontas para cada contexto.',
    stack: ['Vue 3', 'SEO com JSON-LD', 'PWA', 'LGPD'],
    imagem: '/img/projeto-jo-barcelos.webp',
    imagemAlt: 'Página inicial do site da Jô Barcelos com o título Ninguém prospera reclamando',
    link: 'https://carlosabdoamaral.github.io/Jo-Barcelos/',
    destaque: false,
  },
  {
    id: 'racer-academia',
    titulo: 'Racer Academia',
    cliente: 'Protótipo para rede com 3 unidades',
    resumo: 'Landing de academia com planos por unidade e um WhatsApp para cada endereço.',
    problema: 'Informações espalhadas entre diretórios e apps de benefício, sem uma página clara.',
    solucao:
      'Modalidades, diferenciais e FAQ com horários e endereços. Lighthouse mobile 100 nas quatro categorias.',
    stack: ['Vue 3', 'WebP responsivo', 'Lighthouse 100'],
    imagem: '/img/projeto-racer.webp',
    imagemAlt: 'Página inicial da Racer Academia com o título Você de bem com a vida, em 3 unidades',
    link: 'https://carlosabdoamaral.github.io/lp-racer-academias/',
    destaque: false,
  },
  {
    id: 'uma-noite-na-italia',
    titulo: 'Uma Noite na Itália em Casa',
    cliente: 'Infoproduto próprio',
    resumo: 'Site de lançamento de um e-book de receitas, com receita grátis e pré-venda.',
    problema: 'Lançar um produto digital e formar audiência antes de abrir as vendas.',
    solucao: 'Site com narrativa pessoal, sumário do livro, receita grátis, blog e dados estruturados de livro.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Schema.org'],
    imagem: '/img/projeto-uma-noite-na-italia.webp',
    imagemAlt: 'Página inicial do site Uma Noite na Itália em Casa com ilustração de um casal cozinhando',
    link: 'https://carlosabdoamaral.github.io/uma-noite-na-italia/',
    destaque: false,
  },
  {
    id: 'atendente-whatsapp',
    titulo: 'Atendente de WhatsApp com IA',
    cliente: 'Proposta em planejamento',
    resumo: 'Assistente que vai responder dúvidas e pré-agendar sessões direto na Google Agenda.',
    problema: 'Cliente que espera resposta no WhatsApp desiste e marca com outra pessoa.',
    solucao:
      'Se a profissional não responder em 30 minutos, o agente assume. Preços e horários virão do sistema, nunca da IA, e conversas sensíveis irão direto para ela.',
    stack: ['Claude', 'Evolution API', 'Google Calendar', 'Docker'],
    imagem: null,
    imagemAlt: '',
    link: null,
    destaque: false,
  },
  {
    id: 'outbreak-lens',
    titulo: 'Outbreak Lens',
    cliente: 'Projeto aberto',
    resumo: 'Pipeline de dados abertos do SUS sobre dengue, zika, chikungunya e febre amarela.',
    problema: 'Dados epidemiológicos brutos e fragmentados dificultam ver a incidência por município.',
    solucao: 'Arquitetura Medallion no Databricks com modelo estrela pronto para BI e job semanal.',
    stack: ['Databricks', 'PySpark', 'Delta Lake', 'Asset Bundles'],
    imagem: null,
    imagemAlt: '',
    link: 'https://github.com/carlosabdoamaral/outbreak-lens',
    destaque: false,
  },
]

/** Etapas do pipeline da Fábrica de Landing Pages, na ordem em que os agentes atuam. */
export const agentesFabrica = ['Pesquisa', 'Estratégia', 'Copy', 'Design', 'Código', 'SEO', 'Analytics', 'QA', 'Deploy', 'Social']
