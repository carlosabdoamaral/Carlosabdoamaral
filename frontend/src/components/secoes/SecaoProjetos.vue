<template>
  <section id="projetos" class="secao projetos" aria-labelledby="projetos-titulo">
    <div class="container">
      <h2 id="projetos-titulo" v-revelar>{{ titulo }}</h2>

      <article v-if="destaque" v-revelar class="destaque">
        <div class="destaque__texto">
          <p class="rotulo">{{ destaque.cliente }}</p>
          <h3>{{ destaque.titulo }}</h3>
          <p class="destaque__resumo">{{ destaque.resumo }}</p>
          <p class="suave">{{ destaque.solucao }}</p>
          <ul class="chips" aria-label="Tecnologias">
            <li v-for="t in destaque.stack" :key="t">{{ t }}</li>
          </ul>
        </div>
        <ol class="pipeline" aria-label="Agentes da Fábrica, em ordem">
          <li v-for="(a, i) in agentes" :key="a" :style="{ '--i': i }">
            <span class="mono">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ a }}
          </li>
        </ol>
      </article>

      <div class="vitrine">
        <article v-for="(p, i) in comImagem" :key="p.id" v-revelar="i" class="caso">
          <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer" class="caso__imagem">
            <img :src="p.imagem!" :alt="p.imagemAlt" width="1280" height="800" loading="lazy" decoding="async" />
            <span class="sr-only">Abrir {{ p.titulo }} em nova aba</span>
          </a>
          <div class="caso__texto">
            <p class="caso__cliente">{{ p.cliente }}</p>
            <h3>
              <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer">
                {{ p.titulo }} <PhArrowUpRight :size="18" aria-hidden="true" />
              </a>
              <template v-else>{{ p.titulo }}</template>
            </h3>
            <p class="suave">{{ p.resumo }}</p>
          </div>
        </article>
      </div>

      <div class="outros">
        <article v-for="(p, i) in semImagem" :key="p.id" v-revelar="i" class="outro">
          <p class="caso__cliente">{{ p.cliente }}</p>
          <h3>{{ p.titulo }}</h3>
          <p class="suave">{{ p.solucao }}</p>
          <ul class="chips" aria-label="Tecnologias">
            <li v-for="t in p.stack" :key="t">{{ t }}</li>
          </ul>
          <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer" class="outro__link">
            Ver código <PhArrowUpRight :size="16" aria-hidden="true" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhArrowUpRight } from '@phosphor-icons/vue'
import { agentesFabrica, projetos, projetosTitulo } from '@/data/projetos'

@Component({ components: { PhArrowUpRight } })
class SecaoProjetos extends Vue {
  readonly titulo = projetosTitulo
  readonly destaque = projetos.find((p) => p.destaque) ?? null
  readonly comImagem = projetos.filter((p) => !p.destaque && p.imagem)
  readonly semImagem = projetos.filter((p) => !p.destaque && !p.imagem)
  readonly agentes = agentesFabrica
}
export default toNative(SecaoProjetos)
</script>

<style scoped>
.suave {
  color: var(--texto-suave);
}
.destaque {
  display: grid;
  gap: 32px;
  margin-top: 48px;
  padding: clamp(28px, 4vw, 48px);
  border: 1px solid var(--linha);
  border-radius: var(--raio);
  background: var(--superficie);
}
.destaque__texto {
  display: grid;
  gap: 14px;
  align-content: start;
}
.destaque h3 {
  font-size: clamp(28px, 3.4vw, 40px);
}
.destaque__resumo {
  font-size: 19px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}
.chips li {
  padding: 4px 12px;
  border-radius: var(--raio-pilula);
  background: var(--superficie-2);
  font-size: 13px;
  color: var(--texto-suave);
}
.pipeline {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: none;
}
.pipeline li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid var(--linha);
  border-radius: 12px;
  background: var(--fundo);
  font-weight: 500;
}
.pipeline .mono {
  font-size: 12px;
  color: var(--acento-texto);
}
@media (prefers-reduced-motion: no-preference) {
  .pipeline li {
    animation: pulso 6s var(--curva) infinite;
    animation-delay: calc(var(--i) * 0.6s);
  }
}
@keyframes pulso {
  0%,
  12%,
  100% {
    border-color: var(--linha);
  }
  4% {
    border-color: var(--acento);
  }
}
.vitrine {
  display: grid;
  gap: 32px;
  margin-top: 56px;
}
.caso {
  display: grid;
  align-content: start;
  gap: 16px;
}
.caso__imagem {
  display: block;
  overflow: hidden;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
}
.caso__imagem img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  transition: transform 0.6s var(--curva);
}
.caso__imagem:hover img {
  transform: scale(1.03);
}
.caso__texto {
  display: grid;
  gap: 6px;
}
.caso__cliente {
  font-size: 14px;
  color: var(--texto-suave);
}
.caso h3 a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
}
.caso h3 a:hover {
  color: var(--acento-texto);
}
.outros {
  display: grid;
  gap: 16px;
  margin-top: 56px;
}
.outro {
  display: grid;
  gap: 10px;
  align-content: start;
  padding: 28px;
  border-top: 2px solid var(--acento);
  background: var(--superficie);
  border-radius: 0 0 var(--raio) var(--raio);
}
.outro__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: var(--acento-texto);
  font-weight: 600;
  text-decoration: none;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
@media (min-width: 900px) {
  .destaque {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 56px;
  }
  .vitrine {
    grid-template-columns: repeat(6, 1fr);
    gap: 40px 32px;
  }
  /* Todos os cards com o mesmo tamanho, 3 por linha. Linha final incompleta fica centralizada. */
  .caso {
    grid-column: span 2;
  }
  .caso:nth-child(3n + 1):nth-last-child(2) {
    grid-column: 2 / span 2;
  }
  .caso:nth-child(3n + 1):last-child {
    grid-column: 3 / span 2;
  }
  .outros {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
