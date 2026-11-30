<script setup>
import { ref } from 'vue'
import PackageCard from '../components/PackageCard.vue'
import FaqItem from '../components/FaqItem.vue'
import CtaSection from '../components/CtaSection.vue'
import { packages, faqs } from '../data/packages'

const openIdx = ref(-1)
const toggle = (i) => (openIdx.value = openIdx.value === i ? -1 : i)
</script>

<template>
  <section class="packs">
    <div class="container">
      <h1 class="section-title" v-reveal>باقات زلمة تنمي مع نشاطك</h1>
      <div class="packs__grid">
        <div v-for="(p, i) in packages" :key="p.id" class="packs__item" :class="{ 'is-featured': p.featured }" v-reveal="i * 110">
          <PackageCard :pkg="p" />
        </div>
      </div>
    </div>
  </section>

  <section class="faqs">
    <div class="container faqs__in">
      <h2 class="section-title" v-reveal>عندك سؤال؟ زلمة بجاوبك</h2>
      <div class="faqs__list">
        <FaqItem v-for="(f, i) in faqs" :key="f.q" :q="f.q" :a="f.a" :open="openIdx === i" v-reveal="i * 70" @toggle="toggle(i)" />
      </div>
    </div>
  </section>
  <CtaSection />
</template>

<style scoped>
.packs { padding: 76px 0 80px; background: var(--bg); }
.packs__grid { margin-top: 56px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.packs__item { min-width: 0; }
.faqs { background: var(--tint); padding: 76px 0 84px; }
.faqs__in { max-width: 920px; }
.faqs__list { margin-top: 48px; display: flex; flex-direction: column; gap: 16px; }
@media (max-width: 1100px) { .packs__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .packs, .faqs { padding: 48px 0 56px; }
  .packs__grid { grid-template-columns: 1fr; margin-top: 32px; }
  .faqs__list { margin-top: 28px; gap: 12px; }
}
</style>
