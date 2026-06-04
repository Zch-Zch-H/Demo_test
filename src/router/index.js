import { createRouter, createWebHashHistory } from 'vue-router'
import BarcodeView from '../views/BarcodeView.vue'

const routes = [
  {
    path: '/',
    name: 'Barcode',
    component: BarcodeView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

export default router
