// Isi contoh dari prototipe yang disetujui. Dipakai sampai pengurus mengisi panel admin.
import type { Berita, FotoGaleri, SiteContent } from "./types";

const masjid = { src: "/img/masjid.webp", alt: "Masjid pondok di pagi hari" };
const quran = { src: "/img/quran.webp", alt: "Mushaf Al-Qur'an di atas rehal" };
const santri = { src: "/img/santri.webp", alt: "Santri berjalan di selasar" };

export const defaultContent: SiteContent = {
  settings: {
    namaPondok: "Fathussibyan",
    infoAtas: "Terakreditasi A · Berdiri sejak 1987 · Kabupaten Serang, Banten",
    pengumumanAtas: "Gelombang 1 PSB 2027/2028 dibuka hingga 28 Februari 2027",
    alamat: "Kampung Cibawang, Desa Kubang Baros, Kecamatan Cinangka, Kabupaten Serang, Banten",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kubang+Baros+Cinangka+Serang+Banten",
    whatsapp: "0812-0000-0000",
    teleponPanitia: "0812-0000-0000",
    email: "",
    instagram: "",
    youtube: "",
    facebook: "",
    logo: { src: "/img/logo-256.png", alt: "Logo Pondok Pesantren Fathussibyan" },
    tahunBerdiri: "1987",
    seoDeskripsi:
      "Pondok Pesantren Fathussibyan di Cinangka, Serang, Banten: pendidikan kitab kuning, tahfidz Al-Qur'an, MTs dan MA untuk santri putra dan putri.",
  },
  beranda: {
    heroLabel: "Pesantren salaf & modern · sejak 1987",
    heroJudul: "Menuntun ilmu,",
    heroJudulMiring: "menempa adab.",
    heroDeskripsi:
      "Pondok Pesantren Fathussibyan mendidik santri putra dan putri dengan perpaduan kitab kuning, tahfidz Al-Qur'an, dan pendidikan formal yang diakui negara. Agar kelak mereka berilmu, berakhlak, dan bermanfaat bagi masyarakat.",
    heroFoto: masjid,
    kutipanArab: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",
    kutipanArti: "\"Menuntut ilmu itu wajib bagi setiap muslim.\" — HR. Ibnu Majah",
    statistik: [
      { angka: "1.200+", label: "Santri aktif putra & putri" },
      { angka: "86", label: "Asatidz dan ustadzah" },
      { angka: "37", label: "Tahun mendidik umat" },
      { angka: "312", label: "Hafidz 30 juz sejak 2005" },
    ],
    sambutanTeks:
      "Pesantren bukan sekadar tempat belajar. Di sinilah anak-anak kita belajar hidup: bangun sebelum fajar, mengalah pada sesama, dan mencintai ilmu karena Allah.",
    sambutanNama: "KH. Ahmad Fulan, Lc.",
    sambutanJabatan: "Pengasuh Pondok Pesantren Fathussibyan",
    sambutanFoto: quran,
  },
  profil: {
    deskripsi:
      "Kenali Pondok Pesantren Fathussibyan: pendidikan kitab kuning, tahfidz Al-Qur'an, dan sekolah formal dalam satu lingkungan belajar.",
    foto: { src: "/img/masjid.webp", alt: "Masjid pondok" },
    sejarah: "",
    visi: "",
    misi: "",
    kartu: [
      { judul: "Ilmu agama", deskripsi: "Kitab kuning dan Al-Qur'an menjadi bagian dari kegiatan belajar santri." },
      { judul: "Pendidikan formal", deskripsi: "Santri mengikuti pendidikan formal di jenjang MTs atau MA." },
      { judul: "Adab sehari-hari", deskripsi: "Ibadah berjamaah dan kehidupan bersama membantu santri membangun kebiasaan baik." },
    ],
  },
  pendidikan: {
    deskripsi:
      "Kenali jenjang pendidikan formal, kajian kitab kuning, dan program tahfidz di Pondok Pesantren Fathussibyan.",
    pengantarJenjang:
      "Setiap santri mengikuti pendidikan formal di pagi hari dan madrasah diniyah di sore hari. Program tahfidz bersifat pilihan dengan target hafalan yang terukur.",
    jenjang: [
      { judul: "Madrasah Tsanawiyah", deskripsi: "Setara SMP. Kurikulum Kemenag dipadu kitab dasar: Jurumiyah, Safinah, dan Ta'lim Muta'allim." },
      { judul: "Madrasah Aliyah", deskripsi: "Setara SMA dengan peminatan IPA, IPS, dan Keagamaan. Lulusan siap kuliah di dalam dan luar negeri." },
      { judul: "Tahfidz Al-Qur'an", deskripsi: "Program hafalan 30 juz dengan sanad bersambung, setoran harian, dan ujian tasmi' per lima juz." },
      { judul: "Madrasah Diniyah", deskripsi: "Kajian kitab kuning bertingkat dari Ula hingga Ulya: nahwu, sharaf, fiqih, tafsir, dan hadits." },
    ],
    caraBelajar: [
      { judul: "Pagi · Sekolah formal", deskripsi: "Pembelajaran formal berlangsung pada pagi hari di jenjang MTs atau MA." },
      { judul: "Sore · Madrasah diniyah", deskripsi: "Santri mengikuti kajian kitab kuning sesuai tingkat pembelajaran." },
      { judul: "Pilihan · Tahfidz", deskripsi: "Program hafalan memiliki target terukur, setoran harian, dan ujian tasmi'." },
    ],
  },
  kehidupan: {
    deskripsi: "Ikuti ritme keseharian santri: ibadah berjamaah, sekolah, kajian, dan belajar bersama.",
    foto: santri,
    jadwal: [
      { jam: "03.45", kegiatan: "Qiyamul lail dan Subuh berjamaah" },
      { jam: "07.00", kegiatan: "Sekolah formal MTs / MA" },
      { jam: "13.30", kegiatan: "Madrasah Diniyah" },
      { jam: "16.00", kegiatan: "Olahraga dan ekstrakurikuler" },
      { jam: "18.00", kegiatan: "Mengaji Al-Qur'an ba'da Maghrib" },
      { jam: "20.00", kegiatan: "Belajar malam bersama musyrif" },
    ],
    kartu: [
      { judul: "Ibadah berjamaah", deskripsi: "Hari dimulai dengan qiyamul lail dan Subuh berjamaah, lalu mengaji kembali selepas Maghrib." },
      { judul: "Belajar terarah", deskripsi: "Sekolah formal, madrasah diniyah, dan belajar malam bersama musyrif membentuk ritme belajar." },
      { judul: "Di luar kelas", deskripsi: "Olahraga dan kegiatan ekstrakurikuler mengisi waktu sore." },
    ],
  },
  psb: {
    tahunAjaran: "2027/2028",
    googleFormUrl: "",
    brosurUrl: "",
    langkah: [
      { judul: "Isi formulir online", deskripsi: "Data calon santri dan wali, sekitar 10 menit." },
      { judul: "Unggah berkas", deskripsi: "Akta kelahiran, KK, rapor terakhir, dan pas foto." },
      { judul: "Tes dan wawancara", deskripsi: "Baca Al-Qur'an, tes dasar, dan wawancara wali." },
      { judul: "Pengumuman", deskripsi: "Hasil dikirim lewat WhatsApp dan bisa dicek di website." },
    ],
    gelombang: [
      { nama: "Gelombang 1", tanggal: "1 Des 2026 – 28 Feb 2027" },
      { nama: "Gelombang 2", tanggal: "1 Mar – 31 Mei 2027" },
    ],
    kuota: "240 santri putra & putri",
  },
  kontak: {
    deskripsi: "Temukan alamat Pondok Pesantren Fathussibyan di Cinangka, Kabupaten Serang, Banten.",
    foto: { src: "/img/masjid.webp", alt: "Lingkungan pondok" },
    kartu: [
      { judul: "Kunjungan ke pondok", deskripsi: "Gunakan alamat lengkap di atas ketika mencari lokasi tujuan di Cinangka, Kabupaten Serang." },
      { judul: "Penerimaan Santri Baru", deskripsi: "Lihat bagian PSB di beranda untuk jadwal pendaftaran, kuota, dan daftar berkas calon santri." },
    ],
  },
};

export const defaultBerita: Berita[] = [
  {
    slug: "khataman-alfiyah-ibnu-malik",
    judul: "Santri kelas akhir menyelesaikan khataman kitab Alfiyah Ibnu Malik",
    kategori: "Kegiatan",
    tanggal: "2026-12-12",
    foto: { src: "/img/santri.webp", alt: "" },
    ringkasan: "Santri kelas akhir merampungkan kajian Alfiyah Ibnu Malik.",
    isi: "Contoh berita. Pengurus dapat mengganti isi berita ini lewat panel admin.",
  },
  {
    slug: "juara-1-musabaqah-qiraatul-kutub",
    judul: "Tim santri Fathussibyan juara 1 Musabaqah Qira'atul Kutub tingkat provinsi",
    kategori: "Prestasi",
    tanggal: "2026-12-03",
    foto: { src: "/img/quran.webp", alt: "" },
    ringkasan: "Tim santri meraih juara pertama tingkat provinsi.",
    isi: "Contoh berita. Pengurus dapat mengganti isi berita ini lewat panel admin.",
  },
  {
    slug: "jadwal-kunjungan-wali-santri-libur-semester",
    judul: "Jadwal kunjungan wali santri dan libur akhir semester ganjil",
    kategori: "Pengumuman",
    tanggal: "2026-11-28",
    foto: { src: "/img/masjid.webp", alt: "" },
    ringkasan: "Informasi jadwal kunjungan dan libur semester ganjil.",
    isi: "Contoh berita. Pengurus dapat mengganti isi berita ini lewat panel admin.",
  },
];

export const defaultGaleri: FotoGaleri[] = [
  { judul: "Suasana masjid", kategori: "Lingkungan pondok", foto: { src: "/img/masjid.webp", alt: "Suasana masjid" } },
  { judul: "Keseharian santri", kategori: "Kehidupan santri", foto: { src: "/img/santri.webp", alt: "Keseharian santri" } },
  { judul: "Ruang untuk mengaji", kategori: "Pembelajaran", foto: { src: "/img/quran.webp", alt: "Ruang untuk mengaji" } },
];
