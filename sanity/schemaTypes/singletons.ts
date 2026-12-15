import { defineArrayMember, defineField, defineType } from "sanity";
import { daftarKartu, foto, paragraf, teks } from "./fields";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Pengaturan umum",
  type: "document",
  fields: [
    teks("namaPondok", "Nama pondok", "Tanpa kata 'Pondok Pesantren'. Contoh: Fathussibyan"),
    foto("logo", "Logo"),
    teks("tahunBerdiri", "Tahun berdiri"),
    teks("infoAtas", "Teks pita biru paling atas (kiri)", "Contoh: Terakreditasi A · Berdiri sejak 1987 · Kabupaten Serang, Banten"),
    teks("pengumumanAtas", "Pengumuman pita biru (kanan)", "Contoh: Gelombang 1 PSB dibuka hingga 28 Februari 2027"),
    paragraf("alamat", "Alamat lengkap", undefined, 2),
    defineField({ name: "mapsUrl", title: "Link Google Maps", type: "url" }),
    teks("whatsapp", "Nomor WhatsApp pondok", "Contoh: 0812-3456-7890"),
    teks("teleponPanitia", "Nomor panitia PSB"),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "instagram", title: "Link Instagram", type: "url" }),
    defineField({ name: "youtube", title: "Link YouTube", type: "url" }),
    defineField({ name: "facebook", title: "Link Facebook", type: "url" }),
    paragraf("seoDeskripsi", "Deskripsi untuk Google", "1–2 kalimat yang muncul di hasil pencarian Google.", 2),
  ],
  preview: { prepare: () => ({ title: "Pengaturan umum" }) },
});

export const beranda = defineType({
  name: "beranda",
  title: "Beranda",
  type: "document",
  groups: [
    { name: "hero", title: "Bagian atas", default: true },
    { name: "angka", title: "Angka" },
    { name: "sambutan", title: "Sambutan pengasuh" },
  ],
  fields: [
    { ...teks("heroLabel", "Label kecil di atas judul"), group: "hero" },
    { ...teks("heroJudul", "Judul baris 1", "Contoh: Menuntun ilmu,"), group: "hero" },
    { ...teks("heroJudulMiring", "Judul baris 2 (miring, biru)", "Contoh: menempa adab."), group: "hero" },
    { ...paragraf("heroDeskripsi", "Paragraf pembuka"), group: "hero" },
    { ...foto("heroFoto", "Foto utama"), group: "hero" },
    { ...teks("kutipanArab", "Kutipan bahasa Arab"), group: "hero" },
    { ...teks("kutipanArti", "Arti kutipan"), group: "hero" },
    defineField({
      name: "statistik",
      title: "Angka pondok",
      description: "Disarankan 4 angka.",
      type: "array",
      group: "angka",
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "angka",
          fields: [
            defineField({ name: "angka", title: "Angka", type: "string", description: "Contoh: 1.200+" }),
            defineField({ name: "label", title: "Keterangan", type: "string", description: "Contoh: Santri aktif putra & putri" }),
          ],
          preview: { select: { title: "angka", subtitle: "label" } },
        }),
      ],
    }),
    { ...paragraf("sambutanTeks", "Isi sambutan", "Tanpa tanda kutip."), group: "sambutan" },
    { ...teks("sambutanNama", "Nama pengasuh"), group: "sambutan" },
    { ...teks("sambutanJabatan", "Jabatan"), group: "sambutan" },
    { ...foto("sambutanFoto", "Foto pengasuh"), group: "sambutan" },
  ],
  preview: { prepare: () => ({ title: "Beranda" }) },
});

export const profil = defineType({
  name: "profil",
  title: "Profil",
  type: "document",
  fields: [
    paragraf("deskripsi", "Paragraf pembuka", undefined, 3),
    foto("foto", "Foto halaman profil"),
    paragraf("sejarah", "Sejarah pondok", "Kosongkan bila belum siap; bagian ini tidak akan tampil.", 8),
    paragraf("visi", "Visi", undefined, 2),
    paragraf("misi", "Misi", "Satu misi per baris.", 6),
    daftarKartu("kartu", "Kartu nilai pondok", "Disarankan 3 kartu."),
  ],
  preview: { prepare: () => ({ title: "Profil" }) },
});

export const pendidikan = defineType({
  name: "pendidikan",
  title: "Pendidikan",
  type: "document",
  fields: [
    paragraf("deskripsi", "Paragraf pembuka", undefined, 3),
    paragraf("pengantarJenjang", "Pengantar jenjang pendidikan", undefined, 3),
    daftarKartu("jenjang", "Jenjang dan program", "Disarankan 4 jenjang. Tampil juga di Beranda."),
    daftarKartu("caraBelajar", "Bagaimana santri belajar", "Disarankan 3 kartu."),
  ],
  preview: { prepare: () => ({ title: "Pendidikan" }) },
});

export const kehidupan = defineType({
  name: "kehidupan",
  title: "Kehidupan Santri",
  type: "document",
  fields: [
    paragraf("deskripsi", "Paragraf pembuka", undefined, 3),
    foto("foto", "Foto kegiatan santri"),
    defineField({
      name: "jadwal",
      title: "Jadwal harian",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "jadwal",
          fields: [
            defineField({ name: "jam", title: "Jam", type: "string", description: "Contoh: 03.45" }),
            defineField({ name: "kegiatan", title: "Kegiatan", type: "string" }),
          ],
          preview: { select: { title: "jam", subtitle: "kegiatan" } },
        }),
      ],
    }),
    daftarKartu("kartu", "Kartu keseharian", "Disarankan 3 kartu."),
  ],
  preview: { prepare: () => ({ title: "Kehidupan Santri" }) },
});

export const psb = defineType({
  name: "psb",
  title: "Pendaftaran (PSB)",
  type: "document",
  fields: [
    teks("tahunAjaran", "Tahun ajaran", "Contoh: 2027/2028"),
    defineField({
      name: "googleFormUrl",
      title: "Link Google Form pendaftaran",
      description: "Semua tombol Daftar membuka link ini. Jika kosong, tombol Daftar mengarah ke halaman Kontak.",
      type: "url",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    defineField({ name: "brosur", title: "Brosur PDF", type: "file", options: { accept: "application/pdf" } }),
    daftarKartu("langkah", "Langkah pendaftaran", "Disarankan 4 langkah."),
    defineField({
      name: "gelombang",
      title: "Gelombang pendaftaran",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "gelombang",
          fields: [
            defineField({ name: "nama", title: "Nama", type: "string", description: "Contoh: Gelombang 1" }),
            defineField({ name: "tanggal", title: "Tanggal", type: "string", description: "Contoh: 1 Des 2026 – 28 Feb 2027" }),
          ],
          preview: { select: { title: "nama", subtitle: "tanggal" } },
        }),
      ],
    }),
    teks("kuota", "Kuota", "Contoh: 240 santri putra & putri"),
  ],
  preview: { prepare: () => ({ title: "Pendaftaran (PSB)" }) },
});

export const kontak = defineType({
  name: "kontak",
  title: "Kontak",
  type: "document",
  fields: [
    paragraf("deskripsi", "Paragraf pembuka", undefined, 2),
    foto("foto", "Foto lingkungan pondok"),
    daftarKartu("kartu", "Kartu informasi", "Disarankan 2 kartu."),
  ],
  preview: { prepare: () => ({ title: "Kontak" }) },
});
