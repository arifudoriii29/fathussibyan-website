import { berita, galeri } from "./collections";
import { beranda, kehidupan, kontak, pendidikan, profil, psb, siteSettings } from "./singletons";

export const singletonTypes = ["siteSettings", "beranda", "profil", "pendidikan", "kehidupan", "psb", "kontak"] as const;
export const schemaTypes = [siteSettings, beranda, profil, pendidikan, kehidupan, psb, kontak, berita, galeri];
