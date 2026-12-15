# Website Pondok Pesantren Fathussibyan

Website informasi pondok: 7 halaman (Beranda, Profil, Pendidikan, Kehidupan Santri, Berita, Galeri, Kontak), detail berita, dan panel admin untuk pengurus. Pendaftaran santri baru diarahkan ke Google Form.

| Bagian | Teknologi | Biaya |
| --- | --- | --- |
| Website | Next.js 16 + TypeScript | Gratis |
| Panel admin (`/studio`) | Sanity Studio | Gratis (paket Free) |
| Hosting | Vercel (Hobby) | Gratis |
| Tes otomatis | Selenium + pytest (Page Object Model), GitHub Actions | Gratis |

Selama panel admin belum disambungkan, website memakai isi contoh di `lib/defaults.ts`. Setiap kolom yang belum diisi di admin juga memakai isi contoh, jadi website tidak pernah tampil kosong. Perubahan di admin muncul di website paling lama 60 detik setelah diterbitkan.

## Menjalankan di komputer

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_SANITY_PROJECT_ID bila sudah ada
npm run dev                  # http://localhost:3000, admin di /studio
```

## Menerbitkan (sekali saja)

1. **Sanity.** Daftar di [sanity.io](https://www.sanity.io) (gratis), buat project baru dengan dataset `production`, lalu catat *Project ID*.
2. **Izin akses (CORS).** Di [sanity.io/manage](https://www.sanity.io/manage) → project → API → CORS origins, tambahkan `http://localhost:3000` dan alamat Vercel (misal `https://fathussibyan.vercel.app`) dengan centang *Allow credentials*.
3. **Isi contoh ke admin.** `npx sanity login`, lalu
   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx npm run data-awal
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx npx sanity dataset import data-awal.ndjson production --replace
   ```
4. **Vercel.** Daftar di [vercel.com](https://vercel.com) dengan akun GitHub, *Add New → Project*, pilih repo ini. Di *Environment Variables* isi `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET=production`, dan `NEXT_PUBLIC_SITE_URL`. Tekan *Deploy*.
5. **Pengurus.** Undang pengurus di sanity.io/manage → Members (paket gratis cukup untuk beberapa pengurus). Mereka masuk lewat `https://<alamat-website>/studio`.

Domain sendiri (misal fathussibyan.com) bisa ditambahkan nanti di Vercel → Settings → Domains tanpa mengubah kode.

## Tes otomatis (QA)

Rencana uji dan 21 test case: [docs/TEST-PLAN.md](docs/TEST-PLAN.md).

```bash
python -m venv .venv && .venv/bin/pip install -r tests/requirements.txt
npm run build && npm start &
.venv/bin/pytest --base-url http://localhost:3000            # Chrome
.venv/bin/pytest --browser firefox                           # Firefox
.venv/bin/pytest --base-url https://fathussibyan.vercel.app  # uji website yang sudah terbit
```

Setiap tes berjalan di 3 ukuran layar (desktop 1440, tablet 820, HP 390). Tes gagal menyimpan screenshot di `tests/reports/`. Set `EXPECTED_GFORM_URL` agar tes memastikan semua tombol Daftar membuka link Google Form yang benar. GitHub Actions menjalankan semuanya di Chrome dan Firefox untuk setiap pull request.

## Struktur

```
app/(site)/          halaman website
app/studio/          panel admin Sanity
components/          header, footer, dan bagian halaman
lib/content.ts       ambil isi dari Sanity + gabung dengan isi contoh
lib/defaults.ts      isi contoh dari prototipe
sanity/schemaTypes/  kolom yang bisa diisi pengurus
tests/pages/         Page Object Model
tests/test_*.py      test case Selenium
```
