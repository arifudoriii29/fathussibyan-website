import type { Metadata } from "next";
import { Cards, Life, PageHead } from "@/components/sections";
import { getSiteContent } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Kehidupan Santri",
  description: "Jadwal harian dan keseharian santri Pondok Pesantren Fathussibyan dari fajar hingga malam.",
};

export default async function KehidupanPage() {
  const { kehidupan: k } = await getSiteContent();
  return (
    <>
      <PageHead dark label="Kehidupan santri" title={<>Dari fajar{" "}<br />hingga malam.</>} lead={k.deskripsi} />
      <Life k={k} label="Kehidupan santri" title="Jadwal harian santri" />
      <div className="w band">
        <h2 style={{ marginBottom: 28 }}>Ibadah, belajar, dan kebersamaan</h2>
        <Cards items={k.kartu} />
      </div>
    </>
  );
}
