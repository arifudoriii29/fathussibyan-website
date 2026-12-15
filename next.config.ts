import type { NextConfig } from "next";

// Website dibuat sebagai file statis (output: "export") untuk Cloudflare Pages.
// Header keamanan ada di public/_headers. Isi baru dari Sanity muncul setelah
// build ulang otomatis lewat deploy hook (lihat README).
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
