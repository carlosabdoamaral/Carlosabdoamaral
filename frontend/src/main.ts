import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import App from './App.vue'
import { rotas } from './router/rotas'
import { ponteiro } from './services/movimento'
import { revelar } from './services/revelar'
import { ligarTransicoes } from './services/transicao'
import './styles/base.css'

export const createApp = ViteSSG(
  App,
  {
    routes: rotas,
    base: import.meta.env.BASE_URL,
    scrollBehavior: (to, from, salva) => {
      // Entre páginas a posição muda na hora; dentro da mesma, a rolagem é suave (CSS).
      const behavior = to.path === from.path ? 'auto' : 'instant'
      return { ...(salva ?? (to.hash ? { el: to.hash } : { top: 0 })), behavior }
    },
  },
  ({ app, router, isClient }) => {
    app.directive('revelar', revelar)
    app.directive('ponteiro', ponteiro)
    if (!isClient) return
    ligarTransicoes(router)
    // PWA em autoUpdate: a versão nova assume sozinha e a página recarrega.
    if (import.meta.env.PROD) void import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }))
  },
)
