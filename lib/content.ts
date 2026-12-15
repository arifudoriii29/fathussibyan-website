import "server-only";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";
import { defaultBerita, defaultContent, defaultGaleri } from "./defaults";
import type { Berita, FotoGaleri, SiteContent } from "./types";

/** Berapa detik sampai perubahan di panel admin muncul di website. */
export const REVALIDATE_SECONDS = 60;

const client = sanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" })
  : null;

const IMG = `{"src": asset->url, "alt": coalesce(alt, "")}`;

const siteQuery = `{
  "settings": *[_id == "siteSettings"][0]{..., "logo": logo${IMG}},
  "beranda": *[_id == "beranda"][0]{..., "heroFoto": heroFoto${IMG}, "sambutanFoto": sambutanFoto${IMG}},
  "profil": *[_id == "profil"][0]{..., "foto": foto${IMG}},
  "pendidikan": *[_id == "pendidikan"][0],
  "kehidupan": *[_id == "kehidupan"][0]{..., "foto": foto${IMG}},
  "psb": *[_id == "psb"][0]{..., "brosurUrl": brosur.asset->url},
  "kontak": *[_id == "kontak"][0]{..., "foto": foto${IMG}}
}`;

const beritaFields = `{"slug": slug.current, judul, kategori, tanggal, "foto": foto${IMG}, ringkasan, isi}`;
const beritaQuery = `*[_type == "berita" && defined(slug.current)] | order(tanggal desc) ${beritaFields}`;
const galeriQuery = `*[_type == "galeri" && defined(foto.asset)] | order(urutan asc, _createdAt desc){judul, kategori, "foto": foto${IMG}}`;

function isEmpty(v: unknown): boolean {
  return (
    v === null ||
    v === undefined ||
    (typeof v === "string" && v.trim() === "") ||
    (Array.isArray(v) && v.length === 0)
  );
}

/**
 * Gabungkan isi dari Sanity di atas isi contoh. Kolom yang belum diisi pengurus
 * tetap memakai isi contoh, sehingga website tidak pernah tampil kosong.
 */
export function mergeContent<T>(base: T, override: unknown): T {
  if (isEmpty(override)) return base;
  if (Array.isArray(base)) return override as T;
  if (base && typeof base === "object" && override && typeof override === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const key of Object.keys(base as object)) {
      out[key] = mergeContent((base as Record<string, unknown>)[key], (override as Record<string, unknown>)[key]);
    }
    return out as T;
  }
  return override as T;
}

async function fetchSafe<T>(query: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: REVALIDATE_SECONDS } });
  } catch (err) {
    console.error("[sanity] gagal mengambil konten, memakai isi contoh:", err);
    return null;
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  const data = await fetchSafe<Partial<SiteContent>>(siteQuery);
  return mergeContent(defaultContent, data);
}

function withImgFallback<T extends { foto: { src: string; alt: string } }>(item: T, fallback: string): T {
  return item.foto?.src ? item : { ...item, foto: { src: fallback, alt: "" } };
}

export async function getBerita(): Promise<Berita[]> {
  const data = await fetchSafe<Berita[]>(beritaQuery);
  if (!data || data.length === 0) return defaultBerita;
  return data.map((b) => withImgFallback(b, "/img/masjid.webp"));
}

export async function getBeritaBySlug(slug: string): Promise<Berita | null> {
  const list = await getBerita();
  return list.find((b) => b.slug === slug) ?? null;
}

export async function getGaleri(): Promise<FotoGaleri[]> {
  const data = await fetchSafe<FotoGaleri[]>(galeriQuery);
  return data && data.length > 0 ? data : defaultGaleri;
}
