import { createRouter, createWebHistory } from 'vue-router'
import { LINKS } from './config'

const titles = {
  home: 'زلمة — اكتشف كل ما حولك',
  about: 'عن زلمة',
  packages: 'الباقات والأسعار',
  join: 'انضم لفريق زلمة',
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/about', name: 'about', component: () => import('./views/AboutView.vue') },
    { path: '/packages', name: 'packages', component: () => import('./views/PackagesView.vue') },
    { path: '/join', name: 'join', component: () => import('./views/JoinView.vue') },
    {
      // رابط الـ QR الذكي: يحوّل الزائر حسب نظام جهازه
      path: '/get',
      name: 'get',
      component: { render: () => null },
      beforeEnter: () => {
        const ua = navigator.userAgent
        const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        const store = isIOS ? LINKS.appStore : /Android/i.test(ua) ? LINKS.googlePlay : null
        if (store) {
          // نخلّي مدخل التاريخ الحالي = الرئيسية قبل ما نطلع للمتجر، فلما المستخدم يسكّر المتجر
          // يرجع على الصفحة الرئيسية بدل صفحة /get الفاضية (اللي كانت تظهر الفوتر بس)
          window.history.replaceState(window.history.state, '', '/')
          window.location.href = store
        }
        return '/'
      },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, saved) => saved || { top: 0 },
})

router.afterEach((to) => {
  document.title = titles[to.name] || 'زلمة'
})

export default router
