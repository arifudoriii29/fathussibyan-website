import type { Metadata } from "next";
import { Cards, PageHead, Sambutan, Stats } from "@/components/sections";
import { getSiteContent } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Profil",
  description: "Sejarah, visi misi, sambutan pengasuh, dan nilai yang diajarkan di Pondok Pesantren Fathussibyan.",
};

export default async function ProfilPage() {
  const { profil, beranda } = await getSiteContent();
  return (
    <>
      <PageHead
        label="Profil pondok"
        title={<>Menuntun ilmu,{" "}<br />menempa adab.</>}
        lead={profil.deskripsi}
        aside={<img src={profil.foto.src} alt={profil.foto.alt || "Foto pondok"} style={{ aspectRatio: "340/221", borderRadius: 2 }} />}
      />
      <div className="w band"><Sambutan b={beranda} /></div>
      <div className="w" style={{ paddingBottom: "clamp(56px,6vw,64px)" }}><Stats items={beranda.statistik} /></div>
      {(profil.sejarah || profil.visi || profil.misi) && (
        <div className="w" style={{ paddingBottom: "clamp(56px,6vw,64px)" }}>
          {profil.sejarah && (
            <>
              <h2 id="sejarah" style={{ marginBottom: 20 }}>Sejarah</h2>
              <p className="text-block">{profil.sejarah}</p>
            </>
          )}
          {(profil.visi || profil.misi) && (
            <>
              <h2 id="visi-misi" style={{ marginBottom: 20 }}>Visi dan misi</h2>
              {profil.visi && <p className="text-block"><b>Visi:</b> {profil.visi}</p>}
              {profil.misi && <p className="text-block" style={{ marginTop: 16 }}><b>Misi:</b>{"\n"}{profil.misi}</p>}
            </>
          )}
        </div>
      )}
      <div className="soft band">
        <div className="w">
          <h2 style={{ marginBottom: 28 }}>Ilmu dan adab sehari-hari</h2>
          <Cards items={profil.kartu} />
        </div>
      </div>
    </>
  );
}
