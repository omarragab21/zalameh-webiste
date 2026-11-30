<script setup>
import { whatsappLink } from '../config'
const props = defineProps({ pkg: Object })
const href = whatsappLink(`مرحباً، أودّ الاستفسار عن باقة ${props.pkg.name}.`)
</script>

<template>
  <article class="card" :class="{ 'card--featured': pkg.featured }">
    <header>
      <h3>{{ pkg.name }}</h3>
      <span v-if="pkg.badge" class="badge">{{ pkg.badge }}</span>
    </header>
    <p class="card__tag">{{ pkg.tagline }}</p>
    <div class="card__price"><b>{{ pkg.price }}</b> <span class="cur">د.أ</span><small v-if="pkg.period"> / {{ pkg.period }}</small></div>
    <p class="card__aud">{{ pkg.audience }}</p>
    <ul>
      <li v-for="f in pkg.features" :key="f">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg>
        <span>{{ f }}</span>
      </li>
    </ul>
    <a :href="href" target="_blank" rel="noopener" class="card__btn">تواصل معنا</a>
  </article>
</template>

<style scoped>
.card { display: flex; flex-direction: column; height: 100%; background: #fff; border: 1px solid var(--line); border-radius: 24px; padding: 32px 26px 26px; transition: transform .5s var(--ease), box-shadow .5s var(--ease); }
.card:hover { transform: translateY(-8px); box-shadow: 0 28px 44px -20px rgba(216, 63, 42, .3); }
header { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
h3 { font-size: 24px; font-weight: 800; color: var(--ink); }
.badge { font-size: 12px; background: #111; color: #fff; padding: 4px 11px; border-radius: 100px; white-space: nowrap; }
.card__tag { margin-top: 14px; font-size: 12px; line-height: 1.5; color: var(--muted); min-height: 36px; }
.card__price { margin-top: 20px; color: var(--ink); display: flex; align-items: baseline; gap: 6px; }
.card__price b { font-size: 38px; font-weight: 800; line-height: 1; }
.card__price .cur { font-size: 38px; font-weight: 800; line-height: 1; }
.card__price small { font-size: 14px; font-weight: 400; color: var(--muted-2); }
.card__aud { margin-top: 20px; font-size: 12px; line-height: 1.8; color: var(--muted); min-height: 22px; }
ul { margin: 22px 0 28px; display: flex; flex-direction: column; gap: 16px; flex: 1; }
li { display: flex; gap: 10px; align-items: center; font-size: 12px; line-height: 1.45; color: var(--ink-2); }
li svg { flex: none; }
.card__btn { height: 44px; display: grid; place-items: center; background: var(--red); color: #fff; border-radius: 4px; font-size: 16px; transition: background .3s, transform .3s var(--ease), box-shadow .3s; }
.card__btn:hover { background: var(--red-dark); transform: translateY(-2px); box-shadow: 0 10px 20px -6px rgba(216, 63, 42, .55); }

.card--featured { background: var(--red); border-color: var(--red); color: #fff; box-shadow: 0 20px 24px -4px rgba(16, 24, 40, .08), 0 8px 8px -4px rgba(16, 24, 40, .03); position: relative; }
.card--featured h3, .card--featured .card__price { color: #fff; }
.card--featured .card__tag, .card--featured .card__aud, .card--featured li, .card--featured .card__price small { color: rgba(255, 255, 255, .92); }
.card--featured .card__btn { background: #fff; color: var(--ink-2); }
.card--featured .card__btn:hover { background: var(--bg-2); }
.card--featured::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, .14) 50%, transparent 70%); background-size: 250% 100%; animation: sheen 5s ease-in-out infinite; }
@keyframes sheen { 0% { background-position: 120% 0; } 60%, 100% { background-position: -120% 0; } }
@media (max-width: 480px) { .card { padding: 26px 20px 22px; } }
</style>
