<template>
  <BaseModal :show="true" :title="`Edit Stok — ${model.kode}`" @close="$emit('close')">
    <div class="p-4">
      <Form @submit="submit" :validation-schema="toTypedSchema(stockSchema)" :initial-values="model" v-slot="{ errors, meta }" class="w-full" aria-live="polite">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Kode (read-only) -->
          <div class="form-group">
            <label for="kode" class="form-label">Kode Unik</label>
            <Field name="kode" id="kode" type="text" class="input bg-slate-100 dark:bg-slate-800" disabled />
          </div>

          <!-- Judul -->
          <div class="form-group">
            <label for="judul" class="form-label">Judul</label>
            <Field name="judul" id="judul" type="text" class="input" />
            <small class="field-error" v-if="errors.judul">{{ errors.judul }}</small>
          </div>

          <!-- Kategori -->
          <div class="form-group">
            <label for="kategori" class="form-label">Kategori</label>
            <Field name="kategori" as="select" id="kategori" class="input">
              <option v-for="k in stockStore.kategoriList" :key="k" :value="k">{{ k }}</option>
            </Field>
            <small class="field-error" v-if="errors.kategori">{{ errors.kategori }}</small>
          </div>

          <!-- UPBJJ -->
          <div class="form-group">
            <label for="upbjj" class="form-label">UPBJJ</label>
            <Field name="upbjj" as="select" id="upbjj" class="input">
              <option v-for="u in stockStore.upbjjList" :key="u" :value="u">{{ u }}</option>
            </Field>
            <small class="field-error" v-if="errors.upbjj">{{ errors.upbjj }}</small>
          </div>

          <!-- Harga -->
          <div class="form-group">
            <label for="harga" class="form-label">Harga (Rp)</label>
            <Field name="harga" id="harga" type="number" class="input" inputmode="numeric" />
            <small class="field-error" v-if="errors.harga">{{ errors.harga }}</small>
          </div>

          <!-- Qty -->
          <div class="form-group">
            <label for="qty" class="form-label">Kuantitas</label>
            <Field name="qty" id="qty" type="number" class="input" inputmode="numeric" />
            <small class="field-error" v-if="errors.qty">{{ errors.qty }}</small>
          </div>

          <!-- Safety Stock -->
          <div class="form-group">
            <label for="safety" class="form-label">Safety Stock</label>
            <Field name="safety" id="safety" type="number" class="input" inputmode="numeric" />
            <small class="field-error" v-if="errors.safety">{{ errors.safety }}</small>
          </div>

          <!-- Lokasi Rak -->
          <div class="form-group">
            <label for="lokasiRak" class="form-label">Lokasi Rak</label>
            <Field name="lokasiRak" id="lokasiRak" type="text" class="input" />
            <small class="field-error" v-if="errors.lokasiRak">{{ errors.lokasiRak }}</small>
          </div>

          <!-- Catatan (spans full width) -->
          <div class="form-group md:col-span-2">
            <label for="catatanHTML" class="form-label">Catatan (HTML diperbolehkan)</label>
            <Field name="catatanHTML" as="textarea" id="catatanHTML" rows="3" class="input" />
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-3 justify-end mt-6">
          <button type="button" @click="$emit('close')" class="btn btn-ghost">Batal</button>
          <button type="submit" class="btn btn-primary" :disabled="!meta.valid || meta.submitting" :aria-busy="meta.submitting ? 'true' : 'false'">
            <span v-if="meta.submitting">Menyimpan...</span>
            <span v-else>Simpan Perubahan</span>
          </button>
        </div>
      </Form>
    </div>
  </BaseModal>
</template>

<script setup>
import { Form, Field } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { stockSchema } from '../schemas/stockSchema';
import { useStockStore } from '../stores/stock';
import BaseModal from './BaseModal.vue';

defineProps({
  model: { type: Object, required: true },
});

const emit = defineEmits(['close', 'update']);
const stockStore = useStockStore();

function submit(values) {
  emit('update', {
    ...values,
    harga: Number(values.harga) || 0,
    qty: Number(values.qty) || 0,
    safety: Number(values.safety) || 0,
  });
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
.field-error {
  @apply text-sm text-red-600 dark:text-red-400;
}
.form-label {
  @apply text-sm font-medium text-slate-700 dark:text-slate-300;
}
</style>
