import type { Metadata } from "next";
import { NewsGrid, PageHead } from "@/components/sections";
import { getBerita } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Berita",
  description: "Kegiatan, prestasi santri, dan pengumuman untuk wali santri Pondok Pesantren Fathussibyan.",
};

export default async function BeritaPage() {
  const berita = await getBerita();
  return (
    <>
      <PageHead
        label="Berita dan pengumuman"
        title="Kabar dari pondok."
        lead="Ikuti kegiatan, prestasi santri, dan pengumuman untuk wali santri Pondok Pesantren Fathussibyan."
      />
      <div className="w band">
        <div className="ov" style={{ marginBottom: 4 }}>Kabar pondok</div>
        <h2 style={{ marginBottom: 40 }}>Berita terbaru</h2>
        <NewsGrid items={berita} />
      </div>
    </>
  );
}
