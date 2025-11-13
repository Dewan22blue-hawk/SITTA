<template>
  <div class="relative flex items-center">
    <button @mouseenter="show = true" @mouseleave="show = false" @focus="show = true" @blur="show = false" class="cursor-help">
      <i class="ri-question-line text-text-muted text-base"></i>
    </button>
    <transition name="tooltip-fade">
      <div
        v-if="show"
        class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded-md shadow-lg z-10"
        role="tooltip"
      >
        <slot></slot>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const show = ref(false);
</script>

<style scoped>
.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition: opacity 0.2s ease;
}
.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
}
</style>