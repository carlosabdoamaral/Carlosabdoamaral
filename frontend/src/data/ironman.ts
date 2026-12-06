import type { Numero } from '@/types'

// Fonte: atividades registradas no Garmin Connect (relógio do atleta), não resultado oficial.
export const ironman = {
  chamada: 'Meio Ironman com a IA no meu treino',
  resumo:
    'Em 18 de outubro de 2026 completei 1,9 km de natação no mar, 90 km de bike e 21,1 km de corrida em Florianópolis. A IA acompanhou a preparação comigo.',
  tempoTotal: '7h28',
  tempoNota: 'Tempo aproximado medido pelo relógio, da largada ao fim da corrida.',
  provas: [
    { valor: '1,9', unidade: 'km', rotulo: 'natação em mar aberto' },
    { valor: '90', unidade: 'km', rotulo: 'ciclismo' },
    { valor: '21,1', unidade: 'km', rotulo: 'corrida' },
  ] satisfies Numero[],
  parciais: [
    { modalidade: 'Natação', tempo: '48:38' },
    { modalidade: 'Ciclismo', tempo: '3:49:59' },
    { modalidade: 'Corrida', tempo: '2:39:49' },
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
  licao:
    'É o mesmo jeito que trabalho com clientes: a IA tira o trabalho repetitivo do caminho, e a decisão fica com quem conhece o objetivo.',
}
