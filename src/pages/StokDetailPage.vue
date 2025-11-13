<template>
  <div class="space-y-6">
    <div v-if="isLoading" class="flex items-center justify-center py-12">
      <div class="text-sm text-slate-500">Memuat data...</div>
    </div>

    <div v-else-if="item" class="rounded-2xl border border-slate-200/60 bg-white/80 dark:bg-slate-900/60 backdrop-blur p-6 shadow-sm">
      <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div class="flex-1">
          <h1 class="text-2xl md:text-3xl font-semibold tracking-tight mb-1">{{ item.judul }}</h1>
          <p class="text-sm text-slate-500">
            Kode: <span class="font-medium text-slate-700">{{ item.kode }}</span>
          </p>
        </div>

        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium"
            :class="isLowStock ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'"
            aria-live="polite"
          >
            <i v-if="isLowStock" class="ri-alert-line" aria-hidden="true"></i>
            <i v-else class="ri-check-line" aria-hidden="true"></i>
            {{ isLowStock ? 'Stok Rendah' : 'Stok Aman' }}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="space-y-3">
          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Kategori</div>
            <div class="font-medium text-slate-700">{{ item.kategori }}</div>
          </div>

          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">UPBJJ</div>
            <div class="font-medium text-slate-700">{{ item.upbjj }}</div>
          </div>

          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Lokasi Rak</div>
            <div class="font-medium text-slate-700">{{ item.lokasiRak ?? '—' }}</div>
          </div>

          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Safety Stock</div>
            <div class="font-medium text-slate-700">{{ item.safety ?? '—' }}</div>
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Harga</div>
            <div class="font-semibold text-slate-800">{{ priceFormatted }}</div>
          </div>

          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Kuantitas</div>
            <div class="font-semibold text-slate-800">{{ item.qty }}</div>
          </div>

          <div class="flex items-baseline justify-between">
            <div class="text-sm text-slate-500">Satuan</div>
            <div class="font-medium text-slate-700">{{ item.unit ?? 'pcs' }}</div>
          </div>

          <div class="flex items-center gap-2 mt-2">
            <!-- Example actions (non-destructive, purely UI): edit & add-to-shopping -->
            <router-link :to="`/stok/${item.kode}/edit`" class="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200 text-sm hover:shadow-sm">
              <i class="ri-edit-line" aria-hidden="true"></i>
              Edit
            </router-link>

            <button @click="addToShopping" class="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gradient-to-r from-indigo-600 to-sky-500 text-white text-sm hover:opacity-95">
              <i class="ri-shopping-cart-line" aria-hidden="true"></i>
              Tambah ke Belanja
            </button>
          </div>
        </div>
      </div>

      <div class="mt-6">
        <h2 class="text-lg font-semibold mb-2">Catatan</h2>
        <div v-if="item.catatanHTML" v-html="item.catatanHTML" class="prose prose-sm max-w-none text-slate-700"></div>
        <p v-else class="text-sm text-slate-500">Tidak ada catatan.</p>
      </div>

      <div class="mt-6 flex items-center gap-2">
        <router-link to="/stok" class="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 bg-white text-sm hover:bg-slate-50">
          <i class="ri-arrow-left-line" aria-hidden="true"></i>
          Kembali ke Daftar Stok
        </router-link>

        <button @click="goToInventory" class="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm text-slate-700 bg-white/60 border border-slate-100 hover:bg-white">Lihat Overview Inventori</button>
      </div>
    </div>

    <div v-else class="py-12 text-center text-sm text-slate-500">Item tidak ditemukan.</div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStockStore } from '../stores/stock';
import { useToasts } from '../composables/useToasts';

export default {
  setup() {
    const route = useRoute();
    const router = useRouter();
    const stockStore = useStockStore();
    const { addToast } = useToasts();

    const item = ref(null);
    const isLoading = ref(true);

    onMounted(() => {
      const kode = route.params.kode;
      // keep existing store API usage
      item.value = stockStore.getStockByCode(kode);
      isLoading.value = false;
    });

    const isLowStock = computed(() => {
      if (!item.value) return false;
      const safety = Number(item.value.safety ?? 0);
      const qty = Number(item.value.qty ?? 0);
      return safety > 0 ? qty <= safety : false;
    });

    const priceFormatted = computed(() => {
      if (!item.value || typeof item.value.harga !== 'number') return '—';
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.value.harga);
    });

    function addToShopping() {
      if (!item.value) return;
      // non-invasive: trigger store action if exists, otherwise show toast
      if (typeof stockStore.addToShopping === 'function') {
        stockStore.addToShopping({
          kode: item.value.kode,
          judul: item.value.judul,
          qty: 1,
          unit: item.value.unit ?? 'pcs',
        });
        addToast({ message: `Item "${item.value.judul}" ditambahkan ke daftar belanja.`, type: 'success' });
      } else {
        addToast({ message: 'Fungsi tambah ke belanja tidak tersedia.', type: 'info' });
      }
    }

    function goToInventory() {
      router.push('/inventory');
    }

    return {
      item,
      isLoading,
      isLowStock,
      priceFormatted,
      addToShopping,
      goToInventory,
    };
  },
};
</script>

<style scoped>
/* minor polish */
.prose :is(h1, h2, h3) {
  color: inherit;
}
button[aria-label] {
  touch-action: manipulation;
}
</style>
