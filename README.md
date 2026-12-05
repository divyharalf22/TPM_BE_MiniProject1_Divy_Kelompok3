# Studio Log

Catatan karya seniman dari sketsa sampai terjual. Mini Project 1 Back End.

## Fitur

- Tambah, edit, dan hapus karya (data disimpan sementara di memori)
- Validasi form, termasuk email pembeli yang wajib hanya saat status Terjual
- Filter daftar berdasarkan status dan ringkasan pendapatan
- Simulasi simpan data dengan async/await, try...catch, dan kegagalan acak 20%

## Cara menjalankan

1. Buka folder proyek di VS Code.
2. Klik kanan `index.html`, pilih `Open with Live Server`.

Catatan: data hilang saat halaman di-refresh karena memang disimpan di memori.

## Struktur folder

- `src/data/state.js`: data dan fungsi CRUD
- `src/utils/`: helper validasi dan simulasi async
- `src/ui/render.js`: tampilan DOM
- `src/app.js`: penghubung semua modul