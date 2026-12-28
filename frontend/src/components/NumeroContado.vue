<template>
  <span class="contado">
    <!-- O valor final fica sempre no HTML e guarda o espaço; a contagem só passa por cima. -->
    <span :class="{ contado__oculto: parcial !== null }">{{ valor }}</span>
    <span v-if="parcial !== null" class="contado__parcial" aria-hidden="true">{{ parcial }}</span>
  </span>
</template>

<script lang="ts">
import { Component, Prop, Vue, toNative } from 'vue-facing-decorator'
import { movimentoLigado } from '@/services/movimento'
import { valorEm } from '@/utils/contagem'

const DURACAO = 1200

@Component
class NumeroContado extends Vue {
  @Prop({ required: true, type: String }) valor!: string
  parcial: string | null = null
  observador: IntersectionObserver | null = null
  quadro = 0

  mounted(): void {
    if (!movimentoLigado() || typeof IntersectionObserver === 'undefined') return
    // Já à vista ao carregar: não apagar um número que a pessoa está lendo.
    if (this.$el.getBoundingClientRect().top < window.innerHeight) return
    this.observador = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        this.observador?.disconnect()
        this.contar()
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    this.observador.observe(this.$el)
  }

  contar(): void {
    const inicio = performance.now()
    const passo = (agora: number): void => {
      const p = Math.min(1, Math.max(0, (agora - inicio) / DURACAO))
      this.parcial = p < 1 ? valorEm(this.valor, 1 - (1 - p) ** 4) : null
      if (p < 1) this.quadro = requestAnimationFrame(passo)
    }
    passo(inicio)
  }

  unmounted(): void {
    this.observador?.disconnect()
    cancelAnimationFrame(this.quadro)
  }
}
export default toNative(NumeroContado)
</script>

<style scoped>
.contado {
  position: relative;
  display: inline-block;
  font-variant-numeric: tabular-nums;
}
.contado__oculto {
  opacity: 0;
}
.contado__parcial {
  position: absolute;
  inset: 0 auto auto 0;
  white-space: nowrap;
}
</style>
