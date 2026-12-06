<template>
  <SecaoHero />
  <SecaoServicos />
  <SecaoProjetos />
  <SecaoIronman />
  <SecaoProcesso />
  <SecaoSobre />
  <SecaoLivros />
  <SecaoContato />
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { paginas } from '@/data/paginas'
import { servicos } from '@/data/servicos'
import { montarHead } from '@/services/seo'
import SecaoHero from '@/components/secoes/SecaoHero.vue'
import SecaoServicos from '@/components/secoes/SecaoServicos.vue'
import SecaoProjetos from '@/components/secoes/SecaoProjetos.vue'
import SecaoIronman from '@/components/secoes/SecaoIronman.vue'
import SecaoProcesso from '@/components/secoes/SecaoProcesso.vue'
import SecaoSobre from '@/components/secoes/SecaoSobre.vue'
import SecaoLivros from '@/components/secoes/SecaoLivros.vue'
import SecaoContato from '@/components/secoes/SecaoContato.vue'

const catalogo = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Carlos Amaral · Desenvolvimento com IA',
  areaServed: 'BR',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços',
    itemListElement: servicos.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.titulo, description: s.texto },
    })),
  },
}

@Component({
  components: { SecaoHero, SecaoServicos, SecaoProjetos, SecaoIronman, SecaoProcesso, SecaoSobre, SecaoLivros, SecaoContato },
})
class InicioView extends Vue {
  @Setup(() => useHead(montarHead(paginas.inicio, [catalogo])))
  head!: unknown
}
export default toNative(InicioView)
</script>
