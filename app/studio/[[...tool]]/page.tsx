import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { sanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <main style={{ padding: 40, fontFamily: "system-ui", maxWidth: 640 }}>
        <h1>Panel admin belum disambungkan</h1>
        <p>Isi NEXT_PUBLIC_SANITY_PROJECT_ID di pengaturan Vercel, lalu deploy ulang. Lihat docs/PANDUAN-ADMIN.md.</p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
