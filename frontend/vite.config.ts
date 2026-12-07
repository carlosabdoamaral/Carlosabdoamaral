import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // vue-facing-decorator: decorators legados (experimentalDecorators) transpilados pelo oxc.
  oxc: { decorator: { legacy: true } },
  // Pacote CJS: embutido no bundle SSR do vite-ssg.
  ssr: { noExternal: ['vue-facing-decorator', '@phosphor-icons/vue'] },
  plugins: [
    vue(),
    VitePWA({
      // autoUpdate: versão nova assume sozinha (skipWaiting + clientsClaim) e a página recarrega.
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'Carlos Amaral · Desenvolvimento com IA',
        short_name: 'Carlos Amaral',
        description: 'Sites, apps, sistemas e agentes de IA sob medida.',
        lang: 'pt-BR',
        theme_color: '#121214',
        background_color: '#121214',
        display: 'standalone',
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      // Sem fallback de navegação: cada rota tem HTML próprio pré-renderizado (flat) e o 404 é do Firebase.
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,webp,woff2}'],
        navigateFallback: null,
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'flat',
    // Pré-renderiza todas as rotas fixas e a 404 (servida pelo Firebase para endereços inexistentes).
    includedRoutes: (caminhos) => [...caminhos.filter((c) => !c.includes(':')), '/404'],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.ts'],
  },
})
