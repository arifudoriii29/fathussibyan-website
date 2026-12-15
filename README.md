# Website Pondok Pesantren Fathussibyan

Website informasi pondok: 7 halaman (Beranda, Profil, Pendidikan, Kehidupan Santri, Berita, Galeri, Kontak), detail berita, dan panel admin untuk pengurus. Pendaftaran santri baru diarahkan ke Google Form.

| Bagian | Teknologi | Biaya |
| --- | --- | --- |
| Website | Next.js 16 + TypeScript | Gratis |
| Panel admin (`/studio`) | Sanity Studio | Gratis (paket Free) |
| Hosting | Cloudflare Pages (file statis) | Gratis |
| Tes otomatis | Selenium + pytest (Page Object Model), GitHub Actions | Gratis |

Selama panel admin belum disambungkan, website memakai isi contoh di `lib/defaults.ts`. Setiap kolom yang belum diisi di admin juga memakai isi contoh, jadi website tidak pernah tampil kosong. Website berupa file statis. Setiap kali pengurus menekan Publish, Sanity memicu build ulang di Cloudflare Pages, dan isi baru tampil sekitar 2–3 menit kemudian.

## Menjalankan di komputer

```bash
npm install
npm run dev                  # http://localhost:3000, admin di /studio
```

## Menerbitkan (sekali saja)

Project Sanity: `gnxh15yp`, dataset `production` (sudah tertulis di `sanity/env.ts`).

1. **Cloudflare Pages.** Dashboard Cloudflare → *Workers & Pages* → *Create application* → tab/link *Pages* → *Import an existing Git repository* → pilih `fathussibyan-website` → *Begin setup*.
   - Project name: `fathussibyan-website` (alamat jadi `fathussibyan-website.pages.dev`)
   - Production branch: `main`
   - Framework preset: *Next.js (Static HTML Export)*
   - Build command: `npm run build` · Build output directory: `out`
   - Environment variables: `NODE_VERSION` = `22`, `NEXT_PUBLIC_SITE_URL` = `https://fathussibyan-website.pages.dev`
   - *Save and Deploy*.
2. **Dataset Sanity.** [sanity.io/manage](https://www.sanity.io/manage) → project → *Datasets*. Pastikan ada dataset `production` (visibility *Public*); buat bila belum ada.
3. **CORS.** sanity.io/manage → project → *API* → *CORS origins* → *Add CORS origin*: `https://fathussibyan-website.pages.dev`, centang *Allow credentials*. (Tambahkan juga `http://localhost:3000` untuk pengembangan.)
4. **Data awal.** Buka `https://fathussibyan-website.pages.dev/studio`, login, pilih menu *Data awal* di atas, tekan *Isi data contoh* sekali.
5. **Build ulang otomatis.**
   - Cloudflare: project Pages → *Settings* → *Builds* → *Deploy hooks* → *Add deploy hook* (nama `sanity`, branch `main`) → salin URL-nya.
   - Sanity: sanity.io/manage → project → *API* → *Webhooks* → *Create webhook*: URL = deploy hook tadi, Dataset `production`, Trigger on *Create, Update, Delete*, HTTP method `POST`. Simpan.
6. **Pengurus.** Undang di sanity.io/manage → *Members*. Mereka masuk lewat `https://fathussibyan-website.pages.dev/studio`.

Domain sendiri (misal fathussibyan.com) bisa ditambahkan nanti di Cloudflare Pages → *Custom domains* tanpa mengubah kode; tambahkan juga domain itu di CORS Sanity.

Cara cadangan mengisi data awal lewat terminal: `npm run data-awal` lalu `npx sanity dataset import data-awal.ndjson production --missing`.

## Tes otomatis (QA)

Rencana uji dan 21 test case: [docs/TEST-PLAN.md](docs/TEST-PLAN.md).

```bash
python -m venv .venv && .venv/bin/pip install -r tests/requirements.txt
npm run build && npm start &   # menyajikan folder out/ di port 3000
.venv/bin/pytest --base-url http://localhost:3000            # Chrome
.venv/bin/pytest --browser firefox                           # Firefox
.venv/bin/pytest --base-url https://fathussibyan-website.pages.dev   # uji website yang sudah terbit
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
