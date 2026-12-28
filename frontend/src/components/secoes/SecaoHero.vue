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
          <a :href="whatsapp" target="_blank" rel="noopener noreferrer" class="botao botao--primario">
            <PhWhatsappLogo :size="20" aria-hidden="true" />
            {{ rotuloWhatsapp }}
          </a>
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

        <RouterLink to="/#servicos" class="hero__cartao">
          <span class="hero__cartao-rotulo">{{ textos.cartaoRotulo }}</span>
          <span class="hero__servicos">
            <span v-for="s in servicos" :key="s.icone" class="hero__servico">
              <span class="hero__icone"><component :is="icones[s.icone]" :size="18" aria-hidden="true" /></span>
              {{ s.titulo }}
            </span>
          </span>
          <span class="hero__cartao-link">
            {{ textos.cartaoLink }}
            <PhArrowUpRight :size="16" aria-hidden="true" />
          </span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { markRaw } from 'vue'
import { PhArrowUpRight, PhBrowser, PhDeviceMobile, PhRobot, PhStack, PhWhatsappLogo } from '@phosphor-icons/vue'
import type { IconeServico } from '@/types'
import { hero } from '@/data/hero'
import { servicos } from '@/data/servicos'
import { MENSAGEM_WHATSAPP, ROTULO_WHATSAPP } from '@/data/navegacao'
import { perfil } from '@/data/perfil'
import { linkWhatsapp } from '@/utils/contato'

@Component({ components: { PhArrowUpRight, PhWhatsappLogo } })
class SecaoHero extends Vue {
  readonly textos = hero
  readonly foto = hero.foto
  readonly servicos = servicos
  readonly icones: Record<IconeServico, unknown> = markRaw({
    agente: PhRobot,
    site: PhBrowser,
    sistema: PhStack,
    app: PhDeviceMobile,
  })
  readonly rotuloWhatsapp = ROTULO_WHATSAPP
  readonly whatsapp = linkWhatsapp(perfil.whatsapp, MENSAGEM_WHATSAPP)
}
export default toNative(SecaoHero)
</script>

<style scoped>
.hero {
  position: relative;
  padding-block: clamp(40px, 6vw, 80px) clamp(64px, 9vw, 112px);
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
  border-radius: var(--raio-2);
  background: var(--realce);
  font-size: 14px;
  color: var(--texto-suave);
}
.hero__ponto {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--acento);
  box-shadow: 0 0 0 4px var(--realce-2);
}
.hero h1 {
  margin-top: 24px;
  font-size: clamp(42px, 6.4vw, 80px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  max-width: 13ch;
}
.hero h1 em {
  font-style: normal;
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
  padding-bottom: 200px;
}
.hero__foto {
  position: relative;
  margin: 0;
}
.hero__foto img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--raio);
  box-shadow: var(--sombra);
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
  border: 1px solid var(--vidro-borda);
  border-radius: var(--raio);
  background: var(--vidro);
  -webkit-backdrop-filter: var(--desfoque);
  backdrop-filter: var(--desfoque);
  box-shadow: var(--sombra);
  color: var(--texto);
  text-decoration: none;
  transition:
    transform 0.4s var(--curva),
    border-color 0.4s var(--curva);
}
.hero__cartao:hover {
  transform: translateY(-4px);
  border-color: var(--contorno);
}
.hero__cartao-rotulo {
  font-size: 14px;
  color: var(--texto-suave);
  font-weight: 500;
}
.hero__servicos {
  display: grid;
  gap: 10px;
  padding-block: 4px 14px;
  border-bottom: 1px solid var(--linha);
}
.hero__servico {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 500;
}
.hero__icone {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--raio-2);
  background: var(--realce-2);
  color: var(--texto);
}
.hero__cartao-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 500;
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
    bottom: -32px;
    width: 330px;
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
    transform: translateY(8px);
  }
}
</style>
