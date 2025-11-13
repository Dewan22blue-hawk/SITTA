export const upbjjList = ["Jakarta","Surabaya","Makassar","Padang","Denpasar"]

export const kategoriList = ["MK Wajib","MK Pilihan","Praktikum","Problem-Based"]

export const pengirimanList = [
  { kode: "REG", nama: "Reguler (3-5 hari)" },
  { kode: "EXP", nama: "Ekspres (1-2 hari)" }
]

export const paketList = [
  { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
  { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 },
  { kode: "PAKET-UT-003", nama: "PAKET SOSIO", isi: ["FISIP4001"], harga: 60000 }
]

export const defaultStok = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  { kode: "MATH3001", judul: "Kalkulus I", kategori: "MK Wajib", upbjj: "Padang", lokasiRak: "R2-A1", harga: 70000, qty: 5, safety: 10, catatanHTML: "" },
  { kode: "CHEM2101", judul: "Kimia Dasar", kategori: "Praktikum", upbjj: "Denpasar", lokasiRak: "R4-A2", harga: 90000, qty: 18, safety: 12, catatanHTML: "" },
  { kode: "HIST1001", judul: "Sejarah Indonesia", kategori: "MK Pilihan", upbjj: "Jakarta", lokasiRak: "R1-B2", harga: 45000, qty: 0, safety: 5, catatanHTML: "Perlu cetak ulang" },
  { kode: "STAT2001", judul: "Statistika Dasar", kategori: "MK Wajib", upbjj: "Surabaya", lokasiRak: "R3-C3", harga: 60000, qty: 22, safety: 15, catatanHTML: "" },
  { kode: "PSY1010", judul: "Psikologi Umum", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-D1", harga: 52000, qty: 9, safety: 10, catatanHTML: "" },
  { kode: "CS1010", judul: "Pengantar Pemrograman", kategori: "MK Wajib", upbjj: "Denpasar", lokasiRak: "R4-B1", harga: 85000, qty: 14, safety: 10, catatanHTML: "" }
]
