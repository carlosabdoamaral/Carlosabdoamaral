import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import App from './App.vue'
import { rotas } from './router/rotas'
import { revelar } from './services/revelar'
import './styles/base.css'

export const createApp = ViteSSG(
  App,
  {
    routes: rotas,
    base: import.meta.env.BASE_URL,
    scrollBehavior: (to, _from, salva) => salva ?? (to.hash ? { el: to.hash } : { top: 0 }),
  },
  ({ app, isClient }) => {
    app.directive('revelar', revelar)
    if (!isClient) return
    document.documentElement.classList.add('js')
    // PWA em autoUpdate: a versão nova assume sozinha e a página recarrega.
    if (import.meta.env.PROD) void import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }))
  },
)
