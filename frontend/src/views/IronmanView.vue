<template>
  <article class="caso">
    <header class="container caso__topo">
      <p class="rotulo">Case pessoal</p>
      <h1>{{ dados.chamada }}</h1>
      <p class="lead">{{ dados.resumo }}</p>
    </header>

    <section class="container caso__numeros" aria-label="Resultado da prova">
      <dl class="grade-numeros">
        <div v-for="n in dados.provas" :key="n.rotulo">
          <dt>{{ n.rotulo }}</dt>
          <dd class="numero-grande">{{ n.valor }}<span>{{ n.unidade }}</span></dd>
        </div>
      </dl>
      <table class="parciais">
        <caption>Parciais</caption>
        <tbody>
          <tr v-for="p in dados.parciais" :key="p.modalidade">
            <th scope="row">{{ p.modalidade }}</th>
            <td class="mono">{{ p.tempo }}</td>
          </tr>
          <tr class="parciais__total">
            <th scope="row">Total com transições</th>
            <td class="mono">{{ dados.tempoTotal }}</td>
          </tr>
        </tbody>
      </table>
      <p class="nota">{{ dados.tempoNota }}</p>
    </section>

    <section class="container caso__galeria" aria-label="Fotos da prova">
      <GaleriaProva />
    </section>

    <section class="container caso__ia" aria-labelledby="ia-titulo">
      <h2 id="ia-titulo" v-revelar>Onde a IA entrou</h2>
      <ol class="passos">
        <li v-for="(c, i) in dados.comoAIAjudou" :key="c.titulo" v-revelar="i">
          <h3>{{ c.titulo }}</h3>
          <p>{{ c.texto }}</p>
        </li>
      </ol>
    </section>

    <section class="container caso__preparo" aria-labelledby="preparo-titulo">
      <h2 id="preparo-titulo" v-revelar>A preparação em números</h2>
      <dl class="grade-numeros grade-numeros--suave">
        <div v-for="n in dados.preparacao" :key="n.rotulo" v-revelar>
          <dt>{{ n.rotulo }}</dt>
          <dd class="numero-grande">{{ n.valor }}<span v-if="n.unidade">{{ n.unidade }}</span></dd>
        </div>
      </dl>
    </section>

    <section class="container caso__licao">
      <blockquote v-revelar>{{ dados.licao }}</blockquote>
      <RouterLink to="/#contato" class="botao botao--primario">
        {{ rotuloContato }}
        <PhArrowRight :size="18" aria-hidden="true" />
      </RouterLink>
    </section>
  </article>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { PhArrowRight } from '@phosphor-icons/vue'
import { ironman } from '@/data/ironman'
import { paginas, URL_SITE } from '@/data/paginas'
import { ROTULO_CONTATO } from '@/data/navegacao'
import { perfil } from '@/data/perfil'
import { montarHead } from '@/services/seo'
import GaleriaProva from '@/components/GaleriaProva.vue'

const artigo = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: ironman.chamada,
  description: paginas.ironman.descricao,
  author: { '@type': 'Person', name: perfil.nome },
  url: `${URL_SITE}${paginas.ironman.caminho}`,
  inLanguage: 'pt-BR',
}

@Component({ components: { PhArrowRight, GaleriaProva } })
class IronmanView extends Vue {
  @Setup(() => useHead(montarHead(paginas.ironman, [artigo])))
  head!: unknown

  readonly dados = ironman
  readonly rotuloContato = ROTULO_CONTATO
}
export default toNative(IronmanView)
</script>

<style scoped>
.caso__topo {
  display: grid;
  gap: 20px;
  padding-block: clamp(48px, 8vw, 96px) 48px;
}
.caso__topo h1 {
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: -0.045em;
  max-width: 16ch;
}
.grade-numeros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1px;
  margin: 0;
  border-radius: var(--raio);
  overflow: hidden;
  background: var(--linha);
}
.grade-numeros div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 6px;
  padding: 28px;
  background: var(--superficie);
}
.grade-numeros dt {
  color: var(--texto-suave);
  font-size: 15px;
}
.grade-numeros dd {
  margin: 0;
  font-size: clamp(44px, 6vw, 72px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}
.grade-numeros dd span {
  margin-left: 4px;
  font-size: 0.4em;
  color: var(--texto-suave);
}
.grade-numeros--suave dd {
  font-size: clamp(36px, 4.5vw, 52px);
}
.parciais {
  width: min(100%, 520px);
  margin-top: 40px;
  border-collapse: collapse;
}
.parciais caption {
  text-align: left;
  font-weight: 600;
  margin-bottom: 8px;
}
.parciais th,
.parciais td {
  padding: 12px 0;
  border-bottom: 1px solid var(--linha);
  text-align: left;
  font-weight: 400;
}
.parciais td {
  text-align: right;
}
.parciais__total th,
.parciais__total td {
  border-bottom: 0;
  font-weight: 600;
  color: var(--acento-texto);
}
.nota {
  margin-top: 12px;
  font-size: 14px;
  color: var(--texto-suave);
}
.caso__galeria {
  padding-top: var(--secao);
  padding-bottom: 32px;
}
.caso__ia,
.caso__preparo {
  padding-top: var(--secao);
}
.caso__ia h2,
.caso__preparo h2 {
  margin-bottom: 40px;
}
.passos {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.passos li {
  display: grid;
  gap: 10px;
  padding: 28px;
  border-left: 2px solid var(--acento);
  background: var(--superficie);
  border-radius: 0 var(--raio) var(--raio) 0;
}
.passos p {
  color: var(--texto-suave);
}
.caso__licao {
  display: grid;
  gap: 32px;
  justify-items: start;
  padding-block: var(--secao);
}
blockquote {
  margin: 0;
  max-width: 28ch;
  font-size: clamp(26px, 3.4vw, 40px);
  line-height: 1.2;
  letter-spacing: -0.025em;
  font-weight: 550;
}
@media (min-width: 900px) {
  .passos {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
