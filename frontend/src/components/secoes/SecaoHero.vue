<template>
  <section class="hero" aria-labelledby="hero-titulo">
    <div class="container hero__grade">
      <div class="hero__texto">
        <h1 id="hero-titulo">Sites, apps e agentes de IA que trabalham pelo seu negócio</h1>
        <p class="lead">
          Sou {{ nome }}, desenvolvedor fullstack com pós em IA. Uso um time de agentes para entregar mais rápido, com
          qualidade.
        </p>
        <div class="hero__acoes">
          <RouterLink to="/#contato" class="botao botao--primario">
            {{ rotuloContato }}
            <PhArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/#projetos" class="botao botao--secundario">Ver projetos</RouterLink>
        </div>
      </div>
      <figure class="hero__foto">
        <img
          :src="foto"
          :srcset="`/img/carlos-480.webp 480w, ${foto} 960w`"
          sizes="(min-width: 900px) 420px, 80vw"
          :alt="fotoAlt"
          width="960"
          height="1200"
          fetchpriority="high"
        />
      </figure>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhArrowRight } from '@phosphor-icons/vue'
import { perfil } from '@/data/perfil'
import { ROTULO_CONTATO } from '@/data/navegacao'

@Component({ components: { PhArrowRight } })
class SecaoHero extends Vue {
  readonly nome = perfil.nomeCurto
  readonly foto = perfil.foto
  readonly fotoAlt = perfil.fotoAlt
  readonly rotuloContato = ROTULO_CONTATO
}
export default toNative(SecaoHero)
</script>

<style scoped>
.hero {
  overflow-x: clip;
  padding-block: clamp(40px, 7vw, 88px) clamp(56px, 8vw, 96px);
}
.hero__grade {
  display: grid;
  gap: 40px;
  align-items: center;
}
.hero h1 {
  font-size: clamp(40px, 6vw, 68px);
  line-height: 1.02;
  letter-spacing: -0.045em;
  max-width: 14ch;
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
.hero__foto {
  position: relative;
  margin: 0;
  width: min(100%, 420px);
  justify-self: center;
}
.hero__foto::before {
  content: '';
  position: absolute;
  inset: 18px -18px -18px 18px;
  border-radius: calc(var(--raio) + 8px);
  background: linear-gradient(150deg, var(--acento), transparent 70%);
  opacity: 0.55;
}
.hero__foto img {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: calc(var(--raio) + 8px);
  box-shadow: var(--sombra);
}
@media (min-width: 900px) {
  .hero__grade {
    grid-template-columns: 1.25fr 0.75fr;
    gap: 64px;
  }
  .hero__foto {
    justify-self: end;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .hero__texto > *,
  .hero__foto {
    animation: entrar 0.9s var(--curva) both;
  }
  .hero__texto > :nth-child(2) {
    animation-delay: 80ms;
  }
  .hero__texto > :nth-child(3) {
    animation-delay: 160ms;
  }
  .hero__foto {
    animation-delay: 120ms;
  }
}
@keyframes entrar {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}
</style>
