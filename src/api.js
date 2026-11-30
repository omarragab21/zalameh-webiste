import { JOIN_EMAIL } from './config'

const yn = (v) => (v === 'yes' ? 'نعم' : 'لا')

// يرسل طلب الانضمام كإيميل منسّق (جدول) عبر FormSubmit — لا يحتاج سيرفر.
// أول إرسال فقط: FormSubmit يرسل رسالة تفعيل لنفس البريد، اضغط الرابط فيها مرة واحدة.
export async function submitApplication(f) {
  const payload = {
    _subject: `طلب انضمام جديد لفريق زلمة — ${f.name}`,
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    'الاسم الكامل': f.name.trim(),
    'رقم الجوال': f.phone.replace(/[\s-]/g, ''),
    'المدينة': f.city,
    'المنطقة': f.region,
    'العمر': f.age || 'لم يُذكر',
    'هل لديه خبرة في المبيعات؟': yn(f.sales),
    'هل يوافق على نظام العمولة المباشرة؟': yn(f.commission),
    'هل يمتلك سيارة؟': yn(f.car),
    'وقت الطلب': new Date().toLocaleString('ar-JO', { dateStyle: 'full', timeStyle: 'short' }),
  }

  const res = await fetch(`https://formsubmit.co/ajax/${JOIN_EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'send failed')
  return data
}
