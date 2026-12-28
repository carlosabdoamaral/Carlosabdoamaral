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
    // Margem enorme em cima: o que já passou da tela conta como visto (âncora, voltar, rolagem rápida).
    { rootMargin: '100000px 0px -6% 0px', threshold: 0 },
  )
  return observador
}

/**
 * v-revelar: mostra o elemento ao entrar na tela.
 * Na primeira carga o HTML já está pintado, então o que está à vista fica como está, sem piscar.
 */
export const revelar: Directive<HTMLElement, number | undefined> = {
  getSSRProps: () => ({ class: 'revelar' }),
  mounted(el, binding) {
    el.classList.add('revelar')
    if (binding.value) el.style.setProperty('--ordem', String(binding.value))
    const jaPintado = !document.documentElement.classList.contains('js')
    const obs = obter()
    if (!obs || (jaPintado && el.getBoundingClientRect().top < window.innerHeight)) el.classList.add('visivel')
    else obs.observe(el)
  },
  unmounted(el) {
    observador?.unobserve(el)
  },
}
