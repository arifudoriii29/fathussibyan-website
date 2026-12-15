import { defineArrayMember, defineField } from "sanity";

export const foto = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Keterangan foto",
        description: "Jelaskan isi foto dalam satu kalimat. Dibacakan untuk pengunjung tunanetra dan membantu Google.",
        type: "string",
      }),
    ],
  });

export const teks = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "string" });

export const paragraf = (name: string, title: string, description?: string, rows = 4) =>
  defineField({ name, title, description, type: "text", rows });

/** Daftar kartu berisi judul + deskripsi. */
export const daftarKartu = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "kartu",
        fields: [
          defineField({ name: "judul", title: "Judul", type: "string", validation: (r) => r.required() }),
          defineField({ name: "deskripsi", title: "Deskripsi", type: "text", rows: 3 }),
        ],
        preview: { select: { title: "judul", subtitle: "deskripsi" } },
      }),
    ],
  });
