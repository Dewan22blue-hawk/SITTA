<template>
  <div class="rounded-2xl border border-slate-200/60 bg-white/80 dark:bg-slate-900/50 backdrop-blur p-6 shadow-sm mb-6">
    <div class="flex items-start justify-between gap-4 mb-4">
      <div>
        <h3 class="text-lg md:text-xl font-semibold">Buat Delivery Order (DO) Baru</h3>
        <p class="text-sm text-slate-500 mt-1">Isi data DO, pilih paket, lalu simpan untuk membuat pengiriman.</p>
      </div>
      <div class="text-right">
        <div class="text-xs text-slate-400">Nomor otomatis</div>
        <div class="mt-1 text-sm font-medium text-slate-700">{{ initialFormValues.nomor }}</div>
      </div>
    </div>

    <Form @submit="onSubmit" :validation-schema="toTypedSchema(doSchema)" :initial-values="initialFormValues" v-slot="{ errors, values, resetForm, meta }" class="w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Nomor DO (Preview / disabled) -->
        <div>
          <label class="block text-sm font-medium text-slate-600 mb-2">Nomor DO (Otomatis)</label>
          <Field name="nomor" type="text" class="h-11 w-full rounded-lg border border-slate-200/60 bg-slate-50 px-3 text-sm text-slate-800 disabled:opacity-60" disabled />
        </div>

        <!-- Tanggal Kirim -->
        <div>
          <label for="tanggalKirim" class="block text-sm font-medium text-slate-600 mb-2">Tanggal Kirim</label>
          <Field name="tanggalKirim" id="tanggalKirim" type="date" class="h-11 w-full rounded-lg border border-slate-200/60 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" />
          <div class="text-xs text-rose-600 mt-1" v-if="errors.tanggalKirim">{{ errors.tanggalKirim }}</div>
        </div>

        <!-- NIM -->
        <div>
          <label for="nim" class="block text-sm font-medium text-slate-600 mb-2">NIM</label>
          <Field name="nim" id="nim" type="text" class="h-11 w-full rounded-lg border border-slate-200/60 px-3 text-sm" placeholder="e.g., 12345678" />
          <p class="text-xs text-slate-500 mt-1">Masukkan 8–12 digit nomor induk mahasiswa.</p>
          <div class="text-xs text-rose-600 mt-1" v-if="errors.nim">{{ errors.nim }}</div>
        </div>

        <!-- Nama -->
        <div>
          <label for="nama" class="block text-sm font-medium text-slate-600 mb-2">Nama Mahasiswa</label>
          <Field name="nama" id="nama" type="text" class="h-11 w-full rounded-lg border border-slate-200/60 px-3 text-sm" placeholder="e.g., John Doe" />
          <div class="text-xs text-rose-600 mt-1" v-if="errors.nama">{{ errors.nama }}</div>
        </div>

        <!-- Ekspedisi -->
        <div>
          <label for="ekspedisi" class="block text-sm font-medium text-slate-600 mb-2">Ekspedisi</label>
          <Field name="ekspedisi" as="select" id="ekspedisi" class="h-11 w-full rounded-lg border border-slate-200/60 px-3 text-sm bg-white">
            <option value="" disabled>Pilih ekspedisi</option>
            <option v-for="p in pengirimanList" :key="p.kode" :value="p.nama">{{ p.nama }}</option>
          </Field>
          <div class="text-xs text-rose-600 mt-1" v-if="errors.ekspedisi">{{ errors.ekspedisi }}</div>
        </div>

        <!-- Paket -->
        <div>
          <label for="paket" class="block text-sm font-medium text-slate-600 mb-2">Paket Bahan Ajar</label>
          <Field name="paket" as="select" id="paket" class="h-11 w-full rounded-lg border border-slate-200/60 px-3 text-sm bg-white">
            <option value="" disabled>Pilih paket</option>
            <option v-for="p in paketList" :key="p.kode" :value="p.kode">{{ p.nama }}</option>
          </Field>
          <div class="text-xs text-rose-600 mt-1" v-if="errors.paket">{{ errors.paket }}</div>
        </div>
      </div>

      <!-- Details & Total -->
      <div class="mt-6 pt-4 border-t border-slate-100">
        <div v-if="!values.paket" class="text-center text-slate-500 py-6">
          <p>Pilih paket untuk melihat detail harga dan isinya.</p>
        </div>

        <div v-else class="flex flex-col md:flex-row items-start justify-between gap-4">
          <div class="flex-1">
            <h4 class="font-semibold text-slate-800">
              Isi Paket: <span class="font-medium text-slate-700">{{ selectedPackageDetails(values.paket)?.nama }}</span>
            </h4>
            <ul class="list-disc list-inside text-sm text-slate-600 mt-2 space-y-1">
              <li v-for="content in selectedPackageDetails(values.paket)?.contents || []" :key="content">{{ content }}</li>
            </ul>
          </div>

          <div class="text-right flex-shrink-0">
            <div class="text-sm text-slate-500">Total Harga</div>
            <div class="mt-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-rose-500">
              {{ formatCurrency(getPackagePrice(values.paket)) }}
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 flex flex-col sm:flex-row justify-end gap-3">
        <button
          type="reset"
          class="inline-flex items-center justify-center h-11 px-4 rounded-lg border border-slate-200/60 bg-white/80 text-sm text-slate-700 hover:bg-slate-50"
          @click="
            () => {
              resetForm({ values: initialFormValues.value });
            }
          "
        >
          Reset
        </button>

        <button type="submit" :disabled="!meta.valid" class="inline-flex items-center justify-center h-11 px-4 rounded-lg text-white font-semibold bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500 hover:opacity-95">Simpan DO</button>
      </div>
    </Form>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue';
import { Form, Field } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { doSchema } from '../schemas/doSchema';
import { useDOStore } from '../stores/do';
import { useStockStore } from '../stores/stock';
import { paketList, pengirimanList } from '../data/dataBahanAjar.js';
import { nextDONumber } from '../utils/helpers';
import HelpTooltip from './HelpTooltip.vue';

const emit = defineEmits(['saved']);
const doStore = useDOStore();
const stockStore = useStockStore();

const initialFormValues = ref({
  nomor: nextDONumber(doStore.allDOs),
  nim: '',
  nama: '',
  ekspedisi: '',
  paket: '',
  tanggalKirim: new Date().toISOString().slice(0, 10),
});

// helper to format currency
function formatCurrency(amount) {
  if (!amount || isNaN(amount)) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
}

function getPackagePrice(paketKode) {
  const p = paketList.find((x) => x.kode === paketKode);
  return p ? p.harga : 0;
}

const selectedPackageDetails = computed(() => {
  return (paketKode) => {
    if (!paketKode) return null;
    const pkg = paketList.find((p) => p.kode === paketKode);
    if (!pkg) return null;

    const contents = pkg.isi.map((kode) => {
      const stokItem = stockStore.stok.find((s) => s.kode === kode);
      return stokItem ? stokItem.judul : `(Kode: ${kode})`;
    });

    return {
      nama: pkg.nama,
      contents: contents,
    };
  };
});

function onSubmit(values, { resetForm }) {
  console.log('onSubmit called, values=', values);
  const now = new Date();
  const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now
    .getSeconds()
    .toString()
    .padStart(2, '0')}`;

  const finalData = {
    ...values,
    total: getPackagePrice(values.paket),
    status: 'Pesanan Dibuat', // Initial descriptive status
    perjalanan: [
      {
        waktu: timestamp,
        keterangan: 'Pesanan berhasil dibuat dan sedang disiapkan.',
      },
    ],
  };

  doStore.addDO(values.nomor, finalData);
  emit('saved', finalData);

  // Reset form with the next DO number, after Vue has updated the DOM/store
  nextTick(() => {
    resetForm({
      values: {
        ...initialFormValues.value,
        nomor: nextDONumber(doStore.allDOs),
      },
    });
  });
}
</script>
