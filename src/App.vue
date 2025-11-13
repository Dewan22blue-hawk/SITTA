<template>
  <div class="flex h-screen bg-base-100">
    <DesktopSidebar />

    <div class="flex flex-1 flex-col overflow-hidden">
      <Header />
      <main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-20 md:pb-8">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
    
    <MobileBottomNav />
    <ToastContainer />
  </div>
</template>

<script setup>
import DesktopSidebar from './components/DesktopSidebar.vue';
import MobileBottomNav from './components/MobileBottomNav.vue';
import Header from './components/Header.vue';
import ToastContainer from './components/ToastContainer.vue';
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
