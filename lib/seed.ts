// Dokumen data awal untuk Sanity, dibuat dari isi contoh website.
// Gambar ditandai dengan __src; pemanggil menggantinya dengan aset Sanity.
import { defaultBerita, defaultContent, defaultGaleri } from "./defaults.ts";

export type SeedImage = { _type: "image"; __src: string; alt: string };
export type SeedDoc = { _id: string; _type: string; [key: string]: unknown };

export function buildSeedDocs(): SeedDoc[] {
  let n = 0;
  const key = () => `k${(++n).toString(36)}`;
  const img = (o: { src: string; alt: string }): SeedImage => ({ _type: "image", __src: o.src, alt: o.alt });

  const convert = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map((x) => (x && typeof x === "object" ? { _key: key(), ...(convert(x) as object) } : x));
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      if (typeof o.src === "string" && "alt" in o) return img(o as { src: string; alt: string });
      return Object.fromEntries(Object.entries(o).filter(([, x]) => x !== "").map(([k, x]) => [k, convert(x)]));
    }
    return v;
  };

  const typeOf: Record<string, string> = { settings: "siteSettings" };
  const docs: SeedDoc[] = [];
  for (const [name, value] of Object.entries(defaultContent)) {
    const t = typeOf[name] ?? name;
    const rest = { ...(value as Record<string, unknown>) };
    delete rest.brosurUrl;
    docs.push({ _id: t, _type: t, ...(convert(rest) as object) });
  }
  for (const b of defaultBerita) {
    docs.push({
      _id: `berita-${b.slug}`,
      _type: "berita",
      judul: b.judul,
      slug: { _type: "slug", current: b.slug },
      kategori: b.kategori,
      tanggal: b.tanggal,
      foto: img(b.foto),
      ringkasan: b.ringkasan,
      isi: [
        {
          _type: "block",
          _key: key(),
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: key(), text: String(b.isi), marks: [] }],
        },
      ],
    });
  }
  defaultGaleri.forEach((g, i) =>
    docs.push({ _id: `galeri-${i + 1}`, _type: "galeri", judul: g.judul, kategori: g.kategori, foto: img(g.foto), urutan: (i + 1) * 10 }),
  );
  return docs;
}

/** Ganti setiap gambar __src memakai fungsi pemetaan (async). */
export async function mapImages(v: unknown, fn: (img: SeedImage) => Promise<unknown>): Promise<unknown> {
  if (Array.isArray(v)) return Promise.all(v.map((x) => mapImages(x, fn)));
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    if (o._type === "image" && typeof o.__src === "string") return fn(o as SeedImage);
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(o)) out[k] = await mapImages(x, fn);
    return out;
  }
  return v;
}
