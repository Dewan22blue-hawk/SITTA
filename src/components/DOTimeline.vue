<template>
  <div>
    <h3 class="text-lg font-semibold mb-4">Riwayat Perjalanan</h3>
    <ul class="space-y-6 border-l-2 border-stroke pl-6">
      <li v-for="(item, index) in perjalanan" :key="index" class="relative">
        <div
          class="absolute -left-[31px] top-1 w-4 h-4 rounded-full"
          :class="index === 0 ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'"
        ></div>
        <p class="font-semibold text-text-base">{{ item.keterangan }}</p>
        <p class="text-sm text-text-muted">{{ formatWaktu(item.waktu) }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  perjalanan: {
    type: Array,
    required: true,
  },
});

function formatWaktu(waktu) {
  const d = new Date(waktu);
  return d.toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
</script>