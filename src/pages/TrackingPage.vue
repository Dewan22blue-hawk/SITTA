<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl md:text-3xl font-semibold tracking-tight">Tracking Delivery Order</h1>
      <p class="text-sm text-slate-500 mt-1">Lacak status pengiriman atau lihat semua daftar DO di bawah ini.</p>
    </div>

    <!-- Search Box -->
    <div class="flex gap-3">
      <div class="relative flex-1">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
          <i class="ri-search-line"></i>
        </span>
        <input
          v-model="searchQuery"
          @keyup.enter="handleSearch"
          @keyup.esc="clearSearch"
          type="search"
          placeholder="Masukkan Nomor DO atau NIM, lalu tekan Enter..."
          class="h-12 w-full pl-11 pr-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          aria-label="Cari Nomor DO atau NIM"
        />
      </div>
      <button @click="handleSearch" class="btn btn-primary h-12">Cari</button>
      <button v-if="searchResult || searched" @click="clearSearch" class="btn btn-ghost h-12">
        <i class="ri-arrow-go-back-line mr-2"></i> Kembali ke Daftar
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="doStore.isLoading" class="text-center p-8 text-slate-500">
      <i class="ri-loader-4-line text-4xl animate-spin"></i>
      <p>Memuat data...</p>
    </div>

    <!-- Result Display -->
    <div v-else class="rounded-2xl border border-slate-200/60 bg-white/80 dark:bg-slate-900/60 backdrop-blur shadow-sm overflow-hidden">
      <!-- Detail/Timeline View -->
      <div v-if="searchResult" class="p-6">
        <h3 class="text-lg font-semibold">
          Hasil untuk: <span class="font-bold text-sky-600 dark:text-sky-400">{{ searchResult.doNumber }}</span>
          <span class="text-sm font-normal text-slate-500">(NIM: {{ searchResult.nim }})</span>
        </h3>
        
        <div class="mt-6 flow-root">
          <ul role="list" class="-mb-8">
            <li v-for="(event, eventIdx) in searchResult.history" :key="event.timestamp">
              <div class="relative pb-8">
                <span v-if="eventIdx !== searchResult.history.length - 1" class="absolute left-4 top-4 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-700" aria-hidden="true"></span>
                <div class="relative flex space-x-3">
                  <div>
                    <span class="h-8 w-8 rounded-full bg-sky-500 flex items-center justify-center ring-8 ring-white dark:ring-slate-900">
                      <i class="ri-check-line text-white" aria-hidden="true"></i>
                    </span>
                  </div>
                  <div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                    <div><p class="text-sm text-slate-600 dark:text-slate-300">{{ event.status }}</p></div>
                    <div class="whitespace-nowrap text-right text-sm text-slate-500"><time :datetime="event.timestamp">{{ formatTanggal(event.timestamp) }}</time></div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div class="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <h4 class="text-md font-semibold mb-3">Tambah Status Perjalanan Baru</h4>
          <div class="flex gap-3"><input v-model="newStatusText" @keyup.enter="addStatus" type="text" placeholder="Keterangan status baru..." class="input flex-1" /><button @click="addStatus" class="btn btn-secondary">Tambah</button></div>
        </div>
      </div>
      
      <!-- Search Not Found View -->
      <div v-else-if="searched" class="text-center p-8 text-slate-500">
        <i class="ri-file-search-line text-4xl"></i>
        <p class="mt-2 font-semibold">Data Tidak Ditemukan</p>
        <p class="text-sm">Nomor DO atau NIM "{{ lastQuery }}" tidak ada dalam sistem.</p>
      </div>

      <!-- List View (Default) -->
      <div v-else>
        <div v-if="doStore.trackingList.length === 0" class="text-center p-8 text-slate-500">
          <i class="ri-inbox-2-line text-4xl"></i>
          <p class="mt-2 font-semibold">Belum Ada Delivery Order</p>
          <p class="text-sm">Buat pesanan baru di menu "Pemesanan (DO)".</p>
        </div>
        <table v-else class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
          <thead class="bg-slate-50 dark:bg-slate-800">
            <tr>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">Nomor DO</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">Nama / NIM</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">Tanggal Kirim</th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">Status Terakhir</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
            <tr v-for="item in doStore.trackingList" :key="item.doNumber" @click="searchByItem(item)" class="hover:bg-sky-50 dark:hover:bg-sky-900/50 cursor-pointer">
              <td class="px-4 py-3 font-medium text-sky-600 dark:text-sky-400">{{ item.doNumber }}</td>
              <td class="px-4 py-3 text-slate-600 dark:text-slate-400">
                <div class="font-medium text-slate-800 dark:text-slate-200">{{ item.nama }}</div>
                <div class="text-xs">{{ item.nim }}</div>
              </td>
              <td class="px-4 py-3 text-slate-600 dark:text-slate-400">{{ formatTanggalSingkat(item.tanggalKirim) }}</td>
              <td class="px-4 py-3 text-slate-600 dark:text-slate-400">{{ item.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useDOStore } from '../stores/do';
import { useToasts } from '../composables/useToasts';

const doStore = useDOStore();
const { addToast } = useToasts();

const searchQuery = ref('');
const lastQuery = ref('');
const searchResult = ref(null);
const searched = ref(false);
const newStatusText = ref('');

function handleSearch() {
  if (!searchQuery.value.trim()) return;
  searched.value = true;
  lastQuery.value = searchQuery.value;
  searchResult.value = doStore.findDO(searchQuery.value);
}

function searchByItem(item) {
  searchQuery.value = item.doNumber;
  handleSearch();
}

function clearSearch() {
  searchQuery.value = '';
  lastQuery.value = '';
  searchResult.value = null;
  searched.value = false;
}

function addStatus() {
  if (!newStatusText.value.trim() || !searchResult.value) return;
  
  const statusPayload = {
    timestamp: new Date().toISOString(),
    status: newStatusText.value,
  };

  doStore.addTrackingStatus({
    doNumber: searchResult.value.doNumber,
    status: statusPayload,
  });

  addToast({ message: 'Status perjalanan berhasil ditambahkan.', type: 'success' });
  newStatusText.value = '';
}

function formatTanggal(isoString) {
  if (!isoString) return '';
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(isoString));
}
function formatTanggalSingkat(dateString) {
  if (!dateString) return '';
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(dateString));
}
</script>

<style scoped>
.input { @apply w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500; }
.btn { @apply px-4 py-2 rounded-lg font-semibold transition-colors shadow-sm; }
.btn-primary { @apply bg-sky-600 text-white hover:bg-sky-700; }
.btn-ghost { @apply bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600; }
.btn-secondary { @apply bg-slate-600 text-white hover:bg-slate-700; }
</style>

