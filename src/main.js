import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './pages/Home.vue'
import Vision from './pages/Vision.vue'
import Products from './pages/Products.vue'
import Contact from './pages/Contact.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/vision', component: Vision },
    { path: '/products', component: Products },
    { path: '/contact', component: Contact }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

createApp(App).use(router).mount('#app')