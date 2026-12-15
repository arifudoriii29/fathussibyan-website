import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getBerita, getBeritaBySlug } from "@/lib/content";
import { formatTanggal } from "@/lib/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBerita()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = await getBeritaBySlug((await params).slug);
  if (!b) return { title: "Berita tidak ditemukan" };
  return { title: b.judul, description: b.ringkasan, openGraph: { images: [b.foto.src] } };
}

export default async function BeritaDetail({ params }: Props) {
  const b = await getBeritaBySlug((await params).slug);
  if (!b) notFound();
  return (
    <article className="w band" style={{ maxWidth: 960 }}>
      <Link className="lk back" href="/berita">Semua berita</Link>
      <div className="ov">
        {b.kategori} · <time dateTime={b.tanggal}>{formatTanggal(b.tanggal)}</time>
      </div>
      <h1 style={{ fontSize: "clamp(36px,4.5vw,60px)", marginBottom: 32 }}>{b.judul}</h1>
      <img className="article-hero" src={b.foto.src} alt={b.foto.alt} />
      <div className="prose">
        {typeof b.isi === "string" ? <p>{b.isi}</p> : <PortableText value={b.isi} />}
      </div>
    </article>
  );
}
