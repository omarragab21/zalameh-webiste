<script setup>
import logo from '../assets/logo.svg'
import wordmark from '../assets/wordmark.svg'
// size = ارتفاع الأيقونة بالبكسل، والكلمة تتناسب معها
defineProps({ size: { type: Number, default: 56 }, tagline: String })
</script>

<template>
  <span class="logo" :style="{ '--s': size + 'px' }">
    <img :src="logo" class="logo__icon" alt="زلمة" />
    <span class="logo__text">
      <img :src="wordmark" class="logo__word" alt="" aria-hidden="true" />
      <span v-if="tagline" class="logo__tag">{{ tagline }}</span>
    </span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: calc(var(--s) * .12); color: #fff; }
.logo__icon { display: block; height: var(--s); width: auto; transition: transform .6s var(--ease); }
.logo:hover .logo__icon { transform: rotate(-6deg) scale(1.06); }
.logo__text { display: flex; flex-direction: column; gap: 8px; }
.logo__word { display: block; height: calc(var(--s) * .4); width: auto; }
.logo__tag { font-size: 14px; color: rgba(255, 255, 255, .7); line-height: 1; }
@media (max-width: 480px) { .logo { --s: 48px !important; } }
</style>
