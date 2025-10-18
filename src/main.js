import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap'
// Tailwind / landing styles
import './assets/style.css'

createApp(App).use(createPinia()).use(router).mount('#app')