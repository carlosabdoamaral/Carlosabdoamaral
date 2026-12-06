<template>
  <section class="secao livros" aria-labelledby="livros-titulo">
    <div class="container livros__grade">
      <div v-revelar class="livros__texto">
        <h2 id="livros-titulo">{{ titulo }}</h2>
        <p class="lead">{{ texto }}</p>
        <RouterLink to="/livros" class="botao botao--secundario">Conhecer os livros</RouterLink>
      </div>
      <ul class="capas" aria-label="Capas dos livros">
        <li v-for="(l, i) in livros" :key="l.id" v-revelar="i">
          <RouterLink :to="`/livros#${l.id}`">
            <img :src="l.capa" :alt="`Capa do livro ${l.titulo}`" width="560" height="840" loading="lazy" decoding="async" />
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { livros, livrosTexto, livrosTitulo } from '@/data/livros'

@Component
class SecaoLivros extends Vue {
  readonly titulo = livrosTitulo
  readonly texto = livrosTexto
  readonly livros = livros
}
export default toNative(SecaoLivros)
</script>

<style scoped>
.livros {
  padding-top: 0;
}
.livros__grade {
  display: grid;
  gap: 40px;
  align-items: center;
}
.livros__texto {
  display: grid;
  gap: 20px;
  justify-items: start;
}
.capas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.capas a {
  display: block;
  border-radius: 8px;
}
.capas img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: var(--sombra);
  transition: transform 0.5s var(--curva);
}
.capas li:nth-child(2) {
  transform: translateY(-20px);
}
.capas a:hover img {
  transform: translateY(-6px);
}
@media (min-width: 900px) {
  .livros__grade {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 72px;
  }
}
</style>
