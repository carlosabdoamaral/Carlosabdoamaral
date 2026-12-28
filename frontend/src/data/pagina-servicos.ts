import type { EtapaProcesso, ServicoSimples, Trabalho } from '@/types'

/** Conteúdo de /servicos: para donos de negócio de qualquer ramo, sem termos técnicos. */
export const paginaServicos = {
  rotulo: 'Serviços de tecnologia',
  tituloLinhas: ['Sites, sistemas e', 'aplicativos para', 'o seu negócio'],
  lead: 'Sou Carlos Amaral, desenvolvedor em Florianópolis. Conte como o seu negócio funciona hoje e eu ajudo a escolher o que faz sentido criar.',
  botaoTrabalhos: 'Ver trabalhos',
  servicosTitulo: 'O que posso fazer por você',
  trabalhosTitulo: 'Alguns trabalhos',
  trabalhosTexto: 'Todos estão no ar. Abra e veja como funcionam.',
  comoTitulo: 'Como funciona',
  contatoTitulo: 'Me conte o que você precisa',
  contatoTexto: 'Não precisa saber o nome técnico. Explique com as suas palavras o que quer melhorar.',
  mensagemWhatsapp: 'Olá, Carlos! Vi a página de serviços e quero conversar sobre o meu negócio.',
}

export const servicosSimples: ServicoSimples[] = [
  {
    icone: 'site',
    titulo: 'Sites',
    texto: 'Uma página com o que você faz, suas fotos, horários e um botão para o cliente chamar no WhatsApp.',
  },
  {
    icone: 'sistema',
    titulo: 'Sistemas',
    texto: 'Cadastros, agenda e relatórios em um lugar só, no lugar da planilha e do caderno.',
  },
  {
    icone: 'app',
    titulo: 'Aplicativos',
    texto: 'Um app para iPhone e Android, para os seus clientes ou para a sua equipe.',
  },
  {
    icone: 'agente',
    titulo: 'Automações',
    texto: 'Tarefas repetidas que passam a andar sozinhas, como responder dúvidas comuns e marcar horários.',
  },
]

export const trabalhos: Trabalho[] = [
  {
    projeto: 'gabriel-ramos',
    tipo: 'Cliente',
    texto: 'Site de um fotógrafo de Florianópolis. Ele coloca as fotos novas em uma pasta e o site se atualiza sozinho.',
  },
  {
    projeto: 'jo-barcelos',
    tipo: 'Cliente',
    texto: 'Site de uma terapeuta de Florianópolis, com preço, dúvidas comuns e agendamento pelo WhatsApp.',
  },
  {
    projeto: 'petlives',
    tipo: 'Projeto próprio',
    texto: 'Sistema para veterinários que atendem em campo, com fichas, agenda e alertas. Em desenvolvimento, com dados fictícios.',
  },
  {
    projeto: 'racer-academia',
    tipo: 'Protótipo',
    texto: 'Modelo de site para uma academia com três unidades, com planos, horários e um WhatsApp para cada endereço.',
  },
  {
    projeto: 'uma-noite-na-italia',
    tipo: 'Projeto próprio',
    texto: 'Site de lançamento de um livro digital de receitas, com uma receita grátis para experimentar.',
  },
]

export const comoFunciona: EtapaProcesso[] = [
  { verbo: 'Conversa', texto: 'Você me chama no WhatsApp e conta como é o negócio e o que quer melhorar.' },
  { verbo: 'Proposta', texto: 'Eu explico o que vou criar e o que está incluído, antes de começar.' },
  { verbo: 'Criação', texto: 'Eu construo e testo. Você vê, comenta e pede ajustes.' },
  { verbo: 'No ar', texto: 'Eu publico, com o endereço do seu negócio, e melhoro a partir do uso.' },
]
