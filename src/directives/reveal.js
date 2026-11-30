// v-reveal="delayMs" | v-reveal:left | v-reveal:right | v-reveal:zoom
let io
const getObserver = () =>
  (io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  ))

export default {
  mounted(el, { value, arg }) {
    el.classList.add('reveal')
    if (arg) el.classList.add(`reveal--${arg}`)
    if (value) el.style.setProperty('--reveal-delay', `${value}ms`)
    getObserver().observe(el)
  },
  unmounted(el) {
    io?.unobserve(el)
  },
}
