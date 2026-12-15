import type { Metadata } from "next";
import { Cards, PageHead, Programs } from "@/components/sections";
import { getSiteContent } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Pendidikan",
  description: "Jenjang MTs, MA, tahfidz Al-Qur'an, dan madrasah diniyah di Pondok Pesantren Fathussibyan.",
};

export default async function PendidikanPage() {
  const { pendidikan: p } = await getSiteContent();
  return (
    <>
      <PageHead label="Pendidikan" title={<>Empat jalur,{" "}<br />satu tujuan.</>} lead={p.deskripsi} />
      <div className="w band">
        <div className="sh">
          <div>
            <div className="ov">Jenjang pendidikan</div>
            <h2>Pilihan jenjang dan{" "}<br />program</h2>
          </div>
          <p className="lead">{p.pengantarJenjang}</p>
        </div>
        <Programs items={p.jenjang} />
      </div>
      <div className="soft band">
        <div className="w">
          <h2 style={{ marginBottom: 28 }}>Bagaimana santri belajar</h2>
          <Cards items={p.caraBelajar} />
        </div>
      </div>
    </>
  );
}
