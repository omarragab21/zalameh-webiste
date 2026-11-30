<script setup>
import { reactive, ref, computed } from 'vue'
import CtaSection from '../components/CtaSection.vue'
import { regions } from '../data/jordan'
import { submitApplication } from '../api'

const cities = Object.keys(regions)
const form = reactive({ name: '', phone: '', city: '', region: '', age: '', sales: '', commission: '', car: '' })
const touched = reactive({})
const submitting = ref(false)
const done = ref(false)
const failed = ref(false)
const regionOptions = computed(() => regions[form.city] || [])

const rules = {
  name: (v) => (v.trim().split(/\s+/).filter(Boolean).length >= 2 ? '' : 'أدخل اسمك الكامل (الاسم الأول والأخير)'),
  phone: (v) => (/^07[789]\d{7}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'أدخل رقم جوال أردني صحيح (07X XXX XXXX)'),
  city: (v) => (v ? '' : 'اختر المدينة'),
  region: (v) => (v ? '' : 'اختر المنطقة'),
  age: (v) => (v === '' || (Number(v) >= 16 && Number(v) <= 70) ? '' : 'العمر يجب أن يكون بين 16 و 70'),
  sales: (v) => (v ? '' : 'اختر إجابة'),
  commission: (v) => (v ? '' : 'اختر إجابة'),
  car: (v) => (v ? '' : 'اختر إجابة'),
}
const errors = computed(() => Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](String(form[k]))])))
const show = (k) => (touched[k] || touched._submit) && errors.value[k]

function onCity() { form.region = '' }
async function submit() {
  touched._submit = true
  if (Object.values(errors.value).some(Boolean)) {
    document.querySelector('.field.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  submitting.value = true
  failed.value = false
  try { await submitApplication({ ...form }); done.value = true }
  catch { failed.value = true }
  finally { submitting.value = false }
}
</script>

<template>
  <section class="join">
    <div class="container">
      <h1 class="section-title" v-reveal>انضم لفريق زلمة</h1>
      <p class="join__sub" v-reveal="80">املأ الحقول التالية لتقديم طلبك. الحقول المحددة بنجمة (*) مطلوبة.</p>

      <div class="card" v-reveal="160">
        <Transition name="swap" mode="out-in">
          <div v-if="done" key="ok" class="ok">
            <svg viewBox="0 0 52 52" width="84" height="84"><circle cx="26" cy="26" r="24" fill="none" stroke="#D83F2A" stroke-width="3" class="ok__c" /><path d="M15 27l8 8 14-16" fill="none" stroke="#D83F2A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="ok__p" /></svg>
            <h2>وصلنا طلبك!</h2>
            <p>شكراً لك {{ form.name.split(' ')[0] }}، سنتواصل معك خلال 3-5 أيام عمل.</p>
            <RouterLink to="/" class="btn">العودة للرئيسية</RouterLink>
          </div>

          <form v-else key="form" novalidate @submit.prevent="submit">
            <div class="field" :class="{ 'has-error': show('name') }">
              <label for="name">الاسم الكامل <em>*</em></label>
              <input id="name" v-model="form.name" type="text" autocomplete="name" placeholder="أدخل اسمك الكامل" @blur="touched.name = true" />
              <small>{{ show('name') }}</small>
            </div>

            <div class="field" :class="{ 'has-error': show('phone') }">
              <label for="phone">رقم الجوال <em>*</em></label>
              <input id="phone" v-model="form.phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="07X XXX XXXX" dir="rtl" @blur="touched.phone = true" />
              <small>{{ show('phone') }}</small>
            </div>

            <div class="row">
              <div class="field" :class="{ 'has-error': show('city') }">
                <label for="city">المدينة <em>*</em></label>
                <select id="city" v-model="form.city" @change="onCity" @blur="touched.city = true">
                  <option value="" disabled>اختر مدينة</option>
                  <option v-for="c in cities" :key="c" :value="c">{{ c }}</option>
                </select>
                <small>{{ show('city') }}</small>
              </div>
              <div class="field" :class="{ 'has-error': show('region') }">
                <label for="region">المنطقة <em>*</em></label>
                <select id="region" v-model="form.region" :disabled="!form.city" @blur="touched.region = true">
                  <option value="" disabled>اختر منطقة</option>
                  <option v-for="r in regionOptions" :key="r" :value="r">{{ r }}</option>
                </select>
                <small>{{ show('region') }}</small>
              </div>
            </div>

            <div class="field" :class="{ 'has-error': show('age') }">
              <label for="age">العمر</label>
              <input id="age" v-model="form.age" type="number" inputmode="numeric" min="16" max="70" placeholder="أدخل عمرك" @blur="touched.age = true" />
              <small>{{ show('age') }}</small>
            </div>

            <fieldset v-for="q in [
              { k: 'sales', t: 'هل لديك خبرة في المبيعات؟' },
              { k: 'commission', t: 'هل توافق على العمل بنظام العمولة المباشرة؟' },
              { k: 'car', t: 'هل تمتلك سيارة؟' },
            ]" :key="q.k" class="field radio" :class="{ 'has-error': show(q.k) }">
              <legend>{{ q.t }} <em>*</em></legend>
              <div class="radio__row">
                <label><input v-model="form[q.k]" type="radio" :name="q.k" value="yes" /><i></i>نعم</label>
                <label><input v-model="form[q.k]" type="radio" :name="q.k" value="no" /><i></i>لا</label>
              </div>
              <small>{{ show(q.k) }}</small>
            </fieldset>

            <button class="submit" type="submit" :disabled="submitting">
              <span v-if="!submitting">إرسال الطلب</span>
              <span v-else class="spin" aria-label="جاري الإرسال"></span>
            </button>
            <p v-if="failed" class="err" role="alert">تعذّر إرسال الطلب، حاول مرة أخرى أو تواصل معنا عبر واتساب.</p>
            <p class="note">لن نشارك بياناتك، وسنرد عليك خلال 3-5 أيام عمل.</p>
          </form>
        </Transition>
      </div>
    </div>
  </section>
  <CtaSection />
</template>

<style scoped>
.join { background: var(--bg-2); padding: 76px 0 80px; }
.join .section-title { color: var(--ink-2); }
.join__sub { text-align: center; margin-top: 16px; font-size: 16px; color: var(--gray-text); }
.card { max-width: 620px; margin: 56px auto 0; background: #fff; border: 1px solid var(--gray-line); border-radius: 30px; padding: 36px; box-shadow: 0 20px 24px -4px rgba(16, 24, 40, .08), 0 8px 8px -4px rgba(16, 24, 40, .03); }
form { display: flex; flex-direction: column; gap: 20px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }
label, legend { font-size: 13px; font-weight: 700; color: var(--ink-2); padding: 0; }
em { color: var(--red); font-style: normal; }
input[type='text'], input[type='tel'], input[type='number'], select {
  width: 100%; height: 46px; padding: 0 14px; font-size: 14px; background: var(--bg-2); border: 1px solid var(--gray-line); border-radius: 8px; outline: 0;
  transition: border-color .25s, box-shadow .25s, background .25s;
}
input::placeholder { color: var(--gray-text); }
input:focus, select:focus { border-color: var(--red); background: #fff; box-shadow: 0 0 0 4px rgba(216, 63, 42, .12); }
select { appearance: none; cursor: pointer; padding-inline-end: 14px; padding-inline-start: 40px; color: var(--ink-2);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23161616' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: left 12px center; }
select:invalid, select:has(option[value='']:checked) { color: var(--gray-text); }
select:disabled { opacity: .55; cursor: not-allowed; }
input[type='number']::-webkit-inner-spin-button { display: none; }
.field small { display: block; max-height: 0; overflow: hidden; opacity: 0; font-size: 12px; color: var(--red); transform: translateY(-4px); transition: max-height .3s, opacity .3s, transform .3s; }
.has-error small { max-height: 24px; opacity: 1; transform: none; }
.has-error input[type='text'], .has-error input[type='tel'], .has-error input[type='number'], .has-error select { border-color: var(--red); }
.has-error { animation: shake .4s; }
@keyframes shake { 20%, 60% { translate: 5px 0; } 40%, 80% { translate: -5px 0; } }

.radio legend { margin-bottom: 8px; }
.radio__row { display: flex; gap: 28px; }
.radio__row label { display: inline-flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 400; cursor: pointer; position: relative; }
.radio__row input { position: absolute; opacity: 0; }
.radio__row i { width: 20px; height: 20px; border: 1px solid var(--gray-line); border-radius: 50%; background: #fff; display: grid; place-items: center; transition: border-color .25s, box-shadow .25s; }
.radio__row i::after { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--red); transform: scale(0); transition: transform .3s cubic-bezier(.34, 1.56, .64, 1); }
.radio__row input:checked + i { border-color: var(--red); }
.radio__row input:checked + i::after { transform: scale(1); }
.radio__row input:focus-visible + i { box-shadow: 0 0 0 4px rgba(216, 63, 42, .2); }
.radio__row label:hover i { border-color: var(--red); }

.submit { height: 46px; border: 0; border-radius: 4px; background: var(--red); color: #fff; font-size: 16px; display: grid; place-items: center; transition: background .3s, transform .3s var(--ease), box-shadow .3s; }
.submit:hover:not(:disabled) { background: var(--red-dark); transform: translateY(-2px); box-shadow: 0 12px 22px -8px rgba(216, 63, 42, .6); }
.submit:disabled { opacity: .85; cursor: progress; }
.spin { width: 20px; height: 20px; border: 2.5px solid rgba(255, 255, 255, .4); border-top-color: #fff; border-radius: 50%; animation: spin .7s linear infinite; }
@keyframes spin { to { rotate: 360deg; } }
.err { text-align: center; font-size: 13px; color: var(--red); background: var(--tint); border-radius: 8px; padding: 10px; animation: shake .4s; }
.note { text-align: center; font-size: 11px; color: var(--gray-text); margin-top: -6px; }

.ok { text-align: center; padding: 24px 0; display: flex; flex-direction: column; align-items: center; gap: 12px; }
.ok h2 { font-size: 28px; font-weight: 800; color: var(--ink); }
.ok p { color: var(--muted-2); }
.ok__c { stroke-dasharray: 152; stroke-dashoffset: 152; animation: draw .8s var(--ease) forwards; }
.ok__p { stroke-dasharray: 40; stroke-dashoffset: 40; animation: draw .5s var(--ease) .6s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
.btn { margin-top: 12px; height: 44px; padding: 0 28px; display: inline-grid; place-items: center; background: var(--red); color: #fff; border-radius: 4px; transition: background .3s; }
.btn:hover { background: var(--red-dark); }
.swap-enter-active, .swap-leave-active { transition: opacity .3s, transform .4s var(--ease); }
.swap-enter-from { opacity: 0; transform: translateY(14px) scale(.98); }
.swap-leave-to { opacity: 0; transform: translateY(-10px); }

@media (max-width: 640px) {
  .join { padding: 48px 0 56px; }
  .card { margin-top: 32px; padding: 24px 18px; border-radius: 24px; }
  .row { grid-template-columns: 1fr; }
  input[type='text'], input[type='tel'], input[type='number'], select { font-size: 16px; } /* منع تكبير iOS */
}
</style>
