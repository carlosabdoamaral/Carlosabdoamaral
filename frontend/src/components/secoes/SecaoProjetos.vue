<template>
  <section id="projetos" class="secao projetos" aria-labelledby="projetos-titulo">
    <div class="container">
      <h2 id="projetos-titulo" v-revelar>{{ titulo }}</h2>

      <article v-if="destaque" v-revelar class="destaque cartao">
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
        <article v-for="(p, i) in comImagem" :key="p.id" v-revelar="i" class="caso toque">
          <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer" class="caso__imagem">
            <img class="profundidade" :src="p.imagem!" :alt="p.imagemAlt" width="1280" height="800" loading="lazy" decoding="async" />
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
        <article v-for="(p, i) in semImagem" :key="p.id" v-revelar="i % 2" class="outro cartao">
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
  border-radius: var(--raio-2);
  background: var(--realce-2);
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
  border-radius: var(--raio-2);
  background: var(--realce);
  font-weight: 500;
}
.pipeline .mono {
  font-size: 12px;
  color: var(--texto-suave);
}
/* Uma passada de luz pelas etapas quando o bloco aparece. Só opacidade. */
.pipeline li {
  position: relative;
}
.pipeline li::after {
  content: '';
  position: absolute;
  inset: -1px;
  border: 1px solid var(--texto);
  border-radius: var(--raio-2);
  background: var(--realce-2);
  opacity: 0;
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .destaque.visivel .pipeline li::after {
    animation: acender 0.9s calc(300ms + var(--i) * 130ms) ease-in-out 1;
  }
}
@keyframes acender {
  35% {
    opacity: 1;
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
  overflow: clip;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
}
.caso__imagem img {
  /* Folga menor e ancorada à esquerda: não corta o texto da prévia. */
  --folga: 1.05;
  --desliza: 2.2%;
  transform-origin: 0 50%;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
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
  text-decoration: underline;
  text-underline-offset: 4px;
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
}
.outro__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: var(--texto);
  font-weight: 550;
  text-decoration: none;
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
