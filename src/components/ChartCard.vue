<template>
  <div class="bg-card p-4 sm:p-6 rounded-xl shadow-sm">
    <h3 v-if="title" class="text-lg font-medium text-text-base mb-4">{{ title }}</h3>
    <div>
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
});
</script>