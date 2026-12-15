import type { Metadata, Viewport } from "next";
import { Amiri, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { getSiteContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const arabic = Amiri({ subsets: ["arabic"], weight: "400", variable: "--font-arabic", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent();
  const nama = `Pondok Pesantren ${settings.namaPondok}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: nama, template: `%s · ${nama}` },
    description: settings.seoDeskripsi,
    icons: { icon: "/img/logo-256.png" },
    openGraph: { type: "website", locale: "id_ID", siteName: nama, images: ["/img/masjid.webp"] },
  };
}

export const viewport: Viewport = { themeColor: "#0075ad", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
