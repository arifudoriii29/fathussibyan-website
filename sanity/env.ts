// Project ID Sanity bukan rahasia; boleh ditulis di kode. Bisa ditimpa lewat variabel lingkungan.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "gnxh15yp";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);
