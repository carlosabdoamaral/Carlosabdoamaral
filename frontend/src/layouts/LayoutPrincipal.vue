<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <CeuVivo />
  <CabecalhoSite />
  <main id="conteudo" tabindex="-1">
    <slot />
  </main>
  <RodapeSite />
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import CabecalhoSite from '@/components/CabecalhoSite.vue'
import CeuVivo from '@/components/CeuVivo.vue'
import RodapeSite from '@/components/RodapeSite.vue'

@Component({ components: { CabecalhoSite, CeuVivo, RodapeSite } })
class LayoutPrincipal extends Vue {}
export default toNative(LayoutPrincipal)
</script>

<style scoped>
main:focus {
  outline: none;
}
</style>
