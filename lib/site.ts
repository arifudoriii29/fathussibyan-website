import type { Psb } from "./types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fathussibyan-website.pages.dev").replace(/\/$/, "");

export const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/pendidikan", label: "Pendidikan" },
  { href: "/kehidupan-santri", label: "Kehidupan Santri" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
] as const;

/** Ubah 0812-xxxx menjadi tautan wa.me/62812xxxx. */
export function waLink(nomor: string): string {
  let digits = nomor.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  return digits ? `https://wa.me/${digits}` : "/kontak";
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Tombol Daftar mengarah ke Google Form. Jika link belum diisi, arahkan ke halaman kontak. */
export function daftarHref(psb: Psb): string {
  const url = psb.googleFormUrl.trim();
  return isExternal(url) ? url : "/kontak";
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
export function formatTanggal(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return "";
  return `${Number(m[3])} ${BULAN[Number(m[2]) - 1]} ${m[1]}`;
}
