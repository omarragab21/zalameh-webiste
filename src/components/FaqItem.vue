<script setup>
defineProps({ q: String, a: String, open: Boolean })
defineEmits(['toggle'])
</script>

<template>
  <div class="faq" :class="{ 'is-open': open }">
    <button class="faq__q" :aria-expanded="open" @click="$emit('toggle')">
      <span>{{ q }}</span>
      <i class="faq__chev" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6" /></svg>
      </i>
    </button>
    <div class="faq__body"><div><p>{{ a }}</p></div></div>
  </div>
</template>

<style scoped>
.faq { background: #fff; border: 1px solid var(--line); border-radius: 20px; transition: box-shadow .35s, border-color .35s; }
.faq:hover { box-shadow: 0 10px 28px -12px rgba(216, 63, 42, .25); }
.faq.is-open { border-color: #f6b4ab; }
.faq__q { width: 100%; background: none; border: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 28px 24px 0; padding-bottom: 20px; font-size: 20px; font-weight: 800; color: var(--ink); text-align: start; }
.faq:not(.is-open) .faq__q { padding-bottom: 28px; transition: padding .4s var(--ease); }
.faq__chev { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--tint); color: var(--ink); order: 2; transition: transform .5s var(--ease), background .3s, color .3s; }
.faq:not(.is-open) .faq__chev { transform: rotate(180deg); }
.faq__q:hover .faq__chev { background: var(--red); color: #fff; }
.faq__body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s var(--ease); }
.faq.is-open .faq__body { grid-template-rows: 1fr; }
.faq__body > div { overflow: hidden; }
.faq__body p { padding: 0 24px 28px; font-size: 16px; line-height: 1.9; color: var(--muted-2); opacity: 0; transform: translateY(-6px); transition: opacity .4s, transform .5s var(--ease); }
.faq.is-open .faq__body p { opacity: 1; transform: none; transition-delay: .1s; }
@media (max-width: 640px) { .faq__q { font-size: 16px; padding: 20px 16px 14px; } .faq:not(.is-open) .faq__q { padding-bottom: 20px; } .faq__body p { padding: 0 16px 20px; font-size: 14px; } .faq__chev { width: 34px; height: 34px; } }
</style>
