// روابط وإعدادات قابلة للتعديل
export const LINKS = {
  appStore: 'https://apps.apple.com/us/app/zalameh/id6772728591',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.zalameh.app&pli=1',
  whatsapp: '962785160066', // 00962785160066 — بصيغة دولية بدون +
  facebook: 'https://www.facebook.com/zalamehapp',
  instagram: 'https://www.instagram.com/zalameh_app/',
  youtube: 'https://www.youtube.com/@ZalamehApp',
  linkedin: 'https://www.linkedin.com/company/zalameh-app',
}

// البريد الذي تصله طلبات الانضمام. للتجربة: بريدك، وللإنتاج: info@zalameh.app
export const JOIN_EMAIL = 'ragabomar4752@gmail.com'

export const whatsappLink = (text = '') =>
  `https://wa.me/${LINKS.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
