<template>
  <div class="ceu" :class="{ 'ceu--parado': parado }" aria-hidden="true">
    <div class="ceu__rolagem">
      <div v-ponteiro="-10" class="ceu__camada ceu__camada--longe"></div>
      <div v-ponteiro="-20" class="ceu__camada ceu__camada--perto"></div>
      <div v-ponteiro="70" class="ceu__camada ceu__camada--luz"></div>
      <div v-ponteiro="34" class="ceu__camada ceu__camada--lua"></div>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'

/** Horizonte atrás da página. Só transform se move; depois da abertura, para. */
@Component
class CeuVivo extends Vue {
  parado = false

  mounted(): void {
    window.addEventListener('scroll', this.conferir, { passive: true })
    this.conferir()
  }

  unmounted(): void {
    window.removeEventListener('scroll', this.conferir)
  }

  conferir(): void {
    this.parado = window.scrollY > window.innerHeight * 1.2
  }
}
export default toNative(CeuVivo)
</script>

<style scoped>
.ceu {
  position: fixed;
  inset: 0;
  height: 100lvh;
  z-index: -1;
  overflow: hidden;
  background: var(--ceu-base);
  pointer-events: none;
}
.ceu__rolagem {
  position: absolute;
  inset: 0;
}
/* Sobra de 12% em cada lado para o movimento não mostrar a borda. */
.ceu__camada {
  position: absolute;
  inset: -12%;
}
.ceu__camada--longe {
  background: var(--ceu-longe);
}
.ceu__camada--perto {
  background: var(--ceu-perto);
}
.ceu__camada--lua {
  background: var(--ceu-lua);
}
.ceu__camada--luz {
  background: var(--ceu-luz);
}
@media (prefers-reduced-motion: no-preference) {
  .ceu__camada {
    animation: derivar 22s ease-in-out infinite alternate;
  }
  .ceu__camada--longe {
    --dx: 2.5%;
    --dy: -3%;
  }
  .ceu__camada--perto {
    --dx: -4%;
    --dy: -2.5%;
    animation-duration: 17s;
  }
  .ceu__camada--lua {
    --dx: -5%;
    --dy: 4%;
    animation-duration: 19s;
  }
  .ceu__camada--luz {
    --dx: -9%;
    --dy: 7%;
    animation-duration: 11s;
  }
  .ceu--parado .ceu__camada {
    animation-play-state: paused;
  }
  /* Resposta à rolagem, feita pelo próprio navegador. Sem suporte, o fundo só deriva. */
  @supports (animation-timeline: scroll()) {
    .ceu__rolagem {
      animation: ceu-rolar linear both;
      animation-timeline: scroll(root);
      animation-range: 0 130vh;
    }
  }
}
@keyframes derivar {
  to {
    transform: translate(var(--dx), var(--dy));
  }
}
@keyframes ceu-rolar {
  to {
    transform: translateY(-5%) scale(1.09);
  }
}
@media (prefers-reduced-transparency: reduce) {
  .ceu {
    display: none;
  }
}
</style>
