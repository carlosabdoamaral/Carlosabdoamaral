<template>
  <div class="container livros">
    <header class="livros__topo">
      <h1>Livros</h1>
      <p class="lead">{{ texto }}</p>
    </header>
    <article v-for="(l, i) in livros" :id="l.id" :key="l.id" v-revelar class="livro" :class="{ 'livro--inverso': i % 2 }">
      <img :src="l.capa" :alt="`Capa do livro ${l.titulo}`" width="560" height="840" :loading="i ? 'lazy' : 'eager'" />
      <div class="livro__texto">
        <p class="livro__categoria">{{ l.categoria }}</p>
        <h2>{{ l.titulo }}</h2>
        <p class="livro__resumo">{{ l.resumo }}</p>
        <div class="livro__compras">
          <a
            v-for="(c, j) in l.compras"
            :key="c.url"
            :href="c.url"
            target="_blank"
            rel="noopener noreferrer"
            class="botao"
            :class="j === 0 ? 'botao--primario' : 'botao--secundario'"
            :aria-label="`${c.rotulo}: comprar ${l.titulo} (abre em nova aba)`"
          >
            {{ c.rotulo }}
          </a>
        </div>
      </div>
    </article>
  </div>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { livros, livrosTexto } from '@/data/livros'
import { paginas } from '@/data/paginas'
import { perfil } from '@/data/perfil'
import { montarHead } from '@/services/seo'

const dadosLivros = livros.map((l) => ({
  '@context': 'https://schema.org',
  '@type': 'Book',
  name: l.titulo,
  genre: l.categoria,
  description: l.resumo,
  author: { '@type': 'Person', name: perfil.nome },
  inLanguage: 'pt-BR',
}))

@Component
class LivrosView extends Vue {
  @Setup(() => useHead(montarHead(paginas.livros, dadosLivros)))
  head!: unknown

  readonly livros = livros
  readonly texto = livrosTexto
}
export default toNative(LivrosView)
</script>

<style scoped>
.livros__topo {
  display: grid;
  gap: 16px;
  padding-block: clamp(48px, 8vw, 96px) 24px;
}
.livros__topo h1 {
  font-size: clamp(44px, 6vw, 72px);
  letter-spacing: -0.045em;
}
.livro {
  display: grid;
  gap: 32px;
  align-items: center;
  padding-block: 56px;
  border-top: 1px solid var(--linha);
}
.livro img {
  width: min(100%, 300px);
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: var(--sombra);
}
.livro__texto {
  display: grid;
  gap: 14px;
  justify-items: start;
}
.livro__categoria {
  color: var(--acento-texto);
  font-weight: 500;
  font-size: 15px;
}
.livro h2 {
  font-size: clamp(28px, 3.4vw, 40px);
  max-width: 20ch;
}
.livro__resumo {
  color: var(--texto-suave);
  max-width: 55ch;
}
.livro__compras {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}
@media (min-width: 900px) {
  .livro {
    grid-template-columns: 300px 1fr;
    gap: 72px;
  }
  .livro--inverso {
    grid-template-columns: 1fr 300px;
  }
  .livro--inverso img {
    order: 2;
  }
}
</style>
