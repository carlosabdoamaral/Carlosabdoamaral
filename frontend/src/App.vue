<template>
  <LayoutPrincipal>
    <RouterView />
  </LayoutPrincipal>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import LayoutPrincipal from './layouts/LayoutPrincipal.vue'

@Component({ components: { LayoutPrincipal } })
class App extends Vue {}
export default toNative(App)
</script>
