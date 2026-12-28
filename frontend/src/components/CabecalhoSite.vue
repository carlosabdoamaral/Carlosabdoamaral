<template>
  <header class="cabecalho" :class="{ 'cabecalho--aberto': aberto }">
    <div class="container cabecalho__barra">
      <RouterLink to="/" class="marca" @click="fechar">
        <span class="marca__sigla mono" aria-hidden="true">CA</span>
        <span>{{ nome }}</span>
      </RouterLink>

      <nav id="menu-principal" class="menu" aria-label="Principal">
        <RouterLink v-for="item in itens" :key="item.url" :to="item.url" class="menu__link" @click="fechar">
          {{ item.rotulo }}
        </RouterLink>
        <RouterLink to="/#contato" class="botao botao--primario menu__cta" @click="fechar">{{ rotuloContato }}</RouterLink>
      </nav>

      <button
        class="alternar"
        type="button"
        :aria-expanded="aberto"
        aria-controls="menu-principal"
        :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
        @click="aberto = !aberto"
      >
        <PhX v-if="aberto" :size="24" />
        <PhList v-else :size="24" />
      </button>
    </div>
  </header>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhList, PhX } from '@phosphor-icons/vue'
import { navegacao, ROTULO_CONTATO } from '@/data/navegacao'
import { perfil } from '@/data/perfil'

@Component({ components: { PhList, PhX } })
class CabecalhoSite extends Vue {
  aberto = false
  readonly itens = navegacao
  readonly nome = perfil.nomeCurto
  readonly rotuloContato = ROTULO_CONTATO

  fechar(): void {
    this.aberto = false
  }
}
export default toNative(CabecalhoSite)
</script>

<style scoped>
.cabecalho {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--vidro);
  -webkit-backdrop-filter: var(--desfoque);
  backdrop-filter: var(--desfoque);
  border-bottom: 1px solid var(--linha);
}
.cabecalho__barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
}
.marca {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 550;
  letter-spacing: -0.01em;
  text-decoration: none;
}
.marca__sigla {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--raio-2);
  background: var(--acento);
  color: var(--acento-contraste);
  font-size: 13px;
  font-weight: 600;
}
.menu {
  display: none;
}
.alternar {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--contorno);
  border-radius: var(--raio-2);
  background: transparent;
  color: var(--texto);
  cursor: pointer;
}
.cabecalho--aberto .menu {
  position: absolute;
  inset: 68px 0 auto;
  display: grid;
  gap: 4px;
  padding: 16px var(--margem) 24px;
  background: var(--elevado);
  border-bottom: 1px solid var(--linha);
}
.menu__link {
  padding: 12px 4px;
  color: var(--texto-suave);
  text-decoration: none;
  font-weight: 500;
}
.menu__link:hover,
.menu__link.router-link-exact-active:not([href*="#"]) {
  color: var(--texto);
}
.menu__cta {
  justify-content: center;
  margin-top: 8px;
}
/* No celular o cabeçalho é quase sólido: o desfoque sobre o fundo em movimento custa caro. */
@media (max-width: 899px) {
  .cabecalho {
    background: color-mix(in srgb, var(--elevado) 95%, transparent);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
@media (min-width: 900px) {
  .alternar {
    display: none;
  }
  .menu,
  .cabecalho--aberto .menu {
    position: static;
    display: flex;
    align-items: center;
    gap: 28px;
    padding: 0;
    background: none;
    border: 0;
  }
  .menu__link {
    padding: 0;
    font-size: 15px;
  }
  .menu__cta {
    margin: 0 0 0 4px;
    min-height: 40px;
    padding: 0 18px;
    font-size: 15px;
  }
}
</style>
