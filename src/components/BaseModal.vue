<template>
  <teleport to="body">
    <transition name="modal-fade">
      <div
        v-if="show"
        class="fixed inset-0 z-30 flex items-center justify-center bg-black/60"
        @mousedown.self="$emit('close')"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
      >
        <div
          ref="modalContent"
          class="bg-card rounded-lg shadow-xl w-full max-w-2xl m-4"
          :style="{
            'max-height': '90vh',
            display: 'flex',
            'flex-direction': 'column',
          }"
        >
          <!-- Header -->
          <div
            class="flex-shrink-0 px-6 py-4 border-b border-border bg-slate-100 flex items-center justify-between"
          >
            <h2 :id="titleId" class="text-xl font-bold">
              <slot name="header">Modal form</slot>
            </h2>
            <button
              @click="$emit('close')"
              class="p-1 rounded-full hover:bg-base-200"
            >
              <i class="ri-close-line text-text-muted text-xl"></i>
              <span class="sr-only">Close modal</span>
            </button>
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto p-6 bg-slate-100">
            <slot>Modal content</slot>
          </div>

          <!-- Footer -->
          <div
            v-if="$slots.footer"
            class="flex-shrink-0 px-6 py-4 border-t border-border flex justify-end gap-2"
          >
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from "vue";

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["close"]);

const modalContent = ref(null);
const titleId = `modal-title-${Math.random().toString(36).substring(2, 9)}`;

const handleKeydown = (e) => {
  if (e.key === "Escape" && props.show) {
    emit("close");
  }
};

// Focus trapping
const focusableElementsString =
  'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex="0"]';

const handleFocus = (e) => {
  if (
    props.show &&
    modalContent.value &&
    !modalContent.value.contains(e.target)
  ) {
    const focusable = modalContent.value.querySelectorAll(
      focusableElementsString
    );
    focusable[0]?.focus();
  }
};

onMounted(() => {
  document.addEventListener("keydown", handleKeydown);
  document.addEventListener("focusin", handleFocus);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleKeydown);
  document.removeEventListener("focusin", handleFocus);
});

watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      document.body.style.overflow = "hidden";
      // Focus the first element in the modal on open
      setTimeout(() => {
        const focusable = modalContent.value?.querySelectorAll(
          focusableElementsString
        );
        focusable[0]?.focus();
      }, 100); // Delay to allow for transition
    } else {
      document.body.style.overflow = "";
    }
  }
);
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
