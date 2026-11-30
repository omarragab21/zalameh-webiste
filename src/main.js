import { createApp } from 'vue'
import '@fontsource/almarai/300.css'
import '@fontsource/almarai/400.css'
import '@fontsource/almarai/700.css'
import '@fontsource/almarai/800.css'
import './style.css'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
