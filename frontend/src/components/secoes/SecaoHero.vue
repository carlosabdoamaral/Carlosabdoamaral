<template>
  <section class="hero" aria-labelledby="hero-titulo">
    <div class="container hero__grade">
      <div class="hero__texto">
        <p class="hero__rotulo"><span class="hero__ponto" aria-hidden="true"></span>{{ textos.rotulo }}</p>
        <h1 id="hero-titulo">
          {{ textos.tituloAntes }} <em>{{ textos.tituloDestaque }}</em> {{ textos.tituloDepois }}
        </h1>
        <p class="lead">{{ textos.lead }}</p>
        <div class="hero__acoes">
          <RouterLink to="/#contato" class="botao botao--primario">
            {{ rotuloContato }}
            <PhArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/#projetos" class="botao botao--secundario">{{ textos.botaoSecundario }}</RouterLink>
        </div>
      </div>

      <div class="hero__visual">
        <figure class="hero__foto">
          <img
            :src="foto.src"
            :srcset="`${foto.srcPequena} 640w, ${foto.src} 1200w`"
            sizes="(min-width: 900px) 460px, 86vw"
            :alt="foto.alt"
            width="1200"
            height="1500"
            fetchpriority="high"
          />
        </figure>

        <RouterLink to="/ironman-com-ia" class="hero__cartao">
          <span class="hero__cartao-topo">
            <span class="hero__cartao-rotulo">{{ textos.cartaoRotulo }}</span>
            <span class="hero__cartao-prova">{{ prova }}</span>
          </span>
          <span class="hero__tempo numero-grande">{{ tempoTotal }}</span>
          <span class="hero__parciais">
            <span v-for="(p, i) in parciais" :key="p.modalidade" class="hero__parcial">
              <component :is="icones[i]" :size="18" aria-hidden="true" />
              <span class="visualmente-oculto">{{ p.modalidade }}</span>
              <span class="numero-grande">{{ p.tempo }}</span>
            </span>
          </span>
          <span class="hero__cartao-rodape">
            <span class="hero__selo">
              <PhSparkle :size="16" weight="fill" aria-hidden="true" />
              {{ textos.selo }}
            </span>
            <span class="hero__cartao-link">
              {{ textos.cartaoLink }}
              <PhArrowUpRight :size="16" aria-hidden="true" />
            </span>
          </span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import {
  PhArrowRight,
  PhArrowUpRight,
  PhBicycle,
  PhPersonSimpleRun,
  PhPersonSimpleSwim,
  PhSparkle,
} from '@phosphor-icons/vue'
import { hero } from '@/data/hero'
import { ironman } from '@/data/ironman'
import { ROTULO_CONTATO } from '@/data/navegacao'

@Component({ components: { PhArrowRight, PhArrowUpRight, PhSparkle } })
class SecaoHero extends Vue {
  readonly textos = hero
  readonly foto = ironman.fotoFinisher
  readonly prova = ironman.prova
  readonly tempoTotal = ironman.tempoTotal
  readonly parciais = ironman.parciais
  readonly icones = [PhPersonSimpleSwim, PhBicycle, PhPersonSimpleRun]
  readonly rotuloContato = ROTULO_CONTATO
}
export default toNative(SecaoHero)
</script>

<style scoped>
.hero {
  position: relative;
  overflow-x: clip;
  padding-block: clamp(40px, 6vw, 80px) clamp(64px, 9vw, 112px);
  isolation: isolate;
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(50% 60% at 78% 40%, color-mix(in srgb, var(--acento) 22%, transparent), transparent 70%),
    linear-gradient(var(--linha) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, var(--linha) 1px, transparent 1px) 0 0 / 64px 64px;
  mask-image: radial-gradient(80% 80% at 60% 40%, #000 30%, transparent 80%);
  opacity: 0.55;
}
.hero__grade {
  display: grid;
  gap: 56px;
  align-items: center;
}
.hero__rotulo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid var(--linha);
  border-radius: var(--raio-pilula);
  background: color-mix(in srgb, var(--superficie) 70%, transparent);
  font-size: 14px;
  color: var(--texto-suave);
}
.hero__ponto {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--acento);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--acento) 25%, transparent);
}
.hero h1 {
  margin-top: 24px;
  font-size: clamp(42px, 6.4vw, 80px);
  line-height: 1.02;
  letter-spacing: -0.05em;
  max-width: 13ch;
}
.hero h1 em {
  font-style: normal;
  color: var(--acento-texto);
}
.hero .lead {
  margin-top: 24px;
  max-width: 44ch;
}
.hero__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}

.hero__visual {
  position: relative;
  width: min(100%, 460px);
  justify-self: center;
  padding-bottom: 120px;
}
.hero__foto {
  position: relative;
  margin: 0;
}
.hero__foto::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: calc(var(--raio) + 10px);
  padding: 1px;
  background: linear-gradient(160deg, var(--acento), transparent 45%);
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  z-index: 1;
  pointer-events: none;
}
.hero__foto img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: calc(var(--raio) + 10px);
  box-shadow: var(--sombra);
}
.hero__cartao-rodape {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  font-size: 14px;
}
.hero__selo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--texto-suave);
}
.hero__selo svg {
  color: var(--acento-texto);
}

.hero__cartao {
  position: absolute;
  left: -8px;
  right: 24px;
  bottom: 0;
  z-index: 3;
  display: grid;
  gap: 14px;
  padding: 20px 22px;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
  background: color-mix(in srgb, var(--superficie) 88%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: var(--sombra);
  color: var(--texto);
  text-decoration: none;
  transition:
    transform 0.4s var(--curva),
    border-color 0.4s var(--curva);
}
.hero__cartao:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--acento) 60%, var(--linha));
}
.hero__cartao-topo {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  font-size: 13px;
}
.hero__cartao-rotulo {
  color: var(--acento-texto);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.hero__cartao-prova {
  color: var(--texto-suave);
}
.hero__tempo {
  font-size: clamp(40px, 5vw, 52px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}
.hero__parciais {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--linha);
  font-size: 14px;
}
.hero__parcial {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--texto-suave);
}
.hero__parcial svg {
  color: var(--acento-texto);
}
.hero__cartao-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 500;
}
.visualmente-oculto {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (min-width: 900px) {
  .hero__grade {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 72px;
  }
  .hero__visual {
    justify-self: end;
    padding-bottom: 0;
  }
  .hero__cartao {
    left: -96px;
    right: auto;
    bottom: -40px;
    width: 320px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero__texto > *,
  .hero__foto,
  .hero__cartao {
    animation: entrar 0.9s var(--curva) both;
  }
  .hero__texto > :nth-child(2) {
    animation-delay: 70ms;
  }
  .hero__texto > :nth-child(3) {
    animation-delay: 140ms;
  }
  .hero__texto > :nth-child(4) {
    animation-delay: 210ms;
  }
  .hero__foto {
    animation-delay: 120ms;
  }
  .hero__cartao {
    animation-delay: 380ms;
    animation-fill-mode: backwards;
  }
}
@keyframes entrar {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}
</style>
