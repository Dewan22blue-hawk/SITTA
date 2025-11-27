<template>
  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
      <thead class="bg-slate-50 dark:bg-slate-800">
        <tr>
          <th v-for="header in headers" :key="header.key" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">
            <button class="flex items-center gap-2">
              {{ header.label }}
            </button>
          </th>
          <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
            <span class="sr-only">Aksi</span>
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
        <tr v-if="!rows.length">
          <td :colspan="headers.length + 1" class="p-8 text-center text-slate-500">
            <p>Tidak ada data yang cocok dengan filter Anda.</p>
            <p class="text-sm mt-1">Coba sesuaikan filter atau tambahkan item baru.</p>
          </td>
        </tr>
        <tr v-for="item in rows" :key="item.kode" class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
          <td class="whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-800 dark:text-slate-200">{{ item.kode }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400">{{ item.judul }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400">{{ item.kategori }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400">{{ item.upbjj }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400">{{ item.lokasiRak }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400 text-right">{{ formatCurrency(item.harga) }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400 text-right">{{ formatSatuan(item.qty) }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-600 dark:text-slate-400 text-right">{{ formatSatuan(item.safetyStock) }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm">
            <help-tooltip :text="item.catatanHTML" :disabled="!item.catatanHTML">
              <span :class="statusClass(item)" class="px-2 py-1 rounded-full text-xs font-medium">
                {{ statusLabel(item) }}
              </span>
            </help-tooltip>
          </td>
          <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
            <button @click="$emit('edit', item)" class="p-2 text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300" title="Edit">
              <i class="ri-pencil-line text-base"></i>
              <span class="sr-only">Edit {{ item.judul }}</span>
            </button>
            <button @click="$emit('delete', item)" class="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" title="Hapus">
              <i class="ri-delete-bin-line text-base"></i>
              <span class="sr-only">Hapus {{ item.judul }}</span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import HelpTooltip from './HelpTooltip.vue'

defineProps({
  rows: {
    type: Array,
    required: true,
  },
});

defineEmits(['edit', 'delete']);

const headers = [
  { key: 'kode', label: 'Kode' },
  { key: 'judul', label: 'Judul' },
  { key: 'kategori', label: 'Kategori' },
  { key: 'upbjj', label: 'UPBJJ' },
  { key: 'lokasiRak', label: 'Lokasi Rak' },
  { key: 'harga', label: 'Harga' },
  { key: 'qty', label: 'Jumlah Stok' },
  { key: 'safetyStock', label: 'Safety Stok' },
  { key: 'status', label: 'Status' },
];

// --- Formatting Helpers ---
function formatCurrency(value) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(value);
}

function formatSatuan(value) {
  return `${value} buah`;
}

// --- Status Logic ---
function statusLabel(item) {
  if (item.qty === 0) return 'Kosong';
  if (item.qty < item.safetyStock) return 'Menipis';
  return 'Aman';
}

function statusClass(item) {
  if (item.qty === 0) return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
  if (item.qty < item.safetyStock) return 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300';
  return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
}
</script>
