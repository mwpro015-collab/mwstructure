# MWStructure

Aplikasi web teknik sipil: statika balok, gerber, portal, dan rangka batang, simulasi gempa dan beban bergerak, tulangan beton, fondasi, profil dan sambungan baja, gempa SNI, cerucuk, kuda-kuda atap, dan Buku Proyek. Hasilnya dilengkapi gambar, langkah hitungan, dan laporan PDF. Semua perhitungan berjalan di browser.

Aplikasi ini alat bantu belajar dan pemeriksaan awal, bukan pengganti perhitungan perencana. Cocokkan nilai bawaan SNI dengan dokumen resminya sebelum dipakai.

## Isi

- `index.html`: halaman depan
- `statika/index.html`: kalkulator statika, simulasi beban bergerak, dan simulasi gempa
- `mekanika-bahan/index.html`: kalkulator mekanika bahan
- `tulangan/index.html`: tulangan balok, kolom (termasuk strong column weak beam untuk SRPMK), pelat, dan fondasi telapak beton
- `desain-baja/index.html`: desain profil baja H, IWF, T, siku, 2C, dan 2L, sambungan baut dan las, serta strong column weak beam
- `gempa/index.html`: hitungan gempa SNI 1726:2019 dan kelas situs dari N-SPT, sondir, vs, atau su
- `cerucuk/index.html`: cerucuk galam dan tiang fondasi untuk bangunan dan jalan
- `kuda-kuda/index.html`: kuda-kuda atap rangka batang, portal pelana WF, gording, dan beban angin
- `proyek/index.html`: Buku Proyek untuk mengumpulkan hitungan ke satu file Excel dan membukanya kembali
- `kuda-kuda/index.html`: rangka batang, portal pelana, gording dan reng, serta beban angin dinding dan atap
- `proyek/index.html`: Buku Proyek, kumpulan hitungan satu bangunan dalam satu berkas Excel
- `syarat/index.html` dan `disclaimer/index.html`: Syarat & Ketentuan Layanan dan Disclaimer Teknis
- `manual/`: buku manual dalam bentuk PDF
- `pratinjau/`: gambar yang tampil saat tautan dibagikan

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

Setiap halaman yang pernah dibuka tetap bisa dipakai tanpa internet.
