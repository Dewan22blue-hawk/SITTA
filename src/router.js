import { createRouter, createWebHistory } from 'vue-router'
import StokPage from './pages/StokPage.vue'
import TrackingPage from './pages/TrackingPage.vue'
import OrderPage from './pages/OrderPage.vue'

const routes = [
  { path: '/', redirect: '/stok' },
  { path: '/stok', name: 'Stok', component: StokPage },
  { path: '/order', name: 'Order', component: OrderPage },
  { path: '/tracking', name: 'Tracking', component: TrackingPage },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
