import type { Metadata } from "next";
import { PageHead } from "@/components/sections";
import { getGaleri } from "@/lib/content";
import { defaultGaleri } from "@/lib/defaults";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Galeri",
  description: "Foto suasana belajar, kegiatan santri, dan lingkungan Pondok Pesantren Fathussibyan.",
};

export default async function GaleriPage() {
  const galeri = await getGaleri();
  const contoh = galeri === defaultGaleri;
  return (
    <>
      <PageHead dark label="Galeri pondok" title="Suasana dan kegiatan." lead="Lihat suasana belajar, kegiatan santri, dan lingkungan pondok." />
      <div className="w band">
        <div className="gal" id="gal">
          {galeri.map((g, i) => (
            <figure key={i} className={i % 3 === 0 ? "big" : "sm"}>
              <img src={g.foto.src} alt={g.foto.alt || g.judul} loading={i > 2 ? "lazy" : undefined} />
              <figcaption>
                <small>{String(i + 1).padStart(2, "0")} / {g.kategori}</small>
                <b>{g.judul}</b>
              </figcaption>
            </figure>
          ))}
        </div>
        {contoh && <p className="cap" style={{ marginTop: 40 }}>Foto ilustrasi. Akan diganti dengan dokumentasi asli pondok.</p>}
      </div>
    </>
  );
}
