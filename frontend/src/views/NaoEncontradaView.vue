<template>
  <section class="container vazio">
    <p class="mono vazio__codigo">404</p>
    <h1>Esta página não existe</h1>
    <p class="lead">O endereço pode ter mudado. Volte para o início e encontre o que procura.</p>
    <RouterLink to="/" class="botao botao--primario">Voltar ao início</RouterLink>
  </section>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { paginas } from '@/data/paginas'
import { montarHead } from '@/services/seo'

@Component
class NaoEncontradaView extends Vue {
  @Setup(() => useHead({ ...montarHead(paginas.naoEncontrada), meta: [{ name: 'robots', content: 'noindex' }] }))
  head!: unknown
}
export default toNative(NaoEncontradaView)
</script>

<style scoped>
.vazio {
  display: grid;
  gap: 20px;
  justify-items: start;
  padding-block: clamp(80px, 14vw, 160px);
}
.vazio__codigo {
  font-size: 15px;
  color: var(--acento-texto);
}
h1 {
  font-size: clamp(36px, 5vw, 56px);
}
</style>
