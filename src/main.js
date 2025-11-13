import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { migrateStorage } from './utils/storage'
import './index.css'

// Import DOList component for global registration
import DOList from './components/DOList.vue';

// Run migrations before the app starts
migrateStorage();

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Globally register DOList component to resolve "Failed to resolve component" warning
app.component('do-list', DOList);

app.mount('#app')
