import type { RouteRecordRaw } from 'vue-router'
import InicioView from '@/views/InicioView.vue'

// Só a home entra no bundle inicial; as demais views são lazy.
export const rotas: RouteRecordRaw[] = [
  { path: '/', name: 'inicio', component: InicioView },
  { path: '/servicos', name: 'servicos', component: () => import('@/views/ServicosView.vue') },
  { path: '/ironman-com-ia', name: 'ironman', component: () => import('@/views/IronmanView.vue') },
  { path: '/livros', name: 'livros', component: () => import('@/views/LivrosView.vue') },
  { path: '/:caminho(.*)*', name: 'nao-encontrada', component: () => import('@/views/NaoEncontradaView.vue') },
]
