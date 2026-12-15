import Link from "next/link";
import type { ReactNode } from "react";
import { getSiteContent } from "@/lib/content";
import { daftarHref, isExternal, waLink } from "@/lib/site";
import { MobileMenu, NavLinks } from "./NavLinks";
import { SmartLink } from "./SmartLink";

export async function SiteChrome({ children }: { children: ReactNode }) {
  const { settings, psb } = await getSiteContent();
  const daftar = daftarHref(psb);
  const sosial = [
    ["Instagram", settings.instagram],
    ["YouTube", settings.youtube],
    ["Facebook", settings.facebook],
  ].filter(([, url]) => isExternal(url));

  return (
    <>
      <a className="skip" href="#konten">Lewati ke konten utama</a>
      <div className="top">
        <div className="w">
          <span className="y">{settings.infoAtas}</span>
          <span>{settings.pengumumanAtas}</span>
        </div>
      </div>
      <header>
        <div className="w">
          <Link className="brand" href="/">
            <img src={settings.logo.src} alt={settings.logo.alt || `Logo Pondok Pesantren ${settings.namaPondok}`} width={48} height={48} />
            <span>
              <small>PONDOK PESANTREN</small>
              <strong>{settings.namaPondok}</strong>
            </span>
          </Link>
          <NavLinks />
          <Link className="btn b1" href="/#psb" data-testid="header-psb">
            PSB {psb.tahunAjaran}
          </Link>
          <MobileMenu daftarHref={daftar} external={isExternal(daftar)} />
        </div>
      </header>

      <main id="konten">{children}</main>

      <footer>
        <div className="w">
          <div>
            <Link className="brand" href="/">
              <img src={settings.logo.src} alt="" width={48} height={48} />
              <span>
                <small>PONDOK PESANTREN</small>
                <strong>{settings.namaPondok}</strong>
              </span>
            </Link>
            <p className="addrf">{settings.alamat}</p>
            <a className="btn b3 wa" href={waLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer">
              Hubungi via WhatsApp
            </a>
          </div>
          <div>
            <h4>Profil</h4>
            <ul>
              <li><Link href="/profil#sejarah">Sejarah</Link></li>
              <li><Link href="/profil#visi-misi">Visi dan misi</Link></li>
              <li><Link href="/profil#sambutan">Pengasuh dan asatidz</Link></li>
              <li><Link href="/galeri">Fasilitas</Link></li>
            </ul>
          </div>
          <div>
            <h4>Pendidikan</h4>
            <ul>
              <li><Link href="/pendidikan">MTs</Link></li>
              <li><Link href="/pendidikan">MA</Link></li>
              <li><Link href="/pendidikan">Tahfidz</Link></li>
              <li><Link href="/pendidikan">Madrasah Diniyah</Link></li>
            </ul>
          </div>
          <div>
            <h4>Informasi</h4>
            <ul>
              <li><Link href="/#psb">PSB {psb.tahunAjaran}</Link></li>
              <li><Link href="/berita">Berita</Link></li>
              <li><Link href="/galeri">Galeri</Link></li>
              <li><Link href="/kontak">Kontak</Link></li>
            </ul>
          </div>
          <div className="copy">
            <span>© {new Date().getFullYear()} Yayasan Pondok Pesantren {settings.namaPondok}</span>
            {sosial.length > 0 && (
              <span>
                {sosial.map(([nama, url], i) => (
                  <span key={nama}>
                    {i > 0 && " · "}
                    <SmartLink href={url}>{nama}</SmartLink>
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
