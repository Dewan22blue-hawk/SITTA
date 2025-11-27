<template>
  <aside class="hidden md:flex w-64 flex-col bg-card border-r border-stroke">
    <div class="flex h-16 items-center justify-center border-b border-stroke">
      <div class="text-2xl font-bold text-primary flex items-center gap-2">
        <i class="ri-box-3-line text-3xl"></i>
        <span>SITTA</span>
      </div>
    </div>
    <nav class="flex-1 space-y-2 p-4">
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
            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
            isActive
              ? 'bg-primary/10 text-primary'
              : 'text-text-muted hover:bg-base-200 hover:text-text-base',
          ]"
        >
          <i :class="[item.iconClass, 'text-lg']"></i>
          <span>{{ item.name }}</span>
        </a>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { shallowRef } from 'vue';

const navigation = shallowRef([
  { name: 'Manajemen Stok', href: '/stok', iconClass: 'ri-box-3-line' },
  { name: 'Pemesanan (DO)', href: '/order', iconClass: 'ri-file-add-line' },
  { name: 'Lacak DO', href: '/tracking', iconClass: 'ri-truck-line' },
]);
</script>