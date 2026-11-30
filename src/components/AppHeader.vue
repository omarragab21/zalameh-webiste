<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from './BrandLogo.vue'

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'عن زلمة' },
  { to: '/packages', label: 'الباقات' },
]

const onScroll = () => { scrolled.value = window.scrollY > 8 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => (open.value = false))
// قفل التمرير على html (مش body): لو body بقى overflow:hidden يتحول لـ scroll container
// فيبطّل الهيدر الـ sticky يلصق، والصفحة تكمّل تمرير تحت القائمة وتطلع حته بيضا فوق وسودة تحت
watch(open, (v) => {
  const el = document.documentElement
  el.style.setProperty('overflow', v ? 'hidden' : '')
  el.style.setProperty('overscroll-behavior', v ? 'none' : '')
})
onBeforeUnmount(() => {
  document.documentElement.style.removeProperty('overflow')
  document.documentElement.style.removeProperty('overscroll-behavior')
})
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="header__bar">
      <RouterLink to="/" class="header__logo" aria-label="زلمة - الرئيسية"><BrandLogo :size="60" /></RouterLink>

      <nav class="nav" :class="{ 'is-open': open }" aria-label="القائمة الرئيسية">
        <RouterLink v-for="(l, i) in links" :key="l.to" :to="l.to" class="nav__link" :style="{ '--i': i }">{{ l.label }}</RouterLink>
        <RouterLink to="/join" class="nav__cta" :style="{ '--i': 3 }">انضم لفريق زلمة</RouterLink>
      </nav>

      <button class="burger" :aria-expanded="open" aria-label="القائمة" @click="open = !open">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="scrim" :class="{ 'is-open': open }" @click="open = false"></div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; background: var(--red); color: #fff; transition: box-shadow .3s; }
.header.is-scrolled { box-shadow: 0 6px 24px rgba(120, 20, 8, .28); }
.header__bar { height: var(--header-h); display: flex; align-items: center; justify-content: space-between; padding-inline: 32px; position: relative; z-index: 2; background: var(--red); }
.nav { display: flex; align-items: center; gap: 8px; }
.nav__link { position: relative; padding: 8px 20px; font-size: 14px; color: #fff; opacity: .9; transition: opacity .3s; }
.nav__link::after {
  content: ''; position: absolute; inset-inline: 20px; bottom: 0; height: 1px; background: #fff;
  transform: scaleX(0); transform-origin: right; transition: transform .4s var(--ease);
}
.nav__link:hover { opacity: 1; }
.nav__link:hover::after, .nav__link.router-link-exact-active::after { transform: scaleX(1); }
.nav__link.router-link-exact-active { opacity: 1; }
.nav__cta {
  margin-inline-start: 8px; height: 40px; padding: 0 12px; min-width: 117px; display: inline-flex; align-items: center; justify-content: center;
  background: #fff; color: #161616; border-radius: 4px; font-size: 14px; transition: transform .3s var(--ease), box-shadow .3s, background .3s;
}
.nav__cta:hover { transform: translateY(-2px); box-shadow: 0 8px 18px rgba(0, 0, 0, .22); background: var(--bg-2); }
.nav__cta.router-link-exact-active { box-shadow: inset 0 0 0 2px rgba(216, 63, 42, .35); }
.burger { display: none; width: 44px; height: 44px; background: none; border: 0; padding: 10px; flex-direction: column; justify-content: center; gap: 5px; }
.burger span { display: block; height: 2px; background: #fff; border-radius: 2px; transition: transform .4s var(--ease), opacity .25s; }
.is-open .burger span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.is-open .burger span:nth-child(2) { opacity: 0; }
.is-open .burger span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.scrim { display: none; }

@media (max-width: 860px) {
  .header__bar { padding-inline: 20px; }
  .burger { display: flex; }
  .nav {
    position: absolute; top: 100%; inset-inline: 0; flex-direction: column; align-items: stretch; gap: 0; background: var(--red);
    padding: 8px 20px 24px; border-top: 1px solid rgba(255, 255, 255, .15); z-index: 1;
    transform: translateY(-12px); opacity: 0; visibility: hidden; transition: transform .45s var(--ease), opacity .3s, visibility .45s;
    box-shadow: 0 20px 30px rgba(90, 15, 5, .35);
  }
  .nav.is-open { transform: none; opacity: 1; visibility: visible; }
  .nav__link { padding: 16px 4px; font-size: 16px; border-bottom: 1px solid rgba(255, 255, 255, .12); opacity: 0; transform: translateX(16px); }
  .nav__link::after { display: none; }
  .nav__link.router-link-exact-active { font-weight: 700; }
  .nav.is-open .nav__link, .nav.is-open .nav__cta { opacity: 1; transform: none; transition: opacity .4s calc(var(--i) * 70ms + 120ms), transform .5s var(--ease) calc(var(--i) * 70ms + 120ms); }
  .nav__cta { margin: 20px 0 0; height: 48px; opacity: 0; transform: translateX(16px); font-size: 15px; }
  .scrim { display: block; position: fixed; inset: var(--header-h) 0 0; background: rgba(26, 8, 6, .5); opacity: 0; pointer-events: none; transition: opacity .35s; z-index: 0; }
  .scrim.is-open { opacity: 1; pointer-events: auto; }
}
</style>
