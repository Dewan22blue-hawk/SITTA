<template>
  <nav class="md:hidden fixed bottom-0 w-full bg-card border-t border-stroke z-20">
    <div class="flex justify-around">
      <router-link
        v-for="item in navigation"
        :key="item.name"
        :to="item.href"
        custom
        v-slot="{ href, navigate, isActive }"
      >
        <a
          :href="href"
          @click="navigate"
          :class="[
            'flex flex-col items-center justify-center gap-1 p-2 w-full transition-colors',
            isActive ? 'text-primary' : 'text-text-muted hover:bg-base-200',
          ]"
        >
          <i :class="[item.iconClass, 'text-2xl']"></i>
          <span class="text-xs">{{ item.name }}</span>
        </a>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { shallowRef } from 'vue';

const navigation = shallowRef([
  { name: 'Dashboard', href: '/', iconClass: 'ri-dashboard-line' },
  { name: 'Stok', href: '/stok', iconClass: 'ri-box-3-line' },
  { name: 'Tracking', href: '/tracking', iconClass: 'ri-truck-line' },
]);
</script>