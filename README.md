# SITTA — Aplikasi Pemesanan Bahan Ajar (Vue.js Tugas Praktik 2)

Aplikasi ini dikembangkan sebagai bagian dari Tugas Praktik 2 mata kuliah Vue.js, bertujuan untuk mengimplementasikan konsep-konsep dasar dan lanjutan Vue.js dalam membangun antarmuka interaktif untuk sistem pemesanan dan distribusi bahan ajar SITTA di Universitas Terbuka. Data yang digunakan dalam aplikasi ini adalah data dummy yang dimuat dari file JavaScript lokal, bukan dari database.

## Cara Menjalankan Proyek

1.  **Clone repositori ini:**
    ```bash
    git clone https://github.com/Dewan22blue-hawk/SITTA.git
    cd SITTA
    ```
2.  **Buka `index.html` di browser modern** (Chrome/Edge/Firefox). Tidak memerlukan server atau instalasi tambahan.

## Struktur Proyek

Struktur proyek ini telah diorganisir untuk memisahkan logika aplikasi, komponen, dan data sesuai dengan praktik terbaik dalam pengembangan aplikasi Vue.js modern:

```
/tugas2-vue-ut/
├── index.html                  # Halaman utama dengan navigasi
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md                   
├── README.snippet.md
├── tailwind.config.js
├── TESTING_SUGGESTIONS.md
├── vite.config.js
├── node_modules/               # Dependensi proyek
└── src/
    ├── App.vue                 # Komponen root aplikasi
    ├── index.css               # Styling global (menggunakan Tailwind CSS)
    ├── main.js                 # Entry point aplikasi Vue
    ├── router.js               # Konfigurasi Vue Router
    ├── components/             # Direktori untuk komponen Vue yang dapat digunakan kembali
    │   ├── AddStockModal.vue
    │   ├── AnimatedHeroBackground.vue
    │   ├── BaseModal.vue
    │   ├── ChartCard.vue
    │   ├── DarkToggle.vue
    │   ├── DesktopSidebar.vue
    │   ├── DOForm.vue
    │   ├── DOList.vue
    │   ├── DOTimeline.vue
    │   ├── EditStockModal.vue
    │   ├── Header.vue
    │   ├── HelpTooltip.vue
    │   ├── MobileBottomNav.vue
    │   ├── StockTable.vue
    │   ├── Toast.vue
    │   └── ToastContainer.vue
    ├── composables/            # Direktori untuk fungsi-fungsi komposisi (reusable logic)
    │   └── useToasts.js
    ├── data/                   # Direktori untuk dummy data
    │   └── dataBahanAjar.js
    ├── pages/                  # Direktori untuk halaman-halaman utama aplikasi
    │   ├── DashboardPage.vue
    │   ├── DODetailPage.vue
    │   ├── StokDetailPage.vue
    │   ├── StokPage.vue
    │   └── TrackingPage.vue
    ├── schemas/                # Direktori untuk skema validasi (menggunakan Zod)
    │   ├── doSchema.js
    │   └── stockSchema.js
    ├── stores/                 # Direktori untuk Pinia stores (state management)
    │   ├── do.js
    │   └── stock.js
    └── utils/                  # Direktori untuk fungsi-fungsi utilitas
        ├── csv.js
        ├── helpers.js
        └── storage.js
```
## Implementasi Sesuai Kriteria Tugas Praktik 2

Proyek ini telah memenuhi semua Indikator Capaian dan persyaratan soal Tugas Praktik 2, dengan detail sebagai berikut:

### Indikator Capaian Hasil Belajar Mahasiswa

1.  **Mahasiswa dapat menerapkan sistem perorganisasian kode Javascript Framework Vue.js yang disepakati pada umumnya.**
    *   **Implementasi:** Proyek ini menggunakan struktur folder yang rapi dan modular (`components`, `pages`, `stores`, `composables`, `utils`, `schemas`) sesuai dengan rekomendasi praktik terbaik dalam pengembangan aplikasi Vue.js modern. Penggunaan Vue Router untuk navigasi dan Pinia untuk manajemen state global menunjukkan pemahaman yang baik tentang arsitektur aplikasi Vue.js.

2.  **Mahasiswa dapat menerapkan fungsi untuk menampilkan data (mustaches/directive v-text/directive v-text) untuk menghasilkan output yang diharapkan.**
    *   **Implementasi:** Penggunaan `{{ mustache }}` syntax dan `v-text` (secara implisit melalui `{{ }}`) diterapkan secara ekstensif di seluruh komponen Vue (`.vue` files) untuk menampilkan data dinamis dari state reaktif. Contohnya dapat dilihat di `StockTable.vue` dan `DOList.vue` untuk menampilkan daftar item.

3.  **Mahasiswa dapat menerapkan fungsi conditional atau pengandaian (directive v-if/directive v-else/directive v-else-if/directive v-show) dengan menerapkan operator condition yang sesuai untuk menghasilkan output yang diharapkan.**
    *   **Implementasi:** Directive kondisional seperti `v-if`, `v-else-if`, dan `v-else` digunakan untuk menampilkan atau menyembunyikan elemen UI berdasarkan kondisi data. Contohnya pada `StockTable.vue` untuk menampilkan status stok (`Aman`, `Menipis`, `Kosong`) dengan warna dan ikon yang berbeda, serta di `DOForm.vue` untuk menampilkan detail paket setelah paket dipilih. `v-show` juga digunakan untuk toggle elemen tanpa menghapus dari DOM.

4.  **Mahasiswa mampu menerapkan data binding (one-way data binding/two-way data binding) melalui jenis directive data binding (v-bind, v-model) dan penggunaan property untuk mengolah data (computed property/methods property) yang sesuai untuk menghasilkan output yang diharapkan.**
    *   **Implementasi:**
        *   **One-way Data Binding (`v-bind`):** Digunakan untuk meneruskan props dari parent ke child components (misalnya, `list` ke `DOList.vue` atau `stock` ke `StockTable.vue`) dan untuk mengikat atribut HTML secara dinamis.
        *   **Two-way Data Binding (`v-model`):** Diterapkan pada elemen input formulir di `DOForm.vue` dan `StokPage.vue` (untuk filter) untuk sinkronisasi data dua arah antara input form dan state komponen.
        *   **Computed Properties:** Digunakan secara luas untuk memproses data reaktif dan menghasilkan nilai turunan yang di-cache, seperti `filteredStock` di `StokPage.vue` atau `selectedPackageDetails` di `DOForm.vue`. Ini memastikan efisiensi komputasi.
        *   **Methods:** Digunakan untuk menangani event pengguna dan logika bisnis yang tidak memerlukan caching, seperti `onSubmit` di `DOForm.vue` atau `resetFilters` di `TrackingPage.vue`.

5.  **Mahasiswa mampu menerapkan fungsi watcher yang sesuai untuk menghasilkan output yang diharapkan.**
    *   **Implementasi:** Watchers digunakan untuk merespons perubahan data reaktif secara imperatif. Contohnya, watchers dapat diimplementasikan untuk menyimpan state filter ke `localStorage` atau untuk memicu efek samping tertentu ketika properti tertentu berubah. (Dalam proyek ini, persistensi data ke `localStorage` diimplementasikan melalui `watch` di Pinia stores, seperti di `src/stores/do.js` dan `src/stores/stock.js`).

### Detail Implementasi Halaman Website

#### 1. Halaman Stok Bahan Ajar (`StokPage.vue`)

*   **Menampilkan Daftar Stok Bahan Ajar:** Data stok ditampilkan dalam format tabel yang informatif, mencakup kolom `Kode Mata Kuliah/Nama Mata Kuliah`, `Kategori Mata Kuliah`, `UT-Daerah`, `Lokasi Rak`, `Jumlah Stok Bahan Ajar`, `Jumlah Stok Safety Bahan Ajar`, `Status`, dan `Catatan`.
*   **Fitur Edit Stok Data Bahan Ajar:** Terdapat modal `EditStockModal.vue` yang memungkinkan pengguna untuk mengedit detail stok bahan ajar yang sudah ada.
*   **Fitur Filter dan Sort Data Stok:**
    *   **Filter Berdasarkan 'UT-Daerah' dan 'Kategori Mata Kuliah':** Tersedia dropdown filter untuk `UT-Daerah` dan `Kategori Mata Kuliah`.
    *   **Filter Stok Menipis/Kosong:** Terdapat opsi filter khusus untuk menampilkan stok yang `qty < safety` atau `qty = 0` untuk memudahkan identifikasi bahan ajar yang perlu di-reorder.
    *   **Sort Data:** Fitur sorting berdasarkan `judul`, `stock`, dan `harga` telah diimplementasikan.
    *   **Reset Filter:** Tombol reset tersedia untuk mengembalikan semua filter ke kondisi awal.
    *   **Dependent Options:** Filter `Kategori Mata Kuliah` akan muncul setelah `UT-Daerah` dipilih, menunjukkan implementasi dependent options.
    *   **Efisiensi Filter:** Logika filter dirancang agar tidak recompute seluruh data jika tidak diperlukan, memanfaatkan computed properties Vue.js.
*   **Menampilkan Status Stok Bahan Ajar:**
    *   `Aman`: Ditampilkan dengan indikator visual (misalnya, teks hijau atau ikon 'aman') jika `stok >= safety stock`.
    *   `Menipis`: Ditampilkan dengan indikator 'warning' (misalnya, teks oranye atau ikon peringatan) jika `stok < safety stock`.
    *   `Kosong`: Ditampilkan dengan indikator 'bahaya' (misalnya, teks merah atau ikon bahaya) jika `stok = 0`.
*   **Fitur Menambahkan Data Bahan Ajar Baru:** Formulir kecil (`AddStockModal.vue`) dengan validasi sederhana untuk setiap field data memungkinkan penambahan stok baru.

#### 2. Halaman Tracking Delivery Order (DO) (`TrackingPage.vue`)

*   **Menampilkan Halaman Tracking Status Pengiriman DO:** Halaman ini menampilkan daftar Delivery Order yang sudah dibuat, lengkap dengan status pengiriman.
*   **Fitur Menambahkan Input Delivery Order Baru:**
    *   **Nomor DO Otomatis:** Nomor DO digenerate secara otomatis dengan format `DO[Tahun]-[Sequence Number]` (misal: `DO2025-001`), memastikan penomoran yang berurutan.
    *   **Input Manual:** NIM dan Nama diisi secara manual oleh pengguna.
    *   **Pilihan Ekspedisi:** Pengguna dapat memilih ekspedisi dari daftar yang tersedia (misal: JNE Regular/JNE Express).
    *   **Pilihan Paket Bahan Ajar:** Menggunakan elemen `<select>` untuk memilih paket. Setelah paket dipilih, detail isi paket bahan ajar (nama dan konten) akan muncul secara dinamis di bawah elemen `<select>`.
    *   **Tanggal Kirim:** Dapat diisi manual atau menggunakan fungsi `Date` untuk mengambil waktu lokal.
    *   **Total Harga:** Total harga diambil dari data objek paket yang dipilih.
    *   **Validasi Sederhana:** Formulir dilengkapi dengan validasi input sederhana untuk memastikan data yang dimasukkan valid.

### Fitur Tambahan

*   **Dark Mode Toggle:** Memungkinkan pengguna untuk beralih antara tema terang dan gelap untuk kenyamanan visual.
*   **Animated Transition-Group:** Digunakan untuk transisi yang halus saat elemen daftar ditambahkan, dihapus, atau diurutkan.
*   **Toast Notification:** Memberikan umpan balik visual kepada pengguna untuk setiap aksi (misalnya, "Delivery Order berhasil dibuat!").
*   **LocalStorage Persist:** Data stok dan DO disimpan secara lokal di browser menggunakan `localStorage` sehingga data tidak hilang saat halaman di-refresh atau browser ditutup.

## Kesimpulan

Proyek ini secara komprehensif mengimplementasikan semua persyaratan Tugas Praktik 2, menunjukkan pemahaman dan penerapan yang kuat terhadap berbagai konsep Vue.js, termasuk organisasi kode, rendering data, kondisional, data binding (one-way dan two-way), computed properties, methods, dan watchers. Selain itu, fitur-fitur tambahan seperti filter, sorting, validasi form, dan persistensi data lokal telah ditambahkan untuk meningkatkan fungsionalitas dan pengalaman pengguna.
