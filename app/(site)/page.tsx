import Link from "next/link";
import { NewsGrid, Life, Programs, PsbSection, Sambutan, Stats } from "@/components/sections";
import { SmartLink } from "@/components/SmartLink";
import { getBerita, getSiteContent } from "@/lib/content";
import { daftarHref, waLink } from "@/lib/site";

export const revalidate = 60;

export default async function Beranda() {
  const [c, berita] = await Promise.all([getSiteContent(), getBerita()]);
  const { beranda: b, psb, settings } = c;
  const daftar = daftarHref(psb);
  return (
    <div className="home-on">
      <div className="w hero band" style={{ paddingTop: "clamp(36px,4vw,48px)" }}>
        <div className="split">
          <div>
            <div className="ov">{b.heroLabel}</div>
            <h1>
              {b.heroJudul}
              {" "}<br />
              <em>{b.heroJudulMiring}</em>
            </h1>
            <p className="lead">{b.heroDeskripsi}</p>
            <div className="cta">
              <SmartLink className="btn b1" href={daftar} data-testid="daftar">
                Daftar Santri Baru
              </SmartLink>
              <Link className="btn b2" href="/profil">Kenali Pondok</Link>
            </div>
          </div>
          <figure className="fig" style={{ margin: 0 }}>
            <img src={b.heroFoto.src} alt={b.heroFoto.alt || "Suasana pondok"} />
            {b.kutipanArab && (
              <figcaption className="qt">
                <div className="ar" lang="ar">{b.kutipanArab}</div>
                <p>{b.kutipanArti}</p>
              </figcaption>
            )}
          </figure>
        </div>
        <Stats items={b.statistik} style={{ marginTop: "clamp(48px,6vw,64px)" }} />
      </div>

      <div className="w band" style={{ paddingTop: "clamp(8px,2vw,24px)" }}>
        <Sambutan b={b} withLink />
      </div>

      <div className="soft band">
        <div className="w">
          <div className="sh">
            <div>
              <div className="ov">Jenjang pendidikan</div>
              <h2>Empat jalur, satu tujuan:{" "}<br />ilmu yang diamalkan.</h2>
            </div>
            <p className="lead">{c.pendidikan.pengantarJenjang}</p>
          </div>
          <Programs items={c.pendidikan.jenjang} />
        </div>
      </div>

      <Life k={c.kehidupan} label="Kehidupan santri" title={<>Sehari di pondok,{" "}<br />dari fajar hingga malam.</>} />

      <PsbSection psb={psb} settings={settings} />

      <div className="divide">
        <div className="w band">
          <div className="sh">
            <div>
              <div className="ov">Kabar pondok</div>
              <h2>Berita dan kegiatan terbaru</h2>
            </div>
            <Link className="lk" href="/berita">Semua berita</Link>
          </div>
          <NewsGrid items={berita.slice(0, 3)} />
        </div>
      </div>

      <div className="bar">
        <a className="btn b2" href={waLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <SmartLink className="btn b1" href={daftar} data-testid="daftar">Daftar Sekarang</SmartLink>
      </div>
    </div>
  );
}
