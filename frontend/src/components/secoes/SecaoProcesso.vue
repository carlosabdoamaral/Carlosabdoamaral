<template>
  <section class="secao" aria-labelledby="processo-titulo">
    <div class="container">
      <h2 id="processo-titulo" v-revelar>{{ titulo }}</h2>
      <p v-revelar class="lead processo__texto">{{ texto }}</p>
      <ol class="etapas">
        <li v-for="(e, i) in etapas" :key="e.verbo" v-revelar="i" class="etapa">
          <h3>{{ e.verbo }}</h3>
          <p>{{ e.texto }}</p>
        </li>
      </ol>
    </div>
    <div class="faixa" aria-label="Tecnologias que uso">
      <ul class="faixa__trilho">
        <li v-for="(t, i) in faixa" :key="i" :aria-hidden="i >= tecnologias.length">{{ t }}</li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { etapas, processoTexto, processoTitulo, tecnologias } from '@/data/processo'

@Component
class SecaoProcesso extends Vue {
  readonly titulo = processoTitulo
  readonly texto = processoTexto
  readonly etapas = etapas
  readonly tecnologias = tecnologias
  /** Lista duplicada para a faixa rolar sem emenda; a cópia fica oculta para leitores de tela. */
  readonly faixa = [...tecnologias, ...tecnologias]
}
export default toNative(SecaoProcesso)
</script>

<style scoped>
h2 {
  max-width: 20ch;
}
.processo__texto {
  margin-top: 20px;
}
.etapas {
  display: grid;
  gap: 0;
  margin: 56px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: etapa;
}
.etapa {
  position: relative;
  display: grid;
  gap: 8px;
  padding: 24px 0 24px 56px;
  border-top: 1px solid var(--linha);
  counter-increment: etapa;
}
.etapa::before {
  content: counter(etapa);
  position: absolute;
  left: 0;
  top: 24px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: var(--raio-2);
  background: var(--acento);
  color: var(--acento-contraste);
  font-family: var(--fonte-mono);
  font-size: 14px;
}
.etapa p {
  color: var(--texto-suave);
  font-size: 16px;
}
.faixa {
  margin-top: var(--secao);
  overflow: hidden;
  border-block: 1px solid var(--linha);
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.faixa__trilho {
  display: flex;
  gap: 48px;
  width: max-content;
  margin: 0;
  padding: 22px 24px;
  list-style: none;
  font-family: var(--fonte-mono);
  font-size: 15px;
  color: var(--texto-suave);
  white-space: nowrap;
}
@media (prefers-reduced-motion: no-preference) {
  .faixa__trilho {
    animation: rolar 40s linear infinite;
  }
}
@keyframes rolar {
  to {
    transform: translateX(-50%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .faixa__trilho {
    flex-wrap: wrap;
    width: auto;
    gap: 12px 32px;
  }
  .faixa__trilho li[aria-hidden='true'] {
    display: none;
  }
}
@media (min-width: 900px) {
  .etapas {
    grid-template-columns: repeat(5, 1fr);
    gap: 24px;
  }
  .etapa {
    padding: 72px 0 0;
    border-top: 0;
  }
  .etapa::before {
    top: 0;
  }
  .etapa::after {
    content: '';
    position: absolute;
    top: 18px;
    left: 48px;
    right: -12px;
    height: 1px;
    background: var(--contorno);
    transform-origin: 0 50%;
    transition: transform 0.7s var(--curva) calc(var(--espera) + 200ms);
  }
  .js .etapa.revelar:not(.visivel)::after {
    transform: scaleX(0);
  }
  .etapa:last-child::after {
    display: none;
  }
}
</style>
