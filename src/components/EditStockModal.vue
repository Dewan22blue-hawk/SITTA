<template>
  <!-- Overlay -->
  <transition name="fade">
    <div class="modal-overlay" @click.self="$emit('close')" v-show="true" role="presentation">
      <!-- Dialog -->
      <div class="modal-dialog card" role="dialog" aria-modal="true" :aria-labelledby="`edit-stock-title-${model.kode}`" @keydown.esc="$emit('close')" tabindex="-1">
        <header class="modal-header">
          <h3 :id="`edit-stock-title-${model.kode}`" class="modal-title">
            Edit Stok — <span class="muted code">{{ model.kode }}</span>
          </h3>
        </header>

        <Form @submit="submit" :validation-schema="toTypedSchema(stockSchema)" :initial-values="model" v-slot="{ errors }" class="modal-form">
          <div class="form-grid">
            <!-- Kode (read-only) -->
            <div class="form-group">
              <label for="kode" class="form-label">Kode Unik</label>
              <Field name="kode" id="kode" type="text" class="input bg-base-200" disabled />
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
                <option v-for="k in kategoriList" :key="k" :value="k">{{ k }}</option>
              </Field>
              <small class="field-error" v-if="errors.kategori">{{ errors.kategori }}</small>
            </div>

            <!-- UPBJJ -->
            <div class="form-group">
              <label for="upbjj" class="form-label">UPBJJ</label>
              <Field name="upbjj" as="select" id="upbjj" class="input">
                <option v-for="u in upbjjList" :key="u" :value="u">{{ u }}</option>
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
            <div class="form-group form-group--span">
              <label for="catatanHTML" class="form-label">Catatan</label>
              <Field name="catatanHTML" as="textarea" id="catatanHTML" rows="4" class="input" />
            </div>
          </div>

          <!-- Actions -->
          <div class="modal-actions">
            <button type="button" @click="$emit('close')" class="btn btn-ghost">Batal</button>
            <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
          </div>
        </Form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { Form, Field } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { stockSchema } from '../schemas/stockSchema';
import { upbjjList, kategoriList } from '../data/dataBahanAjar';

const props = defineProps({
  model: { type: Object, required: true },
});

const emit = defineEmits(['close', 'update']);

function submit(values) {
  emit('update', {
    ...values,
    harga: Number(values.harga) || 0,
    qty: Number(values.qty) || 0,
    safety: Number(values.safety) || 0,
  });
}
</script>
