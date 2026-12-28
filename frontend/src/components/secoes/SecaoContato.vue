<template>
  <section id="contato" class="secao contato" aria-labelledby="contato-titulo">
    <div v-revelar class="container contato__caixa">
      <h2 id="contato-titulo">Tem um projeto em mente? Vamos conversar.</h2>
      <p class="lead">
        Conte o que você precisa: um site, um app, um sistema interno ou um agente de IA.
      </p>
      <div class="contato__acoes">
        <a :href="whatsapp" target="_blank" rel="noopener noreferrer" class="botao botao--primario">
          <PhWhatsappLogo :size="20" aria-hidden="true" />
          {{ rotuloWhatsapp }}
        </a>
        <a :href="email" class="botao botao--secundario">
          <PhEnvelopeSimple :size="20" aria-hidden="true" />
          {{ rotuloEmail }}
        </a>
        <a :href="linkedin" target="_blank" rel="noopener noreferrer" class="botao botao--secundario">
          <PhLinkedinLogo :size="20" aria-hidden="true" />
          LinkedIn
        </a>
      </div>
      <p class="contato__email mono">{{ enderecoEmail }}</p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhEnvelopeSimple, PhLinkedinLogo, PhWhatsappLogo } from '@phosphor-icons/vue'
import { perfil } from '@/data/perfil'
import { ASSUNTO_CONTATO, MENSAGEM_WHATSAPP, ROTULO_EMAIL, ROTULO_WHATSAPP } from '@/data/navegacao'
import { linkEmail, linkWhatsapp } from '@/utils/contato'

@Component({ components: { PhEnvelopeSimple, PhLinkedinLogo, PhWhatsappLogo } })
class SecaoContato extends Vue {
  readonly rotuloWhatsapp = ROTULO_WHATSAPP
  readonly rotuloEmail = ROTULO_EMAIL
  readonly whatsapp = linkWhatsapp(perfil.whatsapp, MENSAGEM_WHATSAPP)
  readonly enderecoEmail = perfil.email
  readonly email = linkEmail(
    perfil.email,
    ASSUNTO_CONTATO,
    'Olá, Carlos! Vi seu site e gostaria de conversar sobre um projeto.\n\nO que preciso:\n',
  )
  readonly linkedin = perfil.redes.find((r) => r.rotulo === 'LinkedIn')?.url ?? ''
}
export default toNative(SecaoContato)
</script>

<style scoped>
.contato__caixa {
  display: grid;
  gap: 24px;
  justify-items: start;
  padding: clamp(32px, 6vw, 72px);
  border-radius: calc(var(--raio) + 8px);
  background:
    radial-gradient(90% 140% at 100% 0%, color-mix(in srgb, var(--acento) 32%, transparent), transparent 60%),
    var(--superficie);
  border: 1px solid var(--linha);
}
h2 {
  max-width: 16ch;
  font-size: clamp(34px, 5vw, 60px);
}
.contato__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}
.contato__email {
  color: var(--texto-suave);
  font-size: 14px;
}
</style>
