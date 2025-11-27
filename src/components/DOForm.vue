<template>
  <form @submit.prevent="submitOrder" class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Nomor DO (Preview / disabled) -->
      <div class="form-group">
        <label class="form-label">Nomor DO (Otomatis)</label>
        <input :value="doStore.newDoNumber" type="text" class="input bg-slate-100 dark:bg-slate-800" disabled />
      </div>

      <!-- Tanggal Kirim -->
      <div class="form-group">
        <label for="tanggalKirim" class="form-label">Tanggal Kirim</label>
        <input v-model="order.tanggalKirim" id="tanggalKirim" type="date" class="input" required />
      </div>

      <!-- NIM -->
      <div class="form-group">
        <label for="nim" class="form-label">NIM</label>
        <input v-model="order.nim" id="nim" type="text" class="input" placeholder="e.g., 041234567" required pattern="\d{8,}" title="NIM harus berupa angka, minimal 8 digit" />
      </div>

      <!-- Nama -->
      <div class="form-group">
        <label for="nama" class="form-label">Nama Mahasiswa</label>
        <input v-model="order.nama" id="nama" type="text" class="input" placeholder="e.g., John Doe" required />
      </div>

      <!-- Ekspedisi -->
      <div class="form-group">
        <label for="ekspedisi" class="form-label">Ekspedisi</label>
        <select v-model="order.ekspedisi" id="ekspedisi" class="input" required>
          <option value="JNE Regular">JNE Regular</option>
          <option value="JNE Express">JNE Express</option>
          <option value="SiCepat">SiCepat</option>
          <option value="J&T">J&T</option>
        </select>
      </div>

      <!-- Paket -->
      <div class="form-group">
        <label for="paket" class="form-label">Paket Bahan Ajar</label>
        <select v-model="selectedPaketKode" id="paket" class="input" required>
          <option value="" disabled>Pilih paket</option>
          <option v-for="p in doStore.getPaketDetails" :key="p.kode" :value="p.kode">
            {{ p.nama }} - {{ formatCurrency(p.harga) }}
          </option>
        </select>
      </div>
    </div>

    <!-- Details & Total -->
    <div class="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
      <div v-if="!selectedPaket" class="text-center text-slate-500 py-6">
        <p>Pilih paket untuk melihat detail harga dan isinya.</p>
      </div>
      <div v-else class="flex flex-col md:flex-row items-start justify-between gap-6">
        <div class="flex-1">
          <h4 class="font-semibold text-slate-800 dark:text-slate-200">Isi Paket:</h4>
          <ul class="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 mt-2 space-y-1">
            <li v-for="item in selectedPaket.itemDetails" :key="item.kode">
              {{ item.judul }} ({{ item.kode }})
            </li>
          </ul>
        </div>
        <div class="text-right flex-shrink-0 w-full md:w-auto">
          <div class="text-sm text-slate-500">Total Harga</div>
          <div class="mt-1 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-rose-500">
            {{ formatCurrency(selectedPaket.harga) }}
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="mt-8 flex flex-col sm:flex-row justify-end gap-3">
      <button type="button" @click="resetForm" class="btn btn-ghost">Reset</button>
      <button type="submit" class="btn btn-primary">Simpan DO</button>
    </div>
  </form>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useDOStore } from '../stores/do';
import { useStockStore } from '../stores/stock';

const emit = defineEmits(['saved']);
const doStore = useDOStore();
const stockStore = useStockStore();

// Ensure data is loaded
if (doStore.paketList.length === 0) {
  doStore.loadFromStorage(); // This will load from localStorage or initial data
}
if (stockStore.stok.length === 0) {
  stockStore.loadFromStorage();
}

const createEmptyOrder = () => ({
  nim: '',
  nama: '',
  ekspedisi: 'JNE Regular',
  tanggalKirim: new Date().toISOString().slice(0, 10),
});

const order = ref(createEmptyOrder());
const selectedPaketKode = ref('');

const selectedPaket = computed(() => {
  if (!selectedPaketKode.value) return null;
  return doStore.getPaketDetails.find(p => p.kode === selectedPaketKode.value);
});

function resetForm() {
  order.value = createEmptyOrder();
  selectedPaketKode.value = '';
}

function submitOrder() {
  if (!selectedPaket.value) {
    alert('Silakan pilih paket terlebih dahulu.');
    return;
  }

  const finalOrder = {
    ...order.value,
    doNumber: doStore.newDoNumber,
    paket: selectedPaket.value.kode, // Pass the package CODE
    total: selectedPaket.value.harga,
  };

  doStore.addDO(finalOrder);
  emit('saved', finalOrder);
  resetForm();
}

// --- Formatting Helper ---
function formatCurrency(amount) {
  if (typeof amount !== 'number') return 'Rp 0';
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(amount);
}
</script>

<style scoped>
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.input {
  @apply w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500;
}
.btn {
  @apply px-4 py-2.5 rounded-lg font-semibold transition-colors shadow-sm justify-center;
}
.btn-primary {
  @apply bg-sky-600 text-white hover:bg-sky-700;
}
.btn-ghost {
  @apply bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600;
}
</style>
