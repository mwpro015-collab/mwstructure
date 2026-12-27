# MWStructure

Aplikasi web untuk menggambar dan menghitung balok, balok gerber, portal, dan rangka batang. Hasilnya diagram N, L, M, reaksi tumpuan, hitungan manual, dan laporan PDF. Semua perhitungan berjalan di browser.

Aplikasi ini alat bantu belajar dan pemeriksaan awal, bukan pengganti perhitungan perencana. Cocokkan nilai bawaan SNI dengan dokumen resminya sebelum dipakai.

## Isi

- `index.html`: halaman depan
- `statika/index.html`: kalkulator statika, simulasi beban bergerak, dan simulasi gempa
- `mekanika-bahan/index.html`: kalkulator mekanika bahan
- `tulangan/index.html`: kalkulator tulangan balok dan kolom
- `desain-baja/index.html`: desain profil baja H, IWF, T, siku, 2C, dan 2L
- `gempa/index.html`: hitungan gempa SNI 1726:2019
- `cerucuk/index.html`: cerucuk galam dan tiang fondasi untuk bangunan dan jalan

## Menerbitkan di GitHub Pages

1. Buat repositori publik di GitHub, misalnya `mwstructure`.
2. Pilih **Add file → Upload files**, lalu tarik **semua isi** folder ini, termasuk semua foldernya. Tekan **Commit changes**.
3. Buka **Settings → Pages**. Pada **Branch** pilih `main` dan `/ (root)`, lalu **Save**.
4. Setelah beberapa menit, aplikasi terbuka di `https://NAMA-AKUN.github.io/mwstructure/`.

## Memperbarui

Unggah ulang isi folder ini. Situsnya berganti dalam beberapa menit. Setelah itu, pengunjung yang tersambung ke internet mendapat versi baru saat memuat ulang halaman. Kalau versi lama masih muncul, tunggu 10 menit atau tekan Ctrl+F5.

## Memasang di HP

- Android, Chrome: menu titik tiga, lalu **Tambahkan ke layar utama** atau **Instal aplikasi**.
- iPhone, Safari: tombol bagikan, lalu **Tambah ke Layar Utama**.

Setelah sekali dibuka, aplikasi tetap bisa dipakai tanpa internet.
