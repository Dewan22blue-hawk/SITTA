import { z } from 'zod';

// Configurable NIM length
const NIM_MIN_LENGTH = 8;
const NIM_MAX_LENGTH = 12;

export const doSchema = z.object({
  nomor: z.string(), // Generated, so no validation needed here
  nim: z
    .string()
    .min(NIM_MIN_LENGTH, `NIM minimal ${NIM_MIN_LENGTH} digit`)
    .max(NIM_MAX_LENGTH, `NIM maksimal ${NIM_MAX_LENGTH} digit`)
    .regex(/^[0-9]+$/, 'NIM hanya boleh berisi angka'),
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  ekspedisi: z.string().min(1, 'Ekspedisi wajib dipilih'),
  paket: z.string().min(1, 'Paket wajib dipilih'),
  tanggalKirim: z.string().min(1, 'Tanggal kirim wajib diisi'),
  // total: z.number(), // Calculated
  total: z.number().optional(), // Calculated (optional karena dihitung saat submit)
});
