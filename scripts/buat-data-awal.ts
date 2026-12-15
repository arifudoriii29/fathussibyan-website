/**
 * Membuat file data-awal.ndjson dari isi contoh website, untuk diimpor ke Sanity:
 *   node scripts/buat-data-awal.ts
 *   npx sanity dataset import data-awal.ndjson production --replace
 */
import { writeFileSync } from "node:fs";
import { defaultBerita, defaultContent, defaultGaleri } from "../lib/defaults.ts";

let n = 0;
const key = () => `k${(++n).toString(36)}`;

function img(o: { src: string; alt: string }) {
  return { _type: "image", _sanityAsset: `image@file://./public${o.src}`, alt: o.alt };
}

function convert(v: unknown): unknown {
  if (Array.isArray(v)) return v.map((x) => (x && typeof x === "object" ? { _key: key(), ...(convert(x) as object) } : x));
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    if (typeof o.src === "string" && "alt" in o) return img(o as { src: string; alt: string });
    return Object.fromEntries(Object.entries(o).filter(([, x]) => x !== "").map(([k, x]) => [k, convert(x)]));
  }
  return v;
}

const typeOf: Record<string, string> = { settings: "siteSettings" };
const docs: object[] = [];
for (const [name, value] of Object.entries(defaultContent)) {
  const t = typeOf[name] ?? name;
  const { brosurUrl: _b, ...rest } = value as Record<string, unknown>;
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
    isi: [{ _type: "block", _key: key(), style: "normal", markDefs: [], children: [{ _type: "span", _key: key(), text: String(b.isi), marks: [] }] }],
  });
}
defaultGaleri.forEach((g, i) =>
  docs.push({ _id: `galeri-${i + 1}`, _type: "galeri", judul: g.judul, kategori: g.kategori, foto: img(g.foto), urutan: (i + 1) * 10 }),
);

writeFileSync("data-awal.ndjson", docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`data-awal.ndjson dibuat (${docs.length} dokumen)`);
