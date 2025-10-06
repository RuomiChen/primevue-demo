import { createMemoryHistory, createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Contact from '../views/Contact.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/contact', component: Contact },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})