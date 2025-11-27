<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl md:text-3xl font-semibold tracking-tight">Manajemen Stok</h1>
        <p class="text-sm text-slate-500 mt-1">Kelola semua bahan ajar di seluruh lokasi.</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          @click="openAdd"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-semibold shadow-md transition transform hover:-translate-y-0.5 bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500 focus:outline-none focus:ring-2 focus:ring-sky-300"
          aria-label="Tambah Stok"
        >
          <i class="ri-add-line text-lg" aria-hidden="true"></i>
          <span class="hidden sm:inline">Tambah Stok</span>
        </button>
      </div>
    </div>

    <!-- Control Panel -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/70 dark:bg-slate-900/50 backdrop-blur p-4 shadow-sm mb-6 space-y-4">
      <!-- Top Row: Main Filters -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select v-model="stockStore.filters.upbjj" class="h-11 w-full rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter UPBJJ">
          <option value="">Semua UPBJJ</option>
          <option v-for="u in stockStore.upbjjList" :key="u" :value="u">{{ u }}</option>
        </select>

        <select v-model="stockStore.filters.kategori" v-if="stockStore.filters.upbjj" class="h-11 w-full rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter Kategori">
          <option value="">Semua Kategori</option>
          <option v-for="k in stockStore.availableKategori" :key="k" :value="k">{{ k }}</option>
        </select>
        
        <div class="flex items-center justify-around h-11 px-3 rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40">
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" v-model="stockStore.filters.stokMenipis" class="rounded text-amber-500 focus:ring-amber-400" />
            Stok Menipis
          </label>
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" v-model="stockStore.filters.stokKosong" class="rounded text-red-500 focus:ring-red-400" />
            Stok Kosong
          </label>
        </div>
      </div>

      <!-- Bottom Row: Sorting and Actions -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="text-sm text-slate-600">Urutkan:</span>
          <div class="flex items-center gap-1 p-1 rounded-lg border border-slate-200/60 bg-white/80">
            <button @click="stockStore.applySort('judul')" :class="['px-3 py-1 rounded-md text-sm transition-colors', { 'bg-sky-500 text-white shadow': stockStore.sort.by === 'judul' }]">Judul</button>
            <button @click="stockStore.applySort('harga')" :class="['px-3 py-1 rounded-md text-sm transition-colors', { 'bg-sky-500 text-white shadow': stockStore.sort.by === 'harga' }]">Harga</button>
            <button @click="stockStore.applySort('qty')" :class="['px-3 py-1 rounded-md text-sm transition-colors', { 'bg-sky-500 text-white shadow': stockStore.sort.by === 'qty' }]">Kuantitas</button>
          </div>
          <button
            @click="stockStore.sort.order = stockStore.sort.order === 'asc' ? 'desc' : 'asc'"
            class="inline-flex items-center justify-center h-9 w-9 rounded-md border border-slate-200/60 bg-white/80 text-slate-600 hover:bg-slate-50"
            aria-label="Ubah urutan"
            :title="stockStore.sort.order === 'asc' ? 'Ascending' : 'Descending'"
          >
            <i v-if="stockStore.sort.order === 'asc'" class="ri-sort-asc-line"></i>
            <i v-else class="ri-sort-desc-line"></i>
          </button>
        </div>

        <button @click="stockStore.resetFilters()" class="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-slate-200/60 bg-white/80 text-sm text-slate-700 hover:bg-slate-50" aria-label="Reset filter" title="Reset semua filter">
          <i class="ri-refresh-line"></i>
          <span class="hidden sm:inline">Reset Filter</span>
        </button>
      </div>
    </div>

    <!-- Loading Skeleton or Stock Table -->
    <div v-if="stockStore.isLoading" class="text-center p-8 text-slate-500">
      <i class="ri-loader-4-line text-4xl animate-spin"></i>
      <p>Memuat data stok...</p>
    </div>
    <div v-else class="rounded-2xl border border-slate-200/60 bg-white/70 dark:bg-slate-900/60 backdrop-blur shadow-sm overflow-x-auto">
      <stock-table :rows="pagedData" @edit="openEdit" @delete="confirmDelete" class="min-w-full" />
    </div>

    <!-- Pagination -->
    <div v-if="!stockStore.isLoading" class="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">
      <div class="text-sm text-slate-500">
        Menampilkan <strong class="text-slate-700">{{ pagedData.length }}</strong> dari <strong class="text-slate-700"> {{ stockStore.filteredAndSortedItems.length }}</strong> item
      </div>
      <div class="flex items-center gap-2">
        <button @click="changePage(page - 1)" :disabled="page <= 1" class="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200/60 bg-white/80 hover:bg-slate-50 disabled:opacity-40" aria-label="Halaman sebelumnya">
          <i class="ri-arrow-left-s-line text-xl"></i>
        </button>
        <div class="text-sm font-medium px-4 py-2 rounded-md bg-slate-50 border border-slate-100">Halaman {{ page }} / {{ totalPages }}</div>
        <button @click="changePage(page + 1)" :disabled="page >= totalPages" class="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200/60 bg-white/80 hover:bg-slate-50 disabled:opacity-40" aria-label="Halaman berikutnya">
          <i class="ri-arrow-right-s-line text-xl"></i>
        </button>
      </div>
    </div>

    <!-- Modals -->
    <add-stock-modal v-if="showAdd" @close="showAdd = false" @save="addNewStock" />
    <edit-stock-modal v-if="editing" :model="editing" @close="editing = null" @update="updateExistingStock" />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStockStore } from '../stores/stock';
import { useToasts } from '../composables/useToasts';

// Components
import StockTable from '../components/StockTable.vue';
import AddStockModal from '../components/AddStockModal.vue';
import EditStockModal from '../components/EditStockModal.vue';

const stockStore = useStockStore();
const { addToast } = useToasts();

const page = ref(1);
const perPage = ref(10);
const showAdd = ref(false);
const editing = ref(null);

// --- Pagination Logic ---
const totalPages = computed(() => Math.max(1, Math.ceil(stockStore.filteredAndSortedItems.length / perPage.value)));
const pagedData = computed(() => {
  const start = (page.value - 1) * perPage.value;
  return stockStore.filteredAndSortedItems.slice(start, start + perPage.value);
});

function changePage(p) {
  page.value = Math.min(Math.max(1, p), totalPages.value);
}

// Reset page to 1 when filters change
watch(
  () => stockStore.filters,
  () => { page.value = 1 },
  { deep: true }
);

// --- Modal and CRUD Logic ---
function openAdd() {
  showAdd.value = true;
}
function addNewStock(newItem) {
  stockStore.addStock(newItem);
  showAdd.value = false;
  addToast({ message: `Stok "${newItem.judul}" berhasil ditambahkan.`, type: 'success' });
}

function openEdit(item) {
  // We need to get a fresh copy from the store to avoid reactivity issues
  editing.value = { ...stockStore.getStockByKode(item.kode) };
}
function updateExistingStock(updated) {
  stockStore.updateStock(updated);
  editing.value = null;
  addToast({ message: `Stok "${updated.judul}" berhasil diperbarui.`, type: 'success' });
}

function confirmDelete(item) {
  if (confirm(`Apakah Anda yakin ingin menghapus "${item.judul}"?`)) {
    stockStore.deleteStock(item.kode);
    addToast({ message: `Stok "${item.judul}" telah dihapus.`, type: 'warning' });
  }
}
</script>
