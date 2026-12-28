<template>
  <div class="servicos">
    <header class="container topo">
      <p class="rotulo">{{ textos.rotulo }}</p>
      <TituloLinhas :linhas="textos.tituloLinhas" />
      <p class="lead">{{ textos.lead }}</p>
      <div class="acoes">
        <a :href="whatsapp" target="_blank" rel="noopener noreferrer" class="botao botao--primario">
          <PhWhatsappLogo :size="20" aria-hidden="true" />
          {{ rotuloWhatsapp }}
        </a>
        <a href="#trabalhos" class="botao botao--secundario">{{ textos.botaoTrabalhos }}</a>
      </div>
    </header>

    <section class="container bloco" aria-labelledby="fazer-titulo">
      <h2 id="fazer-titulo" v-revelar>{{ textos.servicosTitulo }}</h2>
      <ul class="lista lista--servicos">
        <li v-for="(s, i) in servicos" :key="s.titulo" v-revelar="i" class="cartao servico toque">
          <component :is="icones[s.icone]" :size="26" aria-hidden="true" />
          <h3>{{ s.titulo }}</h3>
          <p>{{ s.texto }}</p>
        </li>
      </ul>
    </section>

    <section id="trabalhos" class="container bloco" aria-labelledby="trabalhos-titulo">
      <h2 id="trabalhos-titulo" v-revelar>{{ textos.trabalhosTitulo }}</h2>
      <p v-revelar="1" class="lead">{{ textos.trabalhosTexto }}</p>
      <ul class="lista lista--trabalhos">
        <li v-for="(t, i) in trabalhos" :key="t.id" v-revelar="i % 2" class="cartao trabalho toque">
          <div class="trabalho__moldura">
            <img class="profundidade" :src="t.imagem" :alt="t.imagemAlt" width="1280" height="800" loading="lazy" decoding="async" />
          </div>
          <div class="trabalho__texto">
            <p class="trabalho__tipo">{{ t.tipo }}</p>
            <h3>
              <a :href="t.link" target="_blank" rel="noopener noreferrer">
                {{ t.titulo }} <PhArrowUpRight :size="18" aria-hidden="true" /><span class="sr-only"> (abre em nova aba)</span>
              </a>
            </h3>
            <p>{{ t.texto }}</p>
          </div>
        </li>
      </ul>
    </section>

    <section class="container bloco" aria-labelledby="como-titulo">
      <h2 id="como-titulo" v-revelar>{{ textos.comoTitulo }}</h2>
      <ol class="lista lista--etapas">
        <li v-for="(e, i) in etapas" :key="e.verbo" v-revelar="i" class="etapa">
          <span class="mono etapa__numero" aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ e.verbo }}</h3>
          <p>{{ e.texto }}</p>
        </li>
      </ol>
    </section>

    <section class="container bloco" aria-labelledby="chamar-titulo">
      <div v-revelar class="cartao chamar">
        <h2 id="chamar-titulo">{{ textos.contatoTitulo }}</h2>
        <p class="lead">{{ textos.contatoTexto }}</p>
        <div class="acoes">
          <a :href="whatsapp" target="_blank" rel="noopener noreferrer" class="botao botao--primario">
            <PhWhatsappLogo :size="20" aria-hidden="true" />
            {{ rotuloWhatsapp }}
          </a>
          <a :href="email" class="botao botao--secundario">
            <PhEnvelopeSimple :size="20" aria-hidden="true" />
            {{ rotuloEmail }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { markRaw } from 'vue'
import { useHead } from '@unhead/vue'
import { PhArrowUpRight, PhBrowser, PhDeviceMobile, PhEnvelopeSimple, PhRobot, PhStack, PhWhatsappLogo } from '@phosphor-icons/vue'
import { ASSUNTO_CONTATO, ROTULO_EMAIL, ROTULO_WHATSAPP } from '@/data/navegacao'
import { comoFunciona, paginaServicos, servicosSimples, trabalhos } from '@/data/pagina-servicos'
import { paginas, URL_SITE } from '@/data/paginas'
import { perfil } from '@/data/perfil'
import { projetos } from '@/data/projetos'
import { montarHead } from '@/services/seo'
import { linkEmail, linkWhatsapp } from '@/utils/contato'
import TituloLinhas from '@/components/TituloLinhas.vue'

const dadosServico = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: `${perfil.nomeCurto} · ${paginaServicos.rotulo}`,
  url: `${URL_SITE}${paginas.servicos.caminho}`,
  telephone: `+${perfil.whatsapp}`,
  areaServed: 'BR',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: paginaServicos.rotulo,
    itemListElement: servicosSimples.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.titulo, description: s.texto },
    })),
  },
}

@Component({ components: { PhArrowUpRight, PhEnvelopeSimple, PhWhatsappLogo, TituloLinhas } })
class ServicosView extends Vue {
  @Setup(() => useHead(montarHead(paginas.servicos, [dadosServico])))
  head!: unknown

  readonly textos = paginaServicos
  readonly servicos = servicosSimples
  readonly etapas = comoFunciona
  readonly icones = markRaw({ agente: PhRobot, site: PhBrowser, sistema: PhStack, app: PhDeviceMobile })
  readonly rotuloWhatsapp = ROTULO_WHATSAPP
  readonly rotuloEmail = ROTULO_EMAIL
  readonly whatsapp = linkWhatsapp(perfil.whatsapp, paginaServicos.mensagemWhatsapp)
  readonly email = linkEmail(perfil.email, ASSUNTO_CONTATO, paginaServicos.mensagemWhatsapp)
  readonly trabalhos = trabalhos.flatMap((t) => {
    const p = projetos.find((x) => x.id === t.projeto)
    if (!p?.imagem || !p.link) return []
    return [{ id: p.id, titulo: p.titulo, imagem: p.imagem, imagemAlt: p.imagemAlt, link: p.link, tipo: t.tipo, texto: t.texto }]
  })
}
export default toNative(ServicosView)
</script>

<style scoped>
.servicos {
  padding-bottom: var(--secao);
}
.topo {
  display: grid;
  gap: 20px;
  padding-block: clamp(48px, 8vw, 104px) 0;
}
.topo h1 {
  font-size: clamp(34px, 11.7vw, 112px);
}
.topo .lead {
  max-width: 50ch;
}
.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}
.bloco {
  padding-top: clamp(64px, 8vw, 104px);
}
.bloco > .lead {
  margin-top: 12px;
}
.lista {
  display: grid;
  gap: 16px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}
.lista p {
  color: var(--texto-suave);
}
.servico {
  display: grid;
  gap: 10px;
  align-content: start;
  padding: 24px;
}
.trabalho {
  position: relative;
  overflow: clip;
}
.trabalho__moldura {
  overflow: clip;
  border-bottom: 1px solid var(--linha);
}
.trabalho img {
  /* Folga menor e ancorada à esquerda: não corta o texto da prévia. */
  --folga: 1.05;
  --desliza: 2.2%;
  transform-origin: 0 50%;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}
.trabalho__texto {
  display: grid;
  gap: 8px;
  padding: 20px 24px 24px;
}
.trabalho__tipo {
  justify-self: start;
  padding: 2px 10px;
  border-radius: var(--raio-2);
  background: var(--realce-2);
  font-size: 14px;
}
.trabalho a {
  text-decoration: none;
}
/* O cartão inteiro abre o trabalho. */
.trabalho a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--raio);
}
.trabalho:hover a {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.trabalho a:focus-visible {
  outline: none;
}
.trabalho a:focus-visible::after {
  outline: 2px solid var(--acento);
  outline-offset: -4px;
}
.etapa {
  position: relative;
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 4px 16px;
  padding-block: 0 36px;
}
/* A ligação cresce até a etapa seguinte quando a etapa aparece. */
.etapa:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 44px;
  bottom: 8px;
  left: 17.5px;
  width: 1px;
  background: var(--contorno);
  transform-origin: 50% 0;
  transition: transform 0.7s var(--curva) calc(var(--espera, 0ms) + 200ms);
}
.js .etapa.revelar:not(.visivel)::after {
  transform: scaleY(0);
}
.etapa__numero {
  display: grid;
  grid-row: span 2;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: var(--raio-2);
  background: var(--acento);
  color: var(--acento-contraste);
  font-size: 14px;
}
.chamar {
  display: grid;
  gap: 16px;
  padding: clamp(28px, 6vw, 64px);
}
@media (min-width: 900px) {
  .lista--servicos,
  .lista--etapas {
    grid-template-columns: repeat(4, 1fr);
  }
  .lista--trabalhos {
    grid-template-columns: repeat(6, 1fr);
  }
  .trabalho {
    grid-column: span 2;
  }
  .trabalho:nth-child(-n + 2) {
    grid-column: span 3;
  }
  .etapa {
    grid-template-columns: 1fr;
    gap: 10px;
    align-content: start;
    padding-block: 0;
  }
  .etapa:not(:last-child)::after {
    inset: 18px 0 auto 48px;
    width: auto;
    height: 1px;
    transform-origin: 0 50%;
  }
  .js .etapa.revelar:not(.visivel)::after {
    transform: scaleX(0);
  }
  .etapa__numero {
    grid-row: auto;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .topo > .rotulo,
  .topo > .lead,
  .topo > .acoes {
    animation: entrar 0.5s var(--curva) backwards;
  }
  .topo > .lead {
    animation-delay: 240ms;
  }
  .topo > .acoes {
    animation-delay: 330ms;
  }
}
@keyframes entrar {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
</style>
