<template>
  <div
    aria-live="polite"
    aria-atomic="true"
    class="fixed top-0 right-0 z-50 p-4 w-full max-w-sm"
  >
    <transition-group
      tag="div"
      name="toast-fade"
      class="space-y-3"
    >
      <Toast
        v-for="toast in toasts"
        :key="toast.id"
        :message="toast.message"
        :type="toast.type"
        @close="removeToast(toast.id)"
      />
    </transition-group>
  </div>
</template>

<script setup>
import { useToasts } from '../composables/useToasts';
import Toast from './Toast.vue';

const { toasts, removeToast } = useToasts();
</script>

<style scoped>
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}
.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>