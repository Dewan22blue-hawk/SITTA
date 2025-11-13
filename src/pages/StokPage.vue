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
          <span class="sm:hidden">Tambah</span>
        </button>
      </div>
    </div>

    <!-- Control Panel -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/70 dark:bg-slate-900/50 backdrop-blur p-4 shadow-sm mb-6">
      <!-- Top Row: Search and Main Filters -->
      <div class="flex flex-col md:flex-row gap-4">
        <div class="relative flex-1">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
            <i class="ri-search-line"></i>
          </span>
          <input
            v-model="filters.search"
            type="search"
            placeholder="Cari kode atau judul..."
            class="h-11 w-full pl-11 pr-10 rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 transition-shadow"
            aria-label="Cari stok"
          />
          <button v-show="filters.search" @click="filters.search = ''" class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 p-1" aria-label="Bersihkan pencarian" title="Bersihkan pencarian">
            <i class="ri-close-line"></i>
          </button>
        </div>

        <select v-model="filters.upbjj" class="h-11 md:w-48 rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter UPBJJ">
          <option value="">Semua UPBJJ</option>
          <option v-for="u in upbjjList" :key="u" :value="u">{{ u }}</option>
        </select>

        <select v-model="filters.kategori" class="h-11 md:w-48 rounded-lg border border-slate-200/60 bg-white/80 dark:bg-slate-950/40 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Filter Kategori">
          <option value="">Semua Kategori</option>
          <option v-for="k in kategoriList" :key="k" :value="k">{{ k }}</option>
        </select>
      </div>

      <!-- Bottom Row: Sorting and Actions -->
      <div class="mt-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <label for="sort" class="text-sm text-slate-600">Urutkan</label>
          <select v-model="sortBy" id="sort" class="h-9 rounded-md border border-slate-200/60 bg-white/80 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" aria-label="Urutkan">
            <option value="judul">Judul</option>
            <option value="harga">Harga</option>
            <option value="qty">Kuantitas</option>
          </select>

          <button
            @click="sortDir *= -1"
            class="inline-flex items-center justify-center h-9 w-9 rounded-md border border-slate-200/60 bg-white/80 text-slate-600 hover:bg-slate-50"
            aria-label="Ubah urutan"
            :title="sortDir === 1 ? 'Ascending' : 'Descending'"
          >
            <i v-if="sortDir === 1" class="ri-sort-asc-line"></i>
            <i v-else class="ri-sort-desc-line"></i>
          </button>
        </div>

        <div class="flex items-center gap-2">
          <button @click="resetFilters" class="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-slate-200/60 bg-white/80 text-sm text-slate-700 hover:bg-slate-50" aria-label="Reset filter" title="Reset semua filter">
            <i class="ri-refresh-line"></i>
            <span class="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Stock Table -->
    <div class="rounded-2xl border border-slate-200/60 bg-white/70 dark:bg-slate-900/60 backdrop-blur shadow-sm overflow-hidden">
      <stock-table :rows="pagedData" @edit="openEdit" @sort="doSort" class="min-w-full" />
    </div>

    <!-- Pagination -->
    <div class="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">
      <div class="text-sm text-slate-500">
        Menampilkan <strong class="text-slate-700">{{ pagedData.length }}</strong> dari <strong class="text-slate-700"> {{ filtered.length }}</strong> item
      </div>

      <div class="flex items-center gap-2">
        <button
          @click="changePage(page - 1)"
          :disabled="page <= 1"
          class="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200/60 bg-white/80 hover:bg-slate-50 disabled:opacity-40"
          aria-label="Halaman sebelumnya"
        >
          <i class="ri-arrow-left-s-line text-xl"></i>
        </button>

        <div class="text-sm font-medium px-4 py-2 rounded-md bg-slate-50 border border-slate-100">Halaman {{ page }} / {{ totalPages }}</div>

        <button
          @click="changePage(page + 1)"
          :disabled="page >= totalPages"
          class="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200/60 bg-white/80 hover:bg-slate-50 disabled:opacity-40"
          aria-label="Halaman berikutnya"
        >
          <i class="ri-arrow-right-s-line text-xl"></i>
        </button>
      </div>
    </div>

    <!-- Modals -->
    <add-stock-modal v-if="showAdd" :existingCodes="stockStore.codes" :upbjjList="upbjjList" :kategoriList="kategoriList" @close="showAdd = false" @save="addNewStock" />

    <edit-stock-modal v-if="editing" :model="editing" @close="editing = null" @update="updateExistingStock" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue';
import { useStockStore } from '../stores/stock';
import { useToasts } from '../composables/useToasts';
import { upbjjList, kategoriList } from '../data/dataBahanAjar.js';

// Components
import StockTable from '../components/StockTable.vue';
import AddStockModal from '../components/AddStockModal.vue';
import EditStockModal from '../components/EditStockModal.vue';

const stockStore = useStockStore();
const { addToast } = useToasts();

const filters = reactive({
  search: '',
  upbjj: '',
  kategori: '',
});
const sortBy = ref('judul');
const sortDir = ref(1);

const page = ref(1);
const perPage = ref(10);
const showAdd = ref(false);
const editing = ref(null);

const filtered = computed(() => {
  let list = stockStore.stok.slice();

  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter((i) => i.judul.toLowerCase().includes(q) || i.kode.toLowerCase().includes(q));
  }
  if (filters.upbjj) {
    list = list.filter((i) => i.upbjj === filters.upbjj);
  }
  if (filters.kategori) {
    list = list.filter((i) => i.kategori === filters.kategori);
  }

  list.sort((a, b) => {
    const A = a[sortBy.value] ?? '';
    const B = b[sortBy.value] ?? '';
    if (typeof A === 'number' && typeof B === 'number') {
      return (A - B) * sortDir.value;
    }
    return A.toString().localeCompare(B.toString()) * sortDir.value;
  });

  return list;
});

// Keep UX snappy: reset page when filters change
watch(
  () => [filters.search, filters.upbjj, filters.kategori],
  () => {
    page.value = 1;
  }
);

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / perPage.value)));
const pagedData = computed(() => {
  const start = (page.value - 1) * perPage.value;
  return filtered.value.slice(start, start + perPage.value);
});

function changePage(p) {
  page.value = Math.min(Math.max(1, p), totalPages.value);
}

function doSort(field) {
  if (sortBy.value === field) {
    sortDir.value *= -1;
  } else {
    sortBy.value = field;
    sortDir.value = 1;
  }
}

function resetFilters() {
  filters.search = '';
  filters.upbjj = '';
  filters.kategori = '';
  sortBy.value = 'judul';
  sortDir.value = 1;
  page.value = 1;
  addToast({ message: 'Filter telah direset.', type: 'info' });
}

function openAdd() {
  showAdd.value = true;
}
function addNewStock(newItem) {
  stockStore.addStock(newItem);
  showAdd.value = false;
  addToast({ message: `Stok "${newItem.judul}" berhasil ditambahkan.`, type: 'success' });
}

function openEdit(item) {
  editing.value = { ...item };
}
function updateExistingStock(updated) {
  stockStore.updateStock(updated);
  editing.value = null;
  addToast({ message: `Stok "${updated.judul}" berhasil diperbarui.`, type: 'success' });
}
</script>

<style scoped>
/* small polish if you want: slightly larger touch targets on mobile for icons */
button[aria-label] {
  touch-action: manipulation;
}
</style>
