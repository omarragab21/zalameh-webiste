<script setup>
import StoreButtons from './StoreButtons.vue'
</script>

<template>
  <section class="cta">
    <span class="cta__blob cta__blob--a"></span>
    <span class="cta__blob cta__blob--b"></span>
    <div class="container cta__in">
      <h2 v-reveal>جرّب زلمة الآن</h2>
      <p v-reveal="100">حمّل التطبيق مجاناً وابدأ اكتشاف الأعمال المحلية القريبة منك في ثواني.</p>
      <div v-reveal="200"><StoreButtons /></div>
    </div>
  </section>
</template>

<style scoped>
.cta { position: relative; background: var(--red); color: #fff; padding: 64px 0 66px; overflow: hidden; }
.cta__in { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px; }
.cta h2 { font-size: 34px; font-weight: 800; }
.cta p { font-size: 16px; opacity: .85; margin-bottom: 10px; }
.cta :deep(.stores) { justify-content: center; gap: 28px; }
.cta__blob { position: absolute; border-radius: 50%; background: rgba(255, 255, 255, .06); animation: drift 14s ease-in-out infinite alternate; }
.cta__blob--a { width: 420px; height: 420px; inset-inline-start: -120px; top: -160px; }
.cta__blob--b { width: 320px; height: 320px; inset-inline-end: -80px; bottom: -150px; animation-delay: -6s; }
@keyframes drift { to { transform: translate(30px, 24px) scale(1.08); } }
@media (max-width: 768px) { .cta { padding: 48px 0; } .cta h2 { font-size: 26px; } .cta p { font-size: 15px; } }
</style>
