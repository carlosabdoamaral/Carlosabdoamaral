<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <CabecalhoSite />
  <main id="conteudo" tabindex="-1">
    <slot />
  </main>
  <RodapeSite />
  <AvisoAtualizacao />
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import CabecalhoSite from '@/components/CabecalhoSite.vue'
import RodapeSite from '@/components/RodapeSite.vue'
import AvisoAtualizacao from '@/components/AvisoAtualizacao.vue'

@Component({ components: { CabecalhoSite, RodapeSite, AvisoAtualizacao } })
class LayoutPrincipal extends Vue {}
export default toNative(LayoutPrincipal)
</script>

<style scoped>
main:focus {
  outline: none;
}
</style>
