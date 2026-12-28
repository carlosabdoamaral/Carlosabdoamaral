<template>
  <section class="ironman" aria-labelledby="ironman-titulo">
    <div class="container ironman__grade">
      <div v-revelar class="ironman__texto">
        <p class="rotulo">Case pessoal</p>
        <h2 id="ironman-titulo">{{ dados.chamada }}</h2>
        <p class="lead">{{ dados.resumo }}</p>
        <RouterLink to="/ironman-com-ia" class="botao botao--secundario">
          Ler a história
          <PhArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
      </div>
      <dl class="ironman__numeros">
        <div v-for="(n, i) in dados.provas" :key="n.rotulo" v-revelar="i" class="numero">
          <dt>{{ n.rotulo }}</dt>
          <dd class="numero-grande"><NumeroContado :valor="n.valor" /><span>{{ n.unidade }}</span></dd>
        </div>
        <div v-revelar="3" class="numero numero--total">
          <dt>tempo oficial</dt>
          <dd class="numero-grande"><NumeroContado :valor="dados.tempoTotal" /></dd>
        </div>
      </dl>
    </div>
    <div class="container ironman__galeria">
      <GaleriaProva />
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhArrowRight } from '@phosphor-icons/vue'
import { ironman } from '@/data/ironman'
import GaleriaProva from '@/components/GaleriaProva.vue'
import NumeroContado from '@/components/NumeroContado.vue'

@Component({ components: { PhArrowRight, GaleriaProva, NumeroContado } })
class SecaoIronman extends Vue {
  readonly dados = ironman
}
export default toNative(SecaoIronman)
</script>

<style scoped>
.ironman {
  padding-block: var(--secao);
  background: var(--realce);
  border-block: 1px solid var(--linha);
}
.ironman__grade {
  display: grid;
  gap: 48px;
  align-items: center;
}
.ironman__texto {
  display: grid;
  gap: 20px;
  justify-items: start;
}
.ironman__numeros {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  margin: 0;
  border-radius: var(--raio);
  overflow: hidden;
  background: var(--linha);
}
.numero {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
  padding: 24px;
  background: var(--superficie);
}
.numero dt {
  color: var(--texto-suave);
  font-size: 14px;
}
.numero dd {
  margin: 0;
  font-size: clamp(40px, 5vw, 60px);
  font-weight: 550;
  letter-spacing: -0.04em;
  line-height: 1;
}
.numero dd > span:last-child:not(.contado) {
  margin-left: 4px;
  font-size: 0.4em;
  color: var(--texto-suave);
}
.ironman__galeria {
  margin-top: clamp(48px, 7vw, 80px);
  padding-bottom: 32px;
}
@media (min-width: 900px) {
  .ironman__grade {
    grid-template-columns: 1fr 1fr;
    gap: 72px;
  }
}
</style>
