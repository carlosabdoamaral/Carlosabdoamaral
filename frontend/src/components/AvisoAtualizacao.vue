<template>
  <div v-if="temNovaVersao" class="aviso" role="status">
    <p>Há uma versão nova do site.</p>
    <button type="button" class="botao botao--primario" @click="atualizar">
      <PhArrowsClockwise :size="18" aria-hidden="true" />
      Atualizar
    </button>
    <button type="button" class="aviso__fechar" aria-label="Dispensar aviso" @click="temNovaVersao = false">
      <PhX :size="18" />
    </button>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { PhArrowsClockwise, PhX } from '@phosphor-icons/vue'

/** Prompt de atualização do PWA. Registro só no navegador e só em produção. */
@Component({ components: { PhArrowsClockwise, PhX } })
class AvisoAtualizacao extends Vue {
  temNovaVersao = false
  private atualizarSw: ((recarregar?: boolean) => Promise<void>) | null = null

  async mounted(): Promise<void> {
    if (!import.meta.env.PROD) return
    const { registerSW } = await import('virtual:pwa-register')
    this.atualizarSw = registerSW({
      onNeedRefresh: () => {
        this.temNovaVersao = true
      },
    })
  }

  atualizar(): void {
    void this.atualizarSw?.(true)
  }
}
export default toNative(AvisoAtualizacao)
</script>

<style scoped>
.aviso {
  position: fixed;
  z-index: 60;
  right: 16px;
  bottom: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 420px;
  margin-left: auto;
  padding: 12px 12px 12px 18px;
  border: 1px solid var(--linha);
  border-radius: var(--raio);
  background: var(--superficie);
  box-shadow: var(--sombra);
}
.aviso p {
  flex: 1;
  font-size: 15px;
}
.aviso .botao {
  min-height: 40px;
  padding: 0 16px;
  font-size: 15px;
}
.aviso__fechar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--texto-suave);
  cursor: pointer;
}
</style>
