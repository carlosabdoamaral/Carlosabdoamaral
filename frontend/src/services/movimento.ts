import type { Directive } from 'vue'

/** Movimento ligado: há navegador e a pessoa não pediu menos animação. */
export function movimentoLigado(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const alvos = new Map<HTMLElement, number>()
let quadro = 0
let x = 0
let y = 0
let destinoX = 0
let destinoY = 0

/** Aproxima do ponteiro aos poucos e para sozinho ao chegar: parado, não gasta nada. */
function passo(): void {
  x += (destinoX - x) * 0.07
  y += (destinoY - y) * 0.07
  const chegou = Math.abs(destinoX - x) + Math.abs(destinoY - y) < 0.002
  for (const [el, forca] of alvos) el.style.translate = `${(x * forca).toFixed(2)}px ${(y * forca).toFixed(2)}px`
  quadro = chegou ? 0 : requestAnimationFrame(passo)
}

function aoMover(e: PointerEvent): void {
  if (e.pointerType !== 'mouse') return
  // Longe do topo a abertura não aparece: nada a mover.
  if (window.scrollY > window.innerHeight) return
  destinoX = (e.clientX / window.innerWidth) * 2 - 1
  destinoY = (e.clientY / window.innerHeight) * 2 - 1
  quadro ||= requestAnimationFrame(passo)
}

/** v-ponteiro="px": desloca o elemento até `px` conforme o mouse. No toque, não faz nada. */
export const ponteiro: Directive<HTMLElement, number> = {
  getSSRProps: () => ({}),
  mounted(el, { value }) {
    if (!movimentoLigado() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (!alvos.size) window.addEventListener('pointermove', aoMover, { passive: true })
    alvos.set(el, value)
  },
  unmounted(el) {
    alvos.delete(el)
    if (!alvos.size && typeof window !== 'undefined') window.removeEventListener('pointermove', aoMover)
  },
}
