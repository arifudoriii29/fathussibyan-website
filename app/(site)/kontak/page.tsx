import type { Metadata } from "next";
import { Cards, PageHead } from "@/components/sections";
import { getSiteContent } from "@/lib/content";
import { waLink } from "@/lib/site";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Kontak",
  description: "Alamat, peta, dan kontak WhatsApp Pondok Pesantren Fathussibyan di Cinangka, Serang, Banten.",
};

export default async function KontakPage() {
  const { kontak, settings } = await getSiteContent();
  return (
    <>
      <PageHead label="Kontak dan lokasi" title={<>Berkunjung ke{" "}<br />{settings.namaPondok}.</>} lead={kontak.deskripsi} />
      <div className="w band">
        <div className="split ct">
          <div className="addr">
            <div className="ov y" style={{ marginBottom: 12 }}>Alamat pondok</div>
            <h3>Pondok Pesantren {settings.namaPondok}</h3>
            <p>{settings.alamat}</p>
            <p style={{ marginTop: 16 }}>
              WhatsApp: {settings.whatsapp}
              {settings.email && <>{" "}<br />Email: <a href={`mailto:${settings.email}`}>{settings.email}</a></>}
            </p>
            <p style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn b3" href={settings.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="maps">Buka di Google Maps</a>
              <a className="btn b4" href={waLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" data-testid="wa">Chat WhatsApp</a>
            </p>
          </div>
          <div>
            <img src={kontak.foto.src} alt={kontak.foto.alt || "Lingkungan pondok"} />
            <p className="cap">Lingkungan pondok</p>
          </div>
        </div>
        <div style={{ marginTop: "clamp(28px,3vw,32px)" }}>
          <Cards items={kontak.kartu} n={2} numbered={false} />
        </div>
      </div>
    </>
  );
}
