"use client";
import { useState } from "react";
import { Box, Button, Card, Stack, Text, Heading } from "@sanity/ui";
import { useClient } from "sanity";
import { apiVersion } from "../env";
import { buildSeedDocs, mapImages } from "../../lib/seed";

type Status = "siap" | "berjalan" | "selesai" | "gagal";

/**
 * Mengisi panel admin dengan isi contoh website, sekali klik.
 * Memakai createIfNotExists: isi yang sudah diubah pengurus tidak pernah ditimpa.
 */
export function DataAwalTool() {
  const client = useClient({ apiVersion });
  const [status, setStatus] = useState<Status>("siap");
  const [log, setLog] = useState<string[]>([]);
  const add = (s: string) => setLog((l) => [...l, s]);

  async function run() {
    setStatus("berjalan");
    setLog([]);
    try {
      const uploaded = new Map<string, string>();
      const docs = buildSeedDocs();
      const tx = client.transaction();
      for (const doc of docs) {
        const ready = await mapImages(doc, async (img) => {
          if (!uploaded.has(img.__src)) {
            const res = await fetch(img.__src);
            if (!res.ok) throw new Error(`Gagal mengambil ${img.__src}`);
            const asset = await client.assets.upload("image", await res.blob(), {
              filename: img.__src.split("/").pop(),
            });
            uploaded.set(img.__src, asset._id);
            add(`Foto diunggah: ${img.__src}`);
          }
          return { _type: "image", alt: img.alt, asset: { _type: "reference", _ref: uploaded.get(img.__src) } };
        });
        tx.createIfNotExists(ready as { _id: string; _type: string });
      }
      await tx.commit();
      add(`${docs.length} dokumen disiapkan. Dokumen yang sudah ada tidak diubah.`);
      setStatus("selesai");
    } catch (err) {
      add(`Gagal: ${err instanceof Error ? err.message : String(err)}`);
      setStatus("gagal");
    }
  }

  return (
    <Box padding={5} style={{ maxWidth: 720 }}>
      <Stack gap={4}>
        <Heading as="h1">Data awal</Heading>
        <Text muted>
          Tombol ini mengisi panel admin dengan isi contoh yang sekarang tampil di website (profil, angka, jadwal,
          PSB, 3 berita, 3 foto galeri). Cukup ditekan sekali. Isi yang sudah diubah pengurus tidak akan ditimpa.
        </Text>
        <Box>
          <Button
            text={status === "berjalan" ? "Sedang mengisi..." : "Isi data contoh"}
            tone="primary"
            disabled={status === "berjalan"}
            onClick={run}
          />
        </Box>
        {log.length > 0 && (
          <Card padding={3} radius={2} tone={status === "gagal" ? "critical" : status === "selesai" ? "positive" : "default"} border>
            <Stack gap={2}>
              {log.map((l, i) => (
                <Text key={i}>{l}</Text>
              ))}
            </Stack>
          </Card>
        )}
      </Stack>
    </Box>
  );
}
