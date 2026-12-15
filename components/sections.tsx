import Link from "next/link";
import type { ReactNode } from "react";
import type { Beranda, Berita, Kehidupan, Pair, Psb, Settings } from "@/lib/types";
import { daftarHref, formatTanggal, isExternal } from "@/lib/site";
import { SmartLink } from "./SmartLink";

export function PageHead({
  label,
  title,
  lead,
  dark,
  aside,
}: {
  label: string;
  title: ReactNode;
  lead: string;
  dark?: boolean;
  aside?: ReactNode;
}) {
  return (
    <div className={dark ? "phead dark" : "phead"}>
      <div className="w">
        <div>
          <div className="ov">{label}</div>
          <h1>{title}</h1>
          {aside && <p className="lead" style={{ marginTop: 28 }}>{lead}</p>}
        </div>
        {aside ?? <p className="lead">{lead}</p>}
      </div>
    </div>
  );
}

export function Stats({ items, style }: { items: Beranda["statistik"]; style?: React.CSSProperties }) {
  return (
    <div className="stats" style={style} data-testid="stats">
      {items.map((s, i) => (
        <div key={i}>
          <b>{s.angka}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Sambutan({ b, withLink }: { b: Beranda; withLink?: boolean }) {
  return (
    <div className="split say" id="sambutan">
      <img src={b.sambutanFoto.src} alt={b.sambutanFoto.alt || "Foto pengasuh pondok"} />
      <div>
        <div className="ov">Sambutan pengasuh</div>
        <blockquote>“{b.sambutanTeks}”</blockquote>
        <div className="who">
          <b>{b.sambutanNama}</b>
          <span>{b.sambutanJabatan}</span>
        </div>
        <div className="who-m">
          <img src={b.sambutanFoto.src} alt="" />
          <div>
            <b>{b.sambutanNama}</b>
            <span>Pengasuh pondok</span>
          </div>
        </div>
        {withLink && (
          <Link className="lk" href="/profil" style={{ marginTop: 20 }}>
            Baca sejarah dan visi misi pondok
          </Link>
        )}
      </div>
    </div>
  );
}

export function Programs({ items }: { items: Pair[] }) {
  return (
    <div className="cols" data-testid="jenjang">
      {items.map((p, i) => (
        <article className="rc" key={i}>
          <small>{String(i + 1).padStart(2, "0")}</small>
          <h3>{p.judul}</h3>
          <p>{p.deskripsi}</p>
          <Link className="lk" href="/pendidikan">Lihat kurikulum</Link>
        </article>
      ))}
    </div>
  );
}

export function Cards({ items, n = 3, numbered = true }: { items: Pair[]; n?: number; numbered?: boolean }) {
  return (
    <div className="cols" style={{ "--n": n } as React.CSSProperties}>
      {items.map((c, i) => (
        <article className="rc l" key={i}>
          {numbered && <small>{String(i + 1).padStart(2, "0")}</small>}
          <h3>{c.judul}</h3>
          <p>{c.deskripsi}</p>
        </article>
      ))}
    </div>
  );
}

export function Life({ k, label, title }: { k: Kehidupan; label: string; title: ReactNode }) {
  return (
    <div className="life">
      <img src={k.foto.src} alt={k.foto.alt || "Kegiatan santri"} />
      <div className="dark">
        <div className="ov">{label}</div>
        <h2>{title}</h2>
        <div className="sch" data-testid="jadwal">
          {k.jadwal.map((j, i) => (
            <div key={i}>
              <b>{j.jam}</b>
              <span>{j.kegiatan}</span>
            </div>
          ))}
        </div>
        <Link className="btn b4" href="/galeri">Lihat galeri kegiatan</Link>
      </div>
    </div>
  );
}

export function PsbSection({ psb, settings }: { psb: Psb; settings: Settings }) {
  const daftar = daftarHref(psb);
  return (
    <div className="w band psbw" id="psb">
      <div className="sh">
        <div>
          <div className="ov">Penerimaan santri baru</div>
          <h2>
            Pendaftaran tahun ajaran
            {" "}<br />
            <em>{psb.tahunAjaran}</em> telah dibuka.
          </h2>
        </div>
        <div className="cta">
          <SmartLink className="btn b1" href={daftar} data-testid="daftar">
            Daftar Online
          </SmartLink>
          {isExternal(psb.brosurUrl) && (
            <SmartLink className="btn b2" href={psb.brosurUrl}>
              Unduh Brosur PDF
            </SmartLink>
          )}
        </div>
      </div>
      <div className="steps" id="steps">
        {psb.langkah.map((s, i) => (
          <div className="st" key={i}>
            <i>{i + 1}</i>
            <small>LANGKAH {i + 1}</small>
            <h3>{s.judul}</h3>
            <p>{s.deskripsi}</p>
          </div>
        ))}
      </div>
      <div className="info" id="info">
        {psb.gelombang.map((g, i) => (
          <div key={i}>
            <small>{g.nama}</small>
            <b>{g.tanggal}</b>
          </div>
        ))}
        {psb.kuota && (
          <div>
            <small>Kuota</small>
            <b>{psb.kuota}</b>
          </div>
        )}
        <Link href="/kontak">Ada pertanyaan? Panitia PSB: {settings.teleponPanitia}</Link>
      </div>
    </div>
  );
}

export function NewsGrid({ items }: { items: Berita[] }) {
  if (items.length === 0) return <p className="empty">Belum ada berita.</p>;
  return (
    <div className="news" data-testid="berita">
      {items.map((n) => (
        <article className="nw" key={n.slug}>
          <Link href={`/berita/${n.slug}`}>
            <img src={n.foto.src} alt="" loading="lazy" />
            <small>
              {n.kategori} · {formatTanggal(n.tanggal)}
            </small>
            <h3>{n.judul}</h3>
          </Link>
        </article>
      ))}
    </div>
  );
}
