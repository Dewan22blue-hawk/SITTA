import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from './pages/DashboardPage.vue'
import StokPage from './pages/StokPage.vue'
import StokDetailPage from './pages/StokDetailPage.vue'
import TrackingPage from './pages/TrackingPage.vue'
import DODetailPage from './pages/DODetailPage.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: DashboardPage },
  { path: '/stok', name: 'Stok', component: StokPage },
  { path: '/stok/:kode', name: 'stok-detail', component: StokDetailPage },
  { path: '/tracking', name: 'Tracking', component: TrackingPage },
  { path: '/tracking/:do_number', name: 'do-detail', component: DODetailPage },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
