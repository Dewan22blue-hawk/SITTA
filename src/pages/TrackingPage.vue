<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl md:text-3xl font-semibold tracking-tight">Tracking Delivery Order</h1>
        <p class="text-sm text-slate-500 mt-1">Lacak dan kelola status pengiriman bahan ajar.</p>
      </div>

      <div class="flex items-center gap-3">
        <!-- <button
          @click="exportDOs"
          class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/85 border border-slate-200 shadow-sm text-sm text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-300"
          aria-label="Export delivery orders CSV"
          title="Export CSV"
        >
          <i class="ri-download-line w-4 h-4" aria-hidden="true"></i>
          <span>Export CSV</span>
        </button> -->

        <button
          @click="showAddDO = true"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-semibold shadow-md bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500 hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-sky-300"
          aria-label="Tambah Delivery Order"
          title="Tambah DO"
        >
          <i class="ri-add-line text-lg" aria-hidden="true"></i>
          <span>Tambah DO</span>
        </button>
      </div>
    </div>

    <!-- Filters (compact card) -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/75 dark:bg-slate-900/50 backdrop-blur p-4 shadow-sm">
      <div class="flex flex-col md:flex-row gap-3 items-center">
        <!-- Search -->
        <div class="relative flex-1">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
            <i class="ri-search-line"></i>
          </span>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Cari No. DO, Nama, NIM..."
            class="h-11 w-full pl-11 pr-3 rounded-lg border border-slate-200/60 bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            aria-label="Cari DO, nama, nim"
          />
        </div>

        <!-- Date -->
        <input v-model="filters.date" type="date" class="h-11 w-full md:w-48 rounded-lg border border-slate-200/60 bg-white/80 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter tanggal kirim" />

        <!-- Status -->
        <select v-model="filters.status" class="h-11 w-full md:w-48 rounded-lg border border-slate-200/60 bg-white/80 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter status DO">
          <option value="">Semua Status</option>
          <option value="Pesanan Dibuat">Pesanan Dibuat</option>
          <option value="Dalam Perjalanan">Dalam Perjalanan</option>
          <option value="Tiba di Tujuan">Tiba di Tujuan</option>
          <option value="Selesai">Selesai</option>
        </select>

        <!-- Reset -->
        <button @click="resetFilters" class="h-11 inline-flex items-center gap-2 px-3 rounded-lg border border-slate-200/60 bg-white/80 text-sm text-slate-700 hover:bg-slate-50" aria-label="Reset filter" title="Reset filter">
          <i class="ri-refresh-line"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>

    <!-- DO List Card -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/80 dark:bg-slate-900/60 backdrop-blur shadow-sm overflow-hidden">
      <do-list :list="filteredDOs" />
    </div>

    <!-- Add DO Modal (kept inside a nice card modal) -->
    <BaseModal :show="showAddDO" title="Buat Delivery Order Baru" @close="showAddDO = false">
      <div class="p-4">
        <DOForm @saved="onSaved" />
      </div>
    </BaseModal>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useDOStore } from '../stores/do';
import { useToasts } from '../composables/useToasts';
import { toCSV } from '../utils/csv';

// Components
import DOForm from '../components/DOForm.vue';
import DOList from '../components/DOList.vue';
import BaseModal from '../components/BaseModal.vue';

const doStore = useDOStore();
const { addToast } = useToasts();

const filters = reactive({ search: '', date: '', status: '' });
const showAddDO = ref(false);

const filteredDOs = computed(() => {
  const all = Object.entries(doStore.allDOs).map(([nomor, data]) => ({ nomor, ...data }));

  const q = filters.search?.trim().toLowerCase();
  const filtered = all.filter((d) => {
    const searchMatch = q ? d.nomor?.toLowerCase().includes(q) || d.nama?.toLowerCase().includes(q) || d.nim?.toLowerCase().includes(q) : true;

    const dateMatch = filters.date ? d.tanggalKirim === filters.date : true;
    const statusMatch = filters.status ? d.status === filters.status : true;

    return searchMatch && dateMatch && statusMatch;
  });

  return filtered.reduce((obj, item) => {
    obj[item.nomor] = item;
    return obj;
  }, {});
});

function onSaved(newDO) {
  doStore.addDO(newDO.nomor, newDO);
  showAddDO.value = false;
  addToast({ message: 'Delivery Order berhasil dibuat!', type: 'success' });
}

function resetFilters() {
  filters.search = '';
  filters.date = '';
  filters.status = '';
  addToast({ message: 'Filter telah direset.', type: 'info' });
}

function exportDOs() {
  const rows = Object.values(filteredDOs.value);
  const columns = [
    { key: 'nomor', label: 'Nomor DO' },
    { key: 'nim', label: 'NIM' },
    { key: 'nama', label: 'Nama' },
    { key: 'ekspedisi', label: 'Ekspedisi' },
    { key: 'paket', label: 'Paket' },
    { key: 'tanggalKirim', label: 'Tanggal Kirim' },
    { key: 'total', label: 'Total' },
    { key: 'status', label: 'Status' },
  ];
  toCSV(rows, columns, 'delivery_orders.csv');
  addToast({ message: 'Data DO diekspor.', type: 'info' });
}
</script>

<style scoped>
/* subtle improvements */
input[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(0.35) sepia(0.15) saturate(2) hue-rotate(170deg);
}
button[aria-label] {
  touch-action: manipulation;
}
</style>
