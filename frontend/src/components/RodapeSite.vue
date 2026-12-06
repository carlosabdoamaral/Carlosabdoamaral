<template>
  <footer class="rodape">
    <div class="container rodape__grade">
      <div>
        <p class="rodape__nome">{{ perfil.nome }}</p>
        <p class="rodape__texto">{{ perfil.cargo }}. {{ perfil.cidade }}.</p>
      </div>
      <ul class="rodape__redes" aria-label="Redes sociais">
        <li v-for="r in perfil.redes" :key="r.url">
          <a :href="r.url" target="_blank" rel="noopener noreferrer">{{ r.rotulo }}</a>
        </li>
      </ul>
    </div>
    <div class="container rodape__base">
      <p>© {{ ano }} {{ perfil.nomeCurto }}</p>
      <a :href="'mailto:' + perfil.email">{{ perfil.email }}</a>
    </div>
  </footer>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { perfil } from '@/data/perfil'

@Component
class RodapeSite extends Vue {
  readonly perfil = perfil
  readonly ano = new Date().getFullYear()
}
export default toNative(RodapeSite)
</script>

<style scoped>
.rodape {
  border-top: 1px solid var(--linha);
  padding-block: 48px 32px;
  font-size: 15px;
}
.rodape__grade {
  display: grid;
  gap: 24px;
}
.rodape__nome {
  font-weight: 600;
}
.rodape__texto,
.rodape__base {
  color: var(--texto-suave);
}
.rodape__redes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.rodape__redes a,
.rodape__base a {
  color: var(--texto-suave);
  text-decoration: none;
}
.rodape__redes a:hover,
.rodape__base a:hover {
  color: var(--texto);
}
.rodape__base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--linha);
}
@media (min-width: 900px) {
  .rodape__grade {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
}
</style>
