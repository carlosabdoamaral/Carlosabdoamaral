<template>
  <section id="servicos" class="secao" aria-labelledby="servicos-titulo">
    <div class="container">
      <h2 id="servicos-titulo" v-revelar>O que eu construo</h2>
      <div class="bento">
        <article
          v-for="(s, i) in servicos"
          :key="s.titulo"
          v-revelar="i"
          class="bloco"
          :class="{ 'bloco--principal': i === 0 }"
        >
          <component :is="icones[s.icone]" :size="28" weight="duotone" aria-hidden="true" class="bloco__icone" />
          <h3>{{ s.titulo }}</h3>
          <p>{{ s.texto }}</p>
          <ul class="bloco__entregas" aria-label="Inclui">
            <li v-for="e in s.entregas" :key="e">{{ e }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { markRaw } from 'vue'
import { PhBrowser, PhDeviceMobile, PhRobot, PhStack } from '@phosphor-icons/vue'
import { servicos } from '@/data/servicos'

@Component
class SecaoServicos extends Vue {
  readonly servicos = servicos
  readonly icones = markRaw({ agente: PhRobot, site: PhBrowser, sistema: PhStack, app: PhDeviceMobile })
}
export default toNative(SecaoServicos)
</script>

<style scoped>
h2 {
  max-width: 18ch;
}
.bento {
  display: grid;
  gap: 16px;
  margin-top: 48px;
}
.bloco {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 28px;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
  background: var(--superficie);
}
.bloco p {
  color: var(--texto-suave);
}
.bloco__icone {
  color: var(--acento-texto);
}
.bloco--principal {
  background:
    radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--acento) 30%, transparent), transparent 60%),
    var(--superficie);
}
.bloco--principal h3 {
  font-size: clamp(26px, 3vw, 34px);
  max-width: 14ch;
}
.bloco--principal p {
  font-size: 18px;
  max-width: 40ch;
}
.bloco__entregas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: auto 0 0;
  padding: 12px 0 0;
  list-style: none;
}
.bloco__entregas li {
  padding: 4px 12px;
  border: 1px solid var(--linha);
  border-radius: var(--raio-pilula);
  font-size: 13px;
  color: var(--texto-suave);
}
@media (min-width: 900px) {
  .bento {
    grid-template-columns: 1.3fr 1fr 1fr;
    grid-template-rows: auto auto;
  }
  .bloco--principal {
    grid-row: span 2;
    padding: 40px;
  }
  .bloco:nth-child(4) {
    grid-column: span 2;
  }
}
</style>
