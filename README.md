# Executive Admin Dashboard

Dashboard admin multi-page untuk demo presentasi stakeholder atau BoD. Setiap menu dibuat sebagai halaman HTML terpisah agar navigasi terasa seperti aplikasi admin yang lebih nyata.

## Teknologi

- HTML5
- Tailwind CSS melalui CDN
- Chart.js melalui CDN
- Vanilla JavaScript
- Google Font: Plus Jakarta Sans

## Struktur File

```text
.
├── index.html
├── analysis.html
├── stock.html
├── performance.html
├── assets/
│   ├── dashboard.css
│   └── dashboard.js
└── README.md
```

## Halaman Dashboard

- `index.html`
  Halaman Monitoring BoD / Owner. Berisi stat cards angka kunci bisnis, board brief, decision queue, dan executive signals.

- `analysis.html`
  Halaman Analisis Bersama. Berisi Bar Chart untuk perbandingan revenue dan Line Chart untuk tren market reach serta retention.

- `stock.html`
  Halaman Informasi Data Stok. Berisi ringkasan stok dan tabel produk dengan badge status In Stock, Low Stock, dan Out of Stock.

- `performance.html`
  Halaman Kinerja. Berisi widget pengiriman, target belum tercapai dengan radial gauge, dan pending matters.

## Cara Menjalankan

1. Buka `index.html` langsung di browser.
2. Gunakan menu sidebar di desktop atau bottom navigation di mobile untuk pindah halaman.
3. Pastikan koneksi internet aktif agar CDN Tailwind, Chart.js, Google Font, dan gambar demo dapat dimuat.

Tidak perlu menjalankan `npm install`, bundler, atau local server.

## Data Dummy

Seluruh data dummy dan logic render berada di:

```text
assets/dashboard.js
```

Bagian yang bisa diubah:

- `stats` untuk kartu metrik utama.
- `executiveSignals` untuk sinyal operasional.
- `products` untuk tabel stok.
- `deliveries` untuk widget pengiriman.
- `pendingItems` untuk daftar pending matters.

## Styling

Styling utama menggunakan Tailwind CSS. Tambahan CSS kecil berada di:

```text
assets/dashboard.css
```

File ini mengatur font dasar, tinggi chart, scrollbar tabel, dan radial progress gauge.

## Responsif dan Interaktif

- Sidebar desktop tampil permanen.
- Mobile memakai tombol menu dan bottom navigation.
- Navigasi aktif mengikuti halaman yang sedang dibuka.
- Kartu, tabel, dan checklist memiliki efek hover.
- Chart otomatis menyesuaikan ukuran container.

## Catatan Presentasi

Tampilan dibuat bersih, modern, dan profesional dengan aksen bisnis indigo, cyan, emerald, amber, dan rose. Struktur multi-page membuat demo lebih mudah diarahkan per topik: mulai dari overview BoD, masuk ke analisis, lanjut stok, lalu tutup dengan performance follow up.
