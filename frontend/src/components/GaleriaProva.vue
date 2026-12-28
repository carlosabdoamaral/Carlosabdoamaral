<template>
  <ul class="galeria">
    <li v-for="(f, i) in fotos" :key="f.id" v-revelar="i" class="galeria__item">
      <figure>
        <img
          :src="`/img/ironman/${f.id}-900.webp`"
          :srcset="`/img/ironman/${f.id}-560.webp 560w, /img/ironman/${f.id}-900.webp 900w`"
          sizes="(min-width: 900px) 280px, 46vw"
          :alt="f.alt"
          width="900"
          height="1125"
          loading="lazy"
          decoding="async"
        />
        <figcaption><span class="mono">0{{ i + 1 }}</span> {{ f.legenda }}</figcaption>
      </figure>
    </li>
  </ul>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { ironman } from '@/data/ironman'

@Component
class GaleriaProva extends Vue {
  readonly fotos = ironman.fotos
}
export default toNative(GaleriaProva)
</script>

<style scoped>
.galeria {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
figure {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: var(--raio);
}
img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  transition: transform 0.8s var(--curva);
}
figure:hover img {
  transform: scale(1.04);
}
figcaption {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 40px 14px 12px;
  background: linear-gradient(transparent, rgb(0 0 0 / 0.72));
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}
figcaption .mono {
  color: rgb(255 255 255 / 0.85);
  font-size: 12px;
}
@media (min-width: 900px) {
  .galeria {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  .galeria__item:nth-child(even) {
    padding-top: 32px;
  }
}
</style>
