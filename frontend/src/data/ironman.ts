import type { FotoProva, Numero } from '@/types'

// Fonte do resultado: certificado oficial do IRONMAN 70.3 Florianópolis 2026.
// Fonte da preparação: atividades registradas no Garmin Connect.
export const ironman = {
  prova: 'IRONMAN 70.3 Florianópolis',
  chamada: 'IRONMAN 70.3 com a IA no meu treino',
  resumo:
    'Em 18 de outubro de 2026 cruzei a linha de chegada do IRONMAN 70.3 Florianópolis: 1,9 km de natação no mar, 90 km de bike e 21,1 km de corrida. A IA acompanhou a preparação comigo.',
  tempoTotal: '7:28:46',
  tempoNota: 'Tempos oficiais do certificado da prova. O total inclui as transições.',
  provas: [
    { valor: '1,9', unidade: 'km', rotulo: 'natação em mar aberto' },
    { valor: '90', unidade: 'km', rotulo: 'ciclismo' },
    { valor: '21,1', unidade: 'km', rotulo: 'corrida' },
  ] satisfies Numero[],
  parciais: [
    { modalidade: 'Natação', tempo: '48:25' },
    { modalidade: 'Ciclismo', tempo: '3:50:46' },
    { modalidade: 'Corrida', tempo: '2:39:45' },
  ],
  preparacao: [
    { valor: '85', unidade: '', rotulo: 'atividades registradas em 12 meses' },
    { valor: '541', unidade: 'km', rotulo: 'somando corrida, bike e natação' },
    { valor: '54', unidade: 'h', rotulo: 'de treino, academia incluída' },
  ] satisfies Numero[],
  comoAIAjudou: [
    {
      titulo: 'Dados do relógio viraram base de análise',
      texto:
        'Escrevi um exportador em Python que puxa atividades e métricas do Garmin Connect e grava tudo numa camada Bronze, no mesmo padrão Medallion que uso em engenharia de dados.',
    },
    {
      titulo: 'Claude conectado ao Garmin',
      texto:
        'Com o Claude ligado à minha conta Garmin, eu perguntava sobre volume, ritmo e recuperação em linguagem natural, sem abrir planilha.',
    },
    {
      titulo: 'Decisão continua humana',
      texto:
        'A IA organizou os dados e apontou tendências. Cada ajuste no treino e cada quilômetro da prova continuaram sendo decisão minha.',
    },
  ],
  fotos: [
    {
      id: 'natacao',
      legenda: 'Saída da natação',
      alt: 'Carlos de roupa de neoprene saindo do mar na areia da praia, sob o pórtico da prova',
    },
    {
      id: 'bike',
      legenda: '90 km de bike',
      alt: 'Carlos pedalando de capacete branco com a ponte Hercílio Luz ao fundo',
    },
    {
      id: 'corrida',
      legenda: '21,1 km de corrida',
      alt: 'Carlos correndo de boné e óculos escuros, apontando para a câmera, com o número 899',
    },
    {
      id: 'chegada',
      legenda: 'Linha de chegada',
      alt: 'Carlos comemorando na linha de chegada, sob o placar oficial do IRONMAN 70.3 Florianópolis',
    },
  ] satisfies FotoProva[],
  fotoFinisher: {
    src: '/img/ironman/finisher-1200.webp',
    srcPequena: '/img/ironman/finisher-640.webp',
    alt: 'Carlos mostrando a medalha de finisher do IRONMAN 70.3 Florianópolis 2026, em frente ao painel FINISHER',
  },
  licao:
    'É o mesmo jeito que trabalho com clientes: a IA tira o trabalho repetitivo do caminho, e a decisão fica com quem conhece o objetivo.',
}
