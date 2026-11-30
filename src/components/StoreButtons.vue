<script setup>
import AppIcon from './AppIcon.vue'
import { LINKS } from '../config'
</script>

<template>
  <div class="stores">
    <a :href="LINKS.appStore" class="store" target="_blank" rel="noopener">
      <AppIcon name="apple" :size="26" />
      <span><small>حمل التطبيق من</small><b>متجر أبل ستور</b></span>
    </a>
    <a :href="LINKS.googlePlay" class="store" target="_blank" rel="noopener">
      <AppIcon name="play" :size="24" />
      <span><small>حمل التطبيق من</small><b>متجر جوجل بلاي</b></span>
    </a>
  </div>
</template>

<style scoped>
.stores { display: flex; gap: 28px; flex-wrap: wrap; }
.store {
  display: inline-flex; align-items: center; gap: 12px; height: 46px; padding: 0 18px;
  color: #fff; border: 1px solid rgba(255, 255, 255, .9); border-radius: 4px; min-width: 157px;
  transition: background .3s, color .3s, transform .3s var(--ease), box-shadow .3s;
}
.store span { display: flex; flex-direction: column; line-height: 1.25; }
.store small { font-size: 11px; font-weight: 400; opacity: .9; }
.store b { font-size: 13px; font-weight: 700; }
.store:hover { background: #fff; color: var(--red); transform: translateY(-3px); box-shadow: 0 10px 22px rgba(0, 0, 0, .2); }
.store:active { transform: translateY(0); }
@media (max-width: 480px) { .stores { gap: 10px; justify-content: center; flex-wrap: nowrap; } .store { min-width: 0; flex: 1 1 0; justify-content: center; padding: 0 8px; gap: 8px; } .store b, .store small { white-space: nowrap; } .store b { font-size: 12px; } }
</style>
