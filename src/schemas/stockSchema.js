import { z } from 'zod';

export const stockSchema = z.object({
  kode: z.string()
    .min(1, 'Kode wajib diisi')
    .regex(/^[A-Z0-9-]+$/, 'Hanya huruf kapital, angka, dan strip'),
  judul: z.string().min(3, 'Judul minimal 3 karakter'),
  kategori: z.string().min(1, 'Kategori wajib dipilih'),
  upbjj: z.string().min(1, 'UPBJJ wajib dipilih'),
  lokasiRak: z.string().optional(),
  harga: z.number({ invalid_type_error: 'Harga harus angka' }).min(0, 'Harga tidak boleh negatif'),
  qty: z.number({ invalid_type_error: 'Kuantitas harus angka' }).int('Kuantitas harus bilangan bulat').min(0, 'Kuantitas tidak boleh negatif'),
  safety: z.number({ invalid_type_error: 'Safety stock harus angka' }).int('Safety stock harus bilangan bulat').min(0, 'Safety stock tidak boleh negatif'),
  catatanHTML: z.string().optional(),
});

// We can extend this for uniqueness checks in the component
export const createStockSchema = (existingCodes) => {
  return stockSchema.extend({
    kode: stockSchema.shape.kode.refine(
      (val) => !existingCodes.includes(val),
      { message: 'Kode ini sudah digunakan' }
    ),
  });
};