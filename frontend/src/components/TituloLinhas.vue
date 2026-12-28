<template>
  <h1 class="titulo-linhas">
    <template v-for="(l, i) in linhas" :key="l">
      <span class="linha" :style="{ '--i': i }"><span class="linha__texto">{{ l }}</span></span>{{ ' ' }}
    </template>
  </h1>
</template>

<script lang="ts">
import { Component, Prop, Vue, toNative } from 'vue-facing-decorator'

/** Título principal que entra linha por linha. O texto está inteiro no HTML. */
@Component
class TituloLinhas extends Vue {
  @Prop({ required: true, type: Array }) linhas!: string[]
}
export default toNative(TituloLinhas)
</script>

<style scoped>
.titulo-linhas {
  /* Grade: as margens negativas das linhas não se fundem. */
  display: grid;
  justify-items: start;
  letter-spacing: -0.04em;
  line-height: 1.02;
  text-wrap: nowrap;
}
.linha {
  display: block;
  /* Folga para acentos e descendentes não serem cortados pela máscara. */
  padding-block: 0.12em 0.16em;
  margin-block: -0.12em -0.16em;
}
.linha__texto {
  display: inline-block;
}
@media (prefers-reduced-motion: no-preference) {
  .linha {
    overflow: hidden;
    overflow: clip;
    overflow-clip-margin: 0.1em;
  }
  .linha__texto {
    transform-origin: 0 100%;
    animation: subir-linha 0.8s calc(60ms + var(--i) * 90ms) var(--curva) backwards;
  }
}
@keyframes subir-linha {
  from {
    transform: translateY(115%) rotate(3deg);
  }
}
</style>
