<script setup>
import BrandLogo from './BrandLogo.vue'
import AppIcon from './AppIcon.vue'
import flag from '../assets/flag.png'
import { LINKS } from '../config'

const socials = [
  { n: 'youtube', l: 'يوتيوب', h: LINKS.youtube },
  { n: 'instagram', l: 'انستغرام', h: LINKS.instagram },
  { n: 'facebook', l: 'فيسبوك', h: LINKS.facebook },
  { n: 'linkedin', l: 'لينكدإن', h: LINKS.linkedin },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <BrandLogo :size="72" tagline="دليل المتاجر المحلية الأردنية" />
        <div class="footer__social">
          <h3>تابعونا على</h3>
          <div class="footer__icons">
            <a v-for="s in socials" :key="s.n" :href="s.h" :aria-label="s.l" target="_blank" rel="noopener"><AppIcon :name="s.n" :size="18" /></a>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© 2026. جميع الحقوق محفوظة.</span>
        <span class="made">صنع بـ <i class="heart">❤️</i> في الأردن <img :src="flag" alt="" width="14" height="14" /></span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--ink); color: #fff; padding: 48px 0 0; }
.footer__top { display: flex; justify-content: space-between; align-items: flex-start; gap: 32px; padding-bottom: 40px; }
.footer__social h3 { font-size: 20px; font-weight: 800; margin-bottom: 16px; }
.footer__icons { display: flex; gap: 12px; }
.footer__icons a {
  width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(255, 255, 255, .1); color: rgba(255, 255, 255, .9);
  transition: background .3s, transform .35s var(--ease), color .3s;
}
.footer__icons a:hover { background: var(--red); transform: translateY(-4px) rotate(-6deg); color: #fff; }
.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, .1); display: flex; justify-content: space-between; align-items: center;
  padding: 32px 0 36px; font-size: 12px; color: rgba(255, 255, 255, .6);
}
.made { display: inline-flex; align-items: center; gap: 4px; }
.heart { display: inline-block; font-style: normal; animation: beat 1.6s ease-in-out infinite; }
@keyframes beat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.3); } 30% { transform: scale(1); } 45% { transform: scale(1.2); } }
@media (max-width: 640px) {
  .footer__top { flex-direction: column; align-items: center; text-align: center; }
  .footer__bottom { flex-direction: column; gap: 10px; }
}
</style>
