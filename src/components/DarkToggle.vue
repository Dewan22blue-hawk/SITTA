<template>
  <button
    @click="toggleTheme"
    class="p-2 rounded-full text-text-muted hover:text-text-base hover:bg-base-200 transition-colors duration-200"
    aria-label="Toggle theme"
  >
    <i :class="['ri-sun-line', 'w-6', 'h-6', { 'hidden': isDark }]"></i>
    <i :class="['ri-moon-line', 'w-6', 'h-6', { 'hidden': !isDark }]"></i>
    <span class="sr-only">Toggle between dark and light mode</span>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isDark = ref(false);

const THEME_KEY = 'sitta-theme';

const applyTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark');
  }
  else {
    document.documentElement.classList.remove('dark');
  }
};

const toggleTheme = () => {
  isDark.value = !isDark.value;
  localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light');
  applyTheme();
};

onMounted(() => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  // Default to light mode if no theme is saved
  isDark.value = savedTheme === 'dark';
  applyTheme();
});
</script>