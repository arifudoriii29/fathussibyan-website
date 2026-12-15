# Test plan QA

Versi lengkap dengan kolom prioritas: dokumen "Rencana QA website Fathussibyan" di project Claude.

| ID | Skenario | Prioritas | File tes |
| --- | --- | --- | --- |
| TC-01 | Beranda menampilkan semua bagian | Tinggi | test_home.py |
| TC-02 | 7 halaman terbuka lewat menu, judul tab benar | Tinggi | test_navigation.py |
| TC-03 | Menu aktif ditandai | Sedang | test_navigation.py |
| TC-04 | Logo kembali ke Beranda | Sedang | test_navigation.py |
| TC-05 | Tombol PSB header ke bagian PSB | Tinggi | test_home.py |
| TC-06 | Semua tombol Daftar membuka Google Form di tab baru | Tinggi | test_daftar.py (set `EXPECTED_GFORM_URL`) |
| TC-07 | Link Google Form kosong → tombol Daftar ke Kontak | Sedang | test_daftar.py |
| TC-08 | Tombol Menu HP buka/tutup, Escape menutup | Tinggi | test_mobile_menu.py, test_home.py |
| TC-09 | Pilih halaman dari menu HP lalu menu tertutup | Tinggi | test_mobile_menu.py |
| TC-10 | Bar bawah hanya di Beranda versi HP | Sedang | test_home.py |
| TC-11 | Tombol WhatsApp ke wa.me | Tinggi | test_contact.py |
| TC-12 | Google Maps | Sedang | test_contact.py |
| TC-13 | Link footer valid | Sedang | test_navigation.py |
| TC-14 | Tidak geser ke samping, CSS termuat, judul tidak menempel di HP | Tinggi | test_layout.py |
| TC-15 | Gambar termuat dan punya alt | Tinggi | test_layout.py |
| TC-16 | Ubah isi di Sanity → tampil di website | Tinggi | Manual setelah Sanity tersambung |
| TC-17 | Detail berita | Sedang | test_content.py |
| TC-18 | Halaman 404 | Sedang | test_content.py |
| TC-19 | Fokus keyboard terlihat | Sedang | test_content.py |
| TC-20 | Judul dan deskripsi unik per halaman | Sedang | test_content.py |
| TC-21 | Tidak ada error console | Sedang | test_layout.py (Chrome) |

## Bug yang ditemukan QA

| Bug | Tingkat | Status |
| --- | --- | --- |
| Tombol "Daftar Santri Baru" di menu HP tidak terlihat (aturan CSS `header .b1` ikut menyembunyikannya; ada juga di prototipe) | Tinggi | Diperbaiki |
| Di HP, judul seperti "Sehari di pondok,dari fajar" menempel karena baris baru disembunyikan tanpa spasi (ada juga di prototipe) | Rendah | Diperbaiki |
