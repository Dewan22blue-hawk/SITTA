<template>
  <div :class="['p-4 rounded-md shadow-lg flex items-start gap-3', toastClasses]">
    <div class="flex-shrink-0">
      <i :class="[iconClass, 'text-xl']"></i>
    </div>
    <div class="flex-1">
      <p class="font-semibold">{{ message }}</p>
    </div>
    <button @click="$emit('close')" class="p-1 -m-1 rounded-full hover:bg-black/10 transition-colors">
      <i class="ri-close-line text-xl"></i>
      <span class="sr-only">Close notification</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  message: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'info',
    validator: (val) => ['info', 'success', 'warning', 'danger'].includes(val),
  },
});

defineEmits(['close']);

const toastClasses = computed(() => {
  switch (props.type) {
    case 'success':
      return 'bg-green-500 text-white';
    case 'warning':
      return 'bg-yellow-500 text-white';
    case 'danger':
      return 'bg-red-500 text-white';
    default:
      return 'bg-gray-800 text-white';
  }
});

const iconClass = computed(() => {
  switch (props.type) {
    case 'success':
      return 'ri-check-circle-line';
    case 'warning':
      return 'ri-alert-line';
    case 'danger':
      return 'ri-error-warning-line';
    default:
      return 'ri-information-line';
  }
});
</script>