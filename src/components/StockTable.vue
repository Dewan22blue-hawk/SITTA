<template>
  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-border">
      <thead class="bg-base-200">
        <tr>
          <th scope="col" class="p-4 text-left">
            <input type="checkbox" class="rounded" @change="toggleSelectAll" :checked="allSelected" />
          </th>
          <th v-for="header in headers" :key="header.key" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-text-base">
            <button @click="$emit('sort', header.key)" class="flex items-center gap-2">
              {{ header.label }}
              <i class="ri-sort-asc desc-line text-text-muted text-base"></i>
            </button>
          </th>
          <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
            <span class="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border bg-card">
        <tr v-if="!rows.length">
          <td :colspan="headers.length + 2" class="p-8 text-center text-text-muted">
            <p>Tidak ada data yang cocok dengan filter Anda.</p>
            <p class="text-sm mt-1">Coba sesuaikan filter atau tambahkan item baru.</p>
          </td>
        </tr>
        <tr v-for="item in rows" :key="item.kode" class="odd:bg-base-200/50 hover:bg-primary/10">
          <td class="p-4">
            <input type="checkbox" class="rounded" :value="item.kode" v-model="selectedItems" />
          </td>
          <td class="whitespace-nowrap px-3 py-4 text-sm font-medium text-text-base">{{ item.kode }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-text-muted">{{ item.judul }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-text-muted">{{ item.kategori }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-text-muted">Rp {{ item.harga.toLocaleString() }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-text-muted">{{ item.qty }}</td>
          <td class="whitespace-nowrap px-3 py-4 text-sm">
            <span :class="statusClass(item)" class="px-2 py-1 rounded-full text-xs font-medium">
              {{ statusLabel(item) }}
            </span>
          </td>
          <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
            <button @click="$emit('edit', item)" class="p-2 text-primary hover:text-accent">
              <i class="ri-pencil-line text-base"></i>
              <span class="sr-only">Edit {{ item.judul }}</span>
            </button>
            <router-link :to="{ name: 'stok-detail', params: { kode: item.kode } }" class="p-2 text-text-muted hover:text-text-base">
              <i class="ri-eye-line text-base"></i>
              <span class="sr-only">Lihat {{ item.judul }}</span>
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  rows: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['edit', 'sort', 'update:selection']);

const headers = [
  { key: 'kode', label: 'Kode' },
  { key: 'judul', label: 'Judul' },
  { key: 'kategori', label: 'Kategori' },
  { key: 'harga', label: 'Harga' },
  { key: 'qty', label: 'Qty' },
  { key: 'status', label: 'Status' },
];

const selectedItems = ref([]);

const allSelected = computed(() => {
  return props.rows.length > 0 && selectedItems.value.length === props.rows.length;
});

function toggleSelectAll(event) {
  if (event.target.checked) {
    selectedItems.value = props.rows.map(row => row.kode);
  } else {
    selectedItems.value = [];
  }
}

watch(selectedItems, (newSelection) => {
  emit('update:selection', newSelection);
});

// Clear selection when rows change
watch(() => props.rows, () => {
  selectedItems.value = [];
});

function statusLabel(item) {
  if (item.qty === 0) return 'Kosong';
  if (item.qty < item.safety) return 'Menipis';
  return 'Aman';
}

function statusClass(item) {
  if (item.qty === 0) return 'bg-danger/10 text-danger';
  if (item.qty < item.safety) return 'bg-warning/10 text-warning';
  return 'bg-success/10 text-success';
}
</script>
