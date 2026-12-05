# CatatKu

PWA catatan keuangan harian untuk iPhone, dengan **scan struk lewat kamera**.

- Foto struk, lalu total, tanggal, jam, nama toko, dan kategori terisi otomatis (OCR Tesseract.js, dibaca langsung di HP, foto tidak dikirim ke server).
- Catatan harian dengan anggaran, laporan bulanan per kategori, riwayat dan pencarian.
- Ekspor CSV untuk Excel atau Google Sheets, serta cadangan dan pemulihan data.
- Bisa dipakai offline setelah scan pertama.

## Cara scan membaca angka
1. Foto dirapikan: struk dipotong dari latar, diluruskan, bayangan diratakan, dan tinta pudar dipertajam.
2. Teks dibaca dengan OCR, lalu angka di baris TOTAL, TUNAI, KEMBALI, SUBTOTAL, dan PAJAK dibaca ulang dengan mode khusus angka.
3. Total dicek silang dengan hitungan di struk: tunai − kembalian, subtotal − diskon + pajak, dan jumlah harga item. Salah baca satu digit yang mirip (mis. 8↔5) dikoreksi otomatis bila hitungan mendukung.
4. Tanda ✓ hanya muncul bila total cocok dengan hitungan. Bila foto terlalu buram, total tidak diisi otomatis dan aplikasi menyarankan foto ulang.

## Pasang di iPhone
1. Buka situs GitHub Pages repo ini di **Safari**.
2. Ketuk **Bagikan** (di iOS terbaru lewat **⋯**), lalu **Tambahkan ke Layar Utama**, lalu **Tambah**.

## Aktifkan GitHub Pages
Settings › Pages › Source: *Deploy from a branch* › branch `main`, folder `/ (root)`.
