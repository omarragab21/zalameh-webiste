<script setup>
import StoreButtons from '../components/StoreButtons.vue'
import screen from '../assets/app-screen.webp'
import { ref, onMounted } from 'vue'
import QRCode from 'qrcode'

const qr = ref('')
onMounted(async () => {
  // الـ QR يشير لـ /get وهو يختار المتجر حسب نظام الجهاز الماسح
  qr.value = await QRCode.toDataURL(`${location.origin}/get`, { margin: 0, width: 300, errorCorrectionLevel: 'M' })
})
</script>

<template>
  <section class="hero">
    <span class="orb orb--1"></span>
    <span class="orb orb--2"></span>
    <span class="orb orb--3"></span>

    <div class="container hero__grid">
      <div class="hero__text">
        <span class="pill hero__in" style="--d: 0ms">دليل المتاجر المحلية الأردنية</span>
        <h1 class="hero__in" style="--d: 120ms">اكتشف كل ما حولك<br />مع زلمة</h1>
        <p class="hero__in" style="--d: 240ms">
          تصفّح المنتجات والخدمات، اكتشف العروض والخصومات، تابع أحدث الوظائف،
          مباشرة عبر الواتساب، دون وسطاء أو عمولات.
        </p>
        <div class="hero__in" style="--d: 360ms"><StoreButtons /></div>

        <div class="qr hero__in" style="--d: 480ms">
          <span class="qr__or">أو</span>
          <span class="qr__label">امسح الرمز</span>
          <div class="qr__code"><img v-if="qr" :src="qr" alt="رمز QR لتحميل تطبيق زلمة" width="150" height="150" /></div>
        </div>
      </div>

      <div class="hero__phone">
        <div class="phone">
          <div class="phone__frame">
            <span class="phone__notch"></span>
            <img :src="screen" alt="شاشة تطبيق زلمة" width="310" height="671" />
            <span class="phone__shine"></span>
          </div>
        </div>
        <span class="phone__shadow"></span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; background: var(--red); color: #fff; min-height: calc(100vh - var(--header-h)); min-height: calc(100svh - var(--header-h)); display: flex; align-items: center; overflow: hidden; padding: 40px 0; }
.hero__grid { position: relative; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); align-items: center; gap: 48px; }
.hero__text { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; max-width: 680px; margin-inline-start: auto; width: 100%; }
.hero__in { animation: fade-up .9s var(--ease) var(--d) both; }
.pill { padding: 6px 18px; border: 1px solid rgba(255, 255, 255, .5); border-radius: 100px; font-size: 12px; background: rgba(255, 255, 255, .06); }
h1 { font-size: 60px; white-space: nowrap; font-weight: 800; line-height: 1.22; letter-spacing: -.01em; }
.hero__text > p { font-size: 19px; line-height: 1.9; color: rgba(255, 255, 255, .9); }

.qr { display: flex; align-items: center; gap: 28px; margin-top: 6px; }
.qr__code { background: #fff; padding: 10px; width: 170px; height: 170px; border-radius: 8px; transition: transform .4s var(--ease); }
.qr__code:hover { transform: rotate(-3deg) scale(1.05); }
.qr__code img { border-radius: 4px; }
.qr__or { position: relative; font-size: 10px; color: rgba(255, 255, 255, .8); padding-block: 62px; }
.qr__or::before, .qr__or::after { content: ''; position: absolute; inset-inline-start: 50%; width: 1px; height: 52px; background: rgba(255, 255, 255, .3); }
.qr__or::before { top: -20px; } .qr__or::after { bottom: -20px; }
.qr__label { font-size: 20px; color: rgba(255, 255, 255, .8); }

/* phone */
.hero__phone { position: relative; display: grid; place-items: center; min-height: 520px; }
.phone { width: 310px; transform: rotate(-15deg); animation: phone-in 1.2s var(--ease) .2s both; }
.phone__frame {
  position: relative; padding: 9px; border-radius: 48px;
  background: linear-gradient(145deg, #4a1c14 0%, #1d0805 55%, #3b140d 100%);
  box-shadow: inset -3px 0 20px rgba(255, 255, 255, .16), 0 0 0 2px #7a2c20, 0 40px 60px -10px rgba(60, 8, 0, .55);
  animation: float 6s ease-in-out 1.4s infinite;
}
.phone__frame img { width: 100%; height: auto; border-radius: 40px; background: #fff; }
.phone__notch { position: absolute; z-index: 2; top: 17px; left: 50%; translate: -50% 0; width: 92px; height: 24px; border-radius: 14px; background: #0c0302; }
.phone__shine { position: absolute; inset: 9px; border-radius: 40px; pointer-events: none; background: linear-gradient(115deg, rgba(255, 255, 255, .22) 0%, transparent 35%); }
.phone__shadow { position: absolute; bottom: 4%; width: 240px; height: 28px; border-radius: 50%; background: rgba(60, 8, 0, .45); filter: blur(18px); animation: shadow 6s ease-in-out 1.4s infinite; }
@keyframes phone-in { from { opacity: 0; transform: translateX(-90px) rotate(-2deg) scale(.9); } to { opacity: 1; transform: rotate(-15deg); } }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
@keyframes shadow { 0%, 100% { transform: scale(1); opacity: .9; } 50% { transform: scale(.82); opacity: .55; } }

/* background orbs */
.orb { position: absolute; border-radius: 50%; pointer-events: none; animation: orb 16s ease-in-out infinite alternate; }
.orb--1 { width: 560px; height: 560px; inset-inline-start: -160px; top: -120px; background: radial-gradient(circle, rgba(255, 255, 255, .13), transparent 68%); }
.orb--2 { width: 480px; height: 480px; inset-inline-end: -140px; bottom: -160px; background: radial-gradient(circle, rgba(120, 15, 5, .35), transparent 68%); animation-delay: -5s; }
.orb--3 { width: 220px; height: 220px; inset-inline-end: 38%; top: 8%; background: radial-gradient(circle, rgba(255, 190, 170, .16), transparent 70%); animation-delay: -9s; }
@keyframes orb { to { transform: translate(40px, 30px) scale(1.12); } }

@media (max-width: 1100px) { h1 { font-size: 48px; } .phone { width: 270px; } }
@media (max-width: 900px) {
  .hero { padding: 36px 0 56px; }
  .hero__grid { grid-template-columns: 1fr; gap: 24px; }
  .hero__text { align-items: center; text-align: center; margin: 0; max-width: 560px; margin-inline: auto; }
  h1 { font-size: 42px; white-space: normal; }
  .hero__text > p { font-size: 16px; }
  .qr { display: none; } /* على الموبايل المستخدم أصلاً على جهازه: أزرار المتاجر تكفي */
  .hero__phone { min-height: 440px; }
  .phone { width: 230px; }
}
@media (max-width: 480px) { .qr { gap: 16px; } .qr__code { width: 140px; height: 140px; padding: 8px; } .qr__code img { width: 100%; height: 100%; } .qr__label { font-size: 16px; } h1 { font-size: 34px; } .hero__phone { min-height: 400px; } .phone { width: 205px; } .phone__frame { border-radius: 38px; padding: 7px; } .phone__frame img { border-radius: 32px; } .phone__notch { width: 70px; height: 18px; top: 13px; } }
</style>
