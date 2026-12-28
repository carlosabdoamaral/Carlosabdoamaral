import { nextTick } from 'vue'
import type { Router } from 'vue-router'
import { movimentoLigado } from '@/services/movimento'

/** Troca de página com View Transitions. Sem suporte, ou com menos movimento, a troca é direta. */
export function ligarTransicoes(router: Router): void {
  if (typeof document.startViewTransition !== 'function') return
  let terminar: (() => void) | null = null
  // O gesto de voltar do iPhone já anima: não animar duas vezes.
  let gestoNativo = false
  window.addEventListener('popstate', (e) => (gestoNativo = !!e.hasUAVisualTransition), { capture: true })

  router.beforeResolve((para, de) => {
    const pular = gestoNativo || !de.matched.length || para.path === de.path || !movimentoLigado()
    gestoNativo = false
    if (pular) return
    return new Promise<void>((seguir) => {
      const t = document.startViewTransition(() => {
        seguir()
        return new Promise<void>((r) => (terminar = r))
      })
      // Uma transição interrompida por outra rejeita `ready`; a página já trocou.
      t.ready.catch(() => {})
      t.finished.catch(() => {})
    })
  })
  const fim = async (): Promise<void> => {
    // Espera a página nova e a posição da rolagem.
    await nextTick()
    await new Promise((r) => setTimeout(r))
    terminar?.()
    terminar = null
  }
  router.afterEach(() => void fim())
  router.onError(() => void fim())
}
