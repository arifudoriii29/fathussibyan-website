/**
 * Cara cadangan (lewat terminal) untuk mengisi data awal Sanity.
 * Cara utama: buka /studio → menu "Data awal" → tombol "Isi data contoh".
 *   node scripts/buat-data-awal.ts
 *   npx sanity dataset import data-awal.ndjson production --missing
 */
import { writeFileSync } from "node:fs";
import { buildSeedDocs, mapImages } from "../lib/seed.ts";

const docs = await Promise.all(
  buildSeedDocs().map((d) =>
    mapImages(d, async (i) => ({ _type: "image", _sanityAsset: `image@file://./public${i.__src}`, alt: i.alt })),
  ),
);
writeFileSync("data-awal.ndjson", docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`data-awal.ndjson dibuat (${docs.length} dokumen)`);
