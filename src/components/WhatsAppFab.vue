<script setup>
import AppIcon from './AppIcon.vue'
import { whatsappLink } from '../config'
</script>

<template>
  <a class="fab" :href="whatsappLink('مرحباً، أحتاج مساعدة بخصوص زلمة')" target="_blank" rel="noopener" aria-label="تواصل معنا عبر واتساب">
    <AppIcon name="whatsapp" :size="30" />
  </a>
</template>

<style scoped>
.fab {
  position: fixed; left: 32px; right: auto; bottom: 28px; z-index: 60; width: 60px; height: 60px; border-radius: 50%;
  display: grid; place-items: center; background: #25D366; color: #fff; box-shadow: 0 4px 12px rgba(0, 0, 0, .25);
  animation: pop .6s var(--ease) .8s both; transition: transform .3s var(--ease);
}
.fab::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #25D366; z-index: -1; animation: ring 2.4s ease-out infinite; }
.fab:hover { transform: scale(1.1) rotate(-8deg); }
@keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }
@keyframes ring { from { transform: scale(1); opacity: .6; } to { transform: scale(1.7); opacity: 0; } }
@media (max-width: 768px) { .fab { left: 16px; right: auto; bottom: 16px; width: 52px; height: 52px; } }
</style>
