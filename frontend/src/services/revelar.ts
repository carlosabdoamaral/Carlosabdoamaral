import type { Directive } from 'vue'

let observador: IntersectionObserver | null = null

function obter(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  observador ??= new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel')
          observador?.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  )
  return observador
}

/** v-revelar: adiciona a classe `revelar` e mostra o elemento ao entrar na tela. */
export const revelar: Directive<HTMLElement, number | undefined> = {
  getSSRProps: () => ({ class: 'revelar' }),
  mounted(el, binding) {
    el.classList.add('revelar')
    if (binding.value) el.style.setProperty('--ordem', String(binding.value))
    const obs = obter()
    if (obs) obs.observe(el)
    else el.classList.add('visivel')
  },
  unmounted(el) {
    observador?.unobserve(el)
  },
}
