<template>
  <LayoutPrincipal>
    <RouterView />
  </LayoutPrincipal>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import LayoutPrincipal from './layouts/LayoutPrincipal.vue'

@Component({ components: { LayoutPrincipal } })
class App extends Vue {
  /** Só depois de montar: até aqui vale o HTML pronto, com tudo visível. */
  mounted(): void {
    document.documentElement.classList.add('js')
  }
}
export default toNative(App)
</script>
