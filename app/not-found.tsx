import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
      <div className="phead">
        <div className="w">
          <div>
            <div className="ov">Halaman tidak ditemukan</div>
            <h1>Maaf, halaman ini tidak ada.</h1>
            <p className="lead" style={{ marginTop: 28 }}>Alamat mungkin salah ketik atau halaman sudah dipindahkan.</p>
            <p style={{ marginTop: 28 }}><Link className="btn b1" href="/">Kembali ke Beranda</Link></p>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
