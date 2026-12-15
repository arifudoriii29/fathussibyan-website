import type { PortableTextBlock } from "@portabletext/react";

export type Img = { src: string; alt: string };
export type Pair = { judul: string; deskripsi: string };

export type Settings = {
  namaPondok: string;
  infoAtas: string;
  pengumumanAtas: string;
  alamat: string;
  mapsUrl: string;
  whatsapp: string;
  teleponPanitia: string;
  email: string;
  instagram: string;
  youtube: string;
  facebook: string;
  logo: Img;
  tahunBerdiri: string;
  seoDeskripsi: string;
};

export type Beranda = {
  heroLabel: string;
  heroJudul: string;
  heroJudulMiring: string;
  heroDeskripsi: string;
  heroFoto: Img;
  kutipanArab: string;
  kutipanArti: string;
  statistik: { angka: string; label: string }[];
  sambutanTeks: string;
  sambutanNama: string;
  sambutanJabatan: string;
  sambutanFoto: Img;
};

export type Profil = {
  deskripsi: string;
  foto: Img;
  sejarah: string;
  visi: string;
  misi: string;
  kartu: Pair[];
};

export type Pendidikan = {
  deskripsi: string;
  pengantarJenjang: string;
  jenjang: Pair[];
  caraBelajar: Pair[];
};

export type Kehidupan = {
  deskripsi: string;
  foto: Img;
  jadwal: { jam: string; kegiatan: string }[];
  kartu: Pair[];
};

export type Psb = {
  tahunAjaran: string;
  googleFormUrl: string;
  brosurUrl: string;
  langkah: Pair[];
  gelombang: { nama: string; tanggal: string }[];
  kuota: string;
};

export type Kontak = { deskripsi: string; foto: Img; kartu: Pair[] };

export type Berita = {
  slug: string;
  judul: string;
  kategori: string;
  tanggal: string; // YYYY-MM-DD
  foto: Img;
  ringkasan: string;
  isi: PortableTextBlock[] | string;
};

export type FotoGaleri = { judul: string; kategori: string; foto: Img };

export type SiteContent = {
  settings: Settings;
  beranda: Beranda;
  profil: Profil;
  pendidikan: Pendidikan;
  kehidupan: Kehidupan;
  psb: Psb;
  kontak: Kontak;
};
