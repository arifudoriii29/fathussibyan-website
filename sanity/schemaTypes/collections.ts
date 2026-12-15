import { defineArrayMember, defineField, defineType } from "sanity";
import { foto } from "./fields";

export const berita = defineType({
  name: "berita",
  title: "Berita",
  type: "document",
  fields: [
    defineField({ name: "judul", title: "Judul", type: "string", validation: (r) => r.required().max(140) }),
    defineField({
      name: "slug",
      title: "Alamat halaman",
      description: "Tekan Generate setelah mengisi judul.",
      type: "slug",
      options: { source: "judul", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kategori",
      title: "Kategori",
      type: "string",
      options: { list: ["Kegiatan", "Prestasi", "Pengumuman"], layout: "radio" },
      initialValue: "Kegiatan",
    }),
    defineField({
      name: "tanggal",
      title: "Tanggal",
      type: "date",
      options: { dateFormat: "D MMM YYYY" },
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    foto("foto", "Foto utama"),
    defineField({ name: "ringkasan", title: "Ringkasan", description: "1–2 kalimat.", type: "text", rows: 2 }),
    defineField({
      name: "isi",
      title: "Isi berita",
      type: "array",
      of: [defineArrayMember({ type: "block" }), defineArrayMember({ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Keterangan foto", type: "string" }] })],
    }),
  ],
  orderings: [{ title: "Terbaru", name: "tanggalDesc", by: [{ field: "tanggal", direction: "desc" }] }],
  preview: { select: { title: "judul", subtitle: "tanggal", media: "foto" } },
});

export const galeri = defineType({
  name: "galeri",
  title: "Galeri",
  type: "document",
  fields: [
    defineField({ name: "judul", title: "Judul foto", type: "string", validation: (r) => r.required() }),
    defineField({ name: "kategori", title: "Kategori", type: "string", description: "Contoh: Kehidupan santri" }),
    { ...foto("foto", "Foto"), validation: (r) => r.required() },
    defineField({ name: "urutan", title: "Urutan", description: "Angka kecil tampil lebih dulu.", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Urutan", name: "urutanAsc", by: [{ field: "urutan", direction: "asc" }] }],
  preview: { select: { title: "judul", subtitle: "kategori", media: "foto" } },
});
