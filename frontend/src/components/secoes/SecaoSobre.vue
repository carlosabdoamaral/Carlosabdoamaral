<template>
  <section id="sobre" class="secao sobre" aria-labelledby="sobre-titulo">
    <div class="container sobre__grade">
      <h2 id="sobre-titulo" v-revelar>{{ sobre.titulo }}</h2>
      <div class="sobre__texto">
        <p v-for="(p, i) in sobre.paragrafos" :key="i" v-revelar="i">{{ p }}</p>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { sobre } from '@/data/perfil'

@Component
class SecaoSobre extends Vue {
  readonly sobre = sobre
}
export default toNative(SecaoSobre)
</script>

<style scoped>
.sobre {
  padding-top: 0;
}
.sobre__grade {
  display: grid;
  gap: 28px;
}
.sobre__texto {
  display: grid;
  gap: 20px;
  font-size: clamp(18px, 1.8vw, 21px);
  line-height: 1.55;
  max-width: 60ch;
}
.sobre__texto p + p {
  color: var(--texto-suave);
}
@media (min-width: 900px) {
  .sobre__grade {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 72px;
  }
  h2 {
    position: sticky;
    top: 100px;
    align-self: start;
  }
}
</style>
