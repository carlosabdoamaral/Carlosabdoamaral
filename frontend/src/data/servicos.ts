import type { Servico } from '@/types'

export const servicos: Servico[] = [
  {
    icone: 'agente',
    titulo: 'Agentes e automações com IA',
    texto: 'Atendimento, agendamento e rotinas que rodam sozinhas, ligadas ao WhatsApp, à agenda e aos seus dados.',
    entregas: ['Agentes com Claude', 'Integração WhatsApp', 'Google Agenda', 'RAG com seus documentos'],
  },
  {
    icone: 'site',
    titulo: 'Sites e landing pages',
    texto: 'Rápidos, encontráveis no Google e prontos para converter visita em contato.',
    entregas: ['SEO técnico', 'Pré-renderização', 'PWA', 'Analytics com LGPD'],
  },
  {
    icone: 'sistema',
    titulo: 'Sistemas sob medida',
    texto: 'Painéis, áreas internas e APIs para tirar o processo da planilha.',
    entregas: ['Spring Boot', 'Vue', 'PostgreSQL', 'Pipelines de dados'],
  },
  {
    icone: 'app',
    titulo: 'Apps mobile',
    texto: 'Aplicativos para iPhone e Android, nativos ou multiplataforma.',
    entregas: ['Swift e SwiftUI', 'Flutter', 'Firebase'],
  },
]
