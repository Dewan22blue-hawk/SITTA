<template class="bg-slate-100 dark:bg-slate-900">
  <BaseModal :show="true" title="Tambah Stok Baru" @close="$emit('close')">
    <div class="p-4 bg-white/100 dark:bg-slate-800/100 rounded-md">
      <Form
        @submit="submit"
        :validation-schema="validationSchema"
        v-slot="{ errors, meta }"
        class="w-full"
        aria-live="polite"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Kode -->
          <div class="form-group">
            <label for="kode" class="form-label">Kode Unik</label>
            <Field
              name="kode"
              id="kode"
              type="text"
              class="input"
              placeholder="PUST2450"
              aria-describedby="err-kode"
              autofocus
            />
            <small
              id="err-kode"
              v-if="errors.kode"
              class="field-error"
              role="alert"
              >{{ errors.kode }}</small
            >
          </div>

          <!-- Judul -->
          <div class="form-group">
            <label for="judul" class="form-label">Judul</label>
            <Field
              name="judul"
              id="judul"
              type="text"
              class="input"
              placeholder="Pengantar Ilmu Komunikasi"
              aria-describedby="err-judul"
            />
            <small
              id="err-judul"
              v-if="errors.judul"
              class="field-error"
              role="alert"
              >{{ errors.judul }}</small
            >
          </div>

          <!-- Kategori -->
          <div class="form-group">
            <label for="kategori" class="form-label">Kategori</label>
            <Field
              name="kategori"
              as="select"
              id="kategori"
              class="input"
              aria-describedby="err-kategori"
            >
              <option value="" disabled>Pilih kategori</option>
              <option v-for="k in stockStore.kategoriList" :key="k" :value="k">
                {{ k }}
              </option>
            </Field>
            <small
              id="err-kategori"
              v-if="errors.kategori"
              class="field-error"
              role="alert"
              >{{ errors.kategori }}</small
            >
          </div>

          <!-- UPBJJ -->
          <div class="form-group">
            <label for="upbjj" class="form-label">UPBJJ</label>
            <Field
              name="upbjj"
              as="select"
              id="upbjj"
              class="input"
              aria-describedby="err-upbjj"
            >
              <option value="" disabled>Pilih UPBJJ</option>
              <option v-for="u in stockStore.upbjjList" :key="u" :value="u">
                {{ u }}
              </option>
            </Field>
            <small
              id="err-upbjj"
              v-if="errors.upbjj"
              class="field-error"
              role="alert"
              >{{ errors.upbjj }}</small
            >
          </div>

          <!-- Harga -->
          <div class="form-group">
            <label for="harga" class="form-label">Harga (Rp)</label>
            <Field
              name="harga"
              id="harga"
              type="number"
              inputmode="numeric"
              class="input"
              placeholder="0"
              aria-describedby="err-harga"
            />
            <small
              id="err-harga"
              v-if="errors.harga"
              class="field-error"
              role="alert"
              >{{ errors.harga }}</small
            >
          </div>

          <!-- Qty -->
          <div class="form-group">
            <label for="qty" class="form-label">Kuantitas Awal</label>
            <Field
              name="qty"
              id="qty"
              type="number"
              inputmode="numeric"
              class="input"
              placeholder="0"
              aria-describedby="err-qty"
            />
            <small
              id="err-qty"
              v-if="errors.qty"
              class="field-error"
              role="alert"
              >{{ errors.qty }}</small
            >
          </div>

          <!-- Safety Stock -->
          <div class="form-group">
            <label for="safety" class="form-label">Safety Stock</label>
            <Field
              name="safety"
              id="safety"
              type="number"
              inputmode="numeric"
              class="input"
              placeholder="1"
              aria-describedby="err-safety"
            />
            <small
              id="err-safety"
              v-if="errors.safety"
              class="field-error"
              role="alert"
              >{{ errors.safety }}</small
            >
          </div>

          <!-- Lokasi Rak -->
          <div class="form-group">
            <label for="lokasiRak" class="form-label">Lokasi Rak</label>
            <Field
              name="lokasiRak"
              id="lokasiRak"
              type="text"
              class="input"
              placeholder="A-01"
              aria-describedby="err-lokasiRak"
            />
            <small
              id="err-lokasiRak"
              v-if="errors.lokasiRak"
              class="field-error"
              role="alert"
              >{{ errors.lokasiRak }}</small
            >
          </div>

          <!-- Catatan -->
          <div class="form-group md:col-span-2">
            <label for="catatanHTML" class="form-label"
              >Catatan (HTML diperbolehkan)</label
            >
            <Field
              name="catatanHTML"
              as="textarea"
              id="catatanHTML"
              class="input"
              rows="3"
              placeholder="Stok awal semester..."
            ></Field>
          </div>
        </div>

        <!-- actions -->
        <div class="flex gap-3 justify-end mt-6">
          <button type="button" @click="$emit('close')" class="btn btn-ghost">
            Batal
          </button>
          <button
            type="submit"
            class="btn btn-primary"
            :disabled="!meta.valid || meta.submitting"
            :aria-busy="meta.submitting ? 'true' : 'false'"
          >
            <span v-if="meta.submitting" aria-hidden="true">Menyimpan…</span>
            <span v-else>Simpan</span>
          </button>
        </div>
      </Form>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed } from "vue";
import { Form, Field } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { createStockSchema } from "../schemas/stockSchema";
import { useStockStore } from "../stores/stock";
import BaseModal from "./BaseModal.vue";

const emit = defineEmits(["close", "save"]);

const stockStore = useStockStore();
const existingCodes = computed(() => stockStore.stok.map((s) => s.kode));
const validationSchema = computed(() =>
  toTypedSchema(createStockSchema(existingCodes.value))
);

function submit(values) {
  emit("save", {
    ...values,
    harga: Number(values.harga) || 0,
    qty: Number(values.qty) || 0,
    safety: Number(values.safety) || 0,
    catatanHTML: values.catatanHTML || "",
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
