import type { MetadataRoute } from "next";
import { getBerita } from "@/lib/content";
import { NAV, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const berita = await getBerita();
  return [
    ...NAV.map((n) => ({ url: `${SITE_URL}${n.href === "/" ? "" : n.href}` })),
    ...berita.map((b) => ({ url: `${SITE_URL}/berita/${b.slug}`, lastModified: b.tanggal })),
  ];
}
