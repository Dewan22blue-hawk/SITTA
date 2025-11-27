<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl md:text-3xl font-semibold tracking-tight">Buat Delivery Order Baru</h1>
      <p class="text-sm text-slate-500 mt-1">Isi formulir di bawah untuk membuat pesanan bahan ajar baru.</p>
    </div>

    <!-- Form Card -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/80 dark:bg-slate-900/60 backdrop-blur shadow-sm overflow-hidden p-6 md:p-8">
      <DOForm @saved="onSaved" />
    </div>
  </div>
</template>

<script setup>
import DOForm from '../components/DOForm.vue';
import { useToasts } from '../composables/useToasts';

const { addToast } = useToasts();

function onSaved(newDO) {
  addToast({ 
    message: `Delivery Order ${newDO.doNumber} berhasil dibuat!`, 
    type: 'success' 
  });
  // The form resets itself, no need to do anything else here.
}
</script>
