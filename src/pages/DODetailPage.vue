<template>
  <div>
    <div v-if="order" class="space-y-6">
      <!-- Header -->
      <div>
        <router-link to="/tracking" class="text-sm text-primary hover:underline flex items-center gap-2 mb-2">
          <i class="ri-arrow-left-line"></i>
          Kembali ke Daftar DO
        </router-link>
        <h1 class="text-3xl font-bold">Detail DO: {{ order.nomor }}</h1>
      </div>

      <!-- Main Details Card -->
      <div class="bg-card p-6 rounded-lg shadow-sm">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 class="text-sm font-medium text-text-muted">Nama Mahasiswa</h3>
            <p class="text-lg font-semibold">{{ order.nama }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-text-muted">NIM</h3>
            <p class="text-lg font-semibold">{{ order.nim }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-text-muted">Tanggal Kirim</h3>
            <p class="text-lg font-semibold">{{ order.tanggalKirim }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-text-muted">Ekspedisi</h3>
            <p class="text-lg font-semibold">{{ order.ekspedisi }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-text-muted">Paket</h3>
            <p class="text-lg font-semibold">{{ getPackageName(order.paket) }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-text-muted">Total Harga</h3>
            <p class="text-lg font-semibold text-primary">Rp {{ order.total.toLocaleString() }}</p>
          </div>
        </div>
      </div>

      <!-- Timeline Card -->
      <div class="bg-card p-6 rounded-lg shadow-sm">
        <DOTimeline :perjalanan="order.perjalanan" />
        <!-- TODO: Add form to update status -->
      </div>

    </div>
    <div v-else class="text-center text-text-muted">
      <p>Memuat data pesanan...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useDOStore } from '../stores/do';
import { paketList } from '../data/dataBahanAjar';
import DOTimeline from '../components/DOTimeline.vue';

const route = useRoute();
const doStore = useDOStore();
const order = ref(null);

onMounted(() => {
  const doNumber = route.params.do_number;
  order.value = doStore.allDOs[doNumber] ? { nomor: doNumber, ...doStore.allDOs[doNumber] } : null;
});

function getPackageName(paketKode) {
  const p = paketList.find(x => x.kode === paketKode);
  return p ? p.nama : 'Tidak Ditemukan';
}
</script>