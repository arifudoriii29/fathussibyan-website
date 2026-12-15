"use client";
import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes, singletonTypes } from "./sanity/schemaTypes";
import { DataAwalTool } from "./sanity/tools/DataAwal";

const singletons = new Set<string>(singletonTypes);

const judul: Record<string, string> = {
  siteSettings: "Pengaturan umum",
  beranda: "Beranda",
  profil: "Profil",
  pendidikan: "Pendidikan",
  kehidupan: "Kehidupan Santri",
  psb: "Pendaftaran (PSB)",
  kontak: "Kontak",
};

const structure: StructureResolver = (S) =>
  S.list()
    .title("Isi website")
    .items([
      ...singletonTypes.map((t) =>
        S.listItem().title(judul[t]).id(t).child(S.document().schemaType(t).documentId(t).title(judul[t])),
      ),
      S.divider(),
      S.documentTypeListItem("berita").title("Berita"),
      S.documentTypeListItem("galeri").title("Galeri"),
    ]);

export default defineConfig({
  name: "fathussibyan",
  title: "Admin Fathussibyan",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Halaman tunggal tidak bisa dibuat ganda dari tombol "Buat baru".
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      singletons.has(context.schemaType)
        ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : input,
  },
  plugins: [structureTool({ structure })],
  tools: (prev, { currentUser }) =>
    currentUser?.roles.some((r) => r.name === "administrator")
      ? [...prev, { name: "data-awal", title: "Data awal", component: DataAwalTool }]
      : prev,
  apiVersion,
});
