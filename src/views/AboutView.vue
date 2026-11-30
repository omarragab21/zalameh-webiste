<script setup>
import CtaSection from '../components/CtaSection.vue'
import about from '../assets/about.webp'
</script>

<template>
  <section class="about">
    <div class="container">
      <h1 class="section-title" v-reveal>زلمة — دليلك للمكان الصح</h1>

      <div class="about__grid">
        <div class="about__text">
          <h2 v-reveal="100">اكتشف كل شيء حولك</h2>
          <p v-reveal="180">زلمة هو تطبيق أردني يجمع لك المتاجر والمحلات والخدمات المحلية في مكان واحد، لتكتشف الأماكن القريبة منك بسهولة وتتواصل معها مباشرة.</p>
          <p v-reveal="240">سواء كنت تبحث عن مطعم، كافيه، متجر ملابس، إلكترونيات، خدمات، أماكن ترفيه أو أي شيء آخر، زلمة بيدلّك على الخيارات القريبة منك، مع إمكانية استكشاف المنتجات والخدمات والعروض والتواصل مع المتجر مباشرة عبر واتساب أو اتصال.</p>
          <p v-reveal="300">بدون تعقيد، بدون وسطاء، وبدون عمولات على طلباتك.</p>
          <p v-reveal="360" class="about__sign">زلمة — اكتشف، اختار، وتواصل.</p>
        </div>
        <figure class="about__img" v-reveal:left="150">
          <img :src="about" alt="زلمة بلّش يلف الأردن" width="520" height="360" />
        </figure>
      </div>
    </div>
  </section>
  <CtaSection />
</template>

<style scoped>
.about { padding: 76px 0 80px; background: var(--bg); }
.about__grid { display: grid; grid-template-columns: minmax(0, 1fr) 520px; gap: 80px; align-items: center; margin-top: 56px; }
.about__text h2 { font-size: 28px; font-weight: 800; color: var(--ink); margin-bottom: 20px; }
.about__text p { font-size: 16px; line-height: 2; color: var(--muted-2); }
.about__text .about__sign { color: var(--muted); font-weight: 700; margin-top: 4px; }
.about__img { margin: 0; height: 360px; border-radius: 24px; overflow: hidden; box-shadow: 0 24px 48px -16px rgba(120, 30, 15, .28); }
.about__img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; transition: transform 1.2s var(--ease); }
.about__img:hover img { transform: scale(1.06); }
@media (max-width: 960px) {
  .about { padding: 48px 0 56px; }
  .about__grid { grid-template-columns: 1fr; gap: 32px; margin-top: 32px; }
  .about__img { order: -1; height: 300px; }
  .about__text h2 { font-size: 24px; }
}
@media (max-width: 480px) { .about__img { height: 240px; border-radius: 18px; } .about__text p { line-height: 1.9; } }
</style>
