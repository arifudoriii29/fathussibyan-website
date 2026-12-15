"""TC-06, TC-07: semua tombol Daftar mengarah ke Google Form (atau ke Kontak bila link belum diisi).

Set EXPECTED_GFORM_URL ke link Google Form yang diisi di admin untuk menguji TC-06.
Tanpa variabel itu, tes memeriksa TC-07 (fallback ke /kontak).
"""
import os

from pages.site_pages import BasePage, HomePage

EXPECTED = os.getenv("EXPECTED_GFORM_URL", "").strip()


def _daftar_links(home: HomePage, viewport: str):
    links = [a for a in home.all(home.ALL_DAFTAR)]
    if viewport != "desktop":
        home.open_mobile_menu()
        links.append(home.find(BasePage.MOBILE_DAFTAR))
    return links


def test_tc06_tc07_semua_tombol_daftar_tujuan_sama(driver, base_url, viewport):
    home = HomePage(driver, base_url).open()
    links = _daftar_links(home, viewport)
    assert len(links) >= 3
    for a in links:
        href = a.get_attribute("href")
        if EXPECTED:
            assert href == EXPECTED, f"{a.text!r} → {href}"
            assert a.get_attribute("target") == "_blank"
            assert "noopener" in (a.get_attribute("rel") or "")
        else:
            assert href == base_url + "/kontak", f"{a.text!r} → {href}"


def test_tc06_tombol_daftar_terlihat_dan_bisa_diklik(driver, base_url):
    home = HomePage(driver, base_url).open()
    btn = home.visible(home.HERO_DAFTAR)
    assert btn.is_enabled()
    if not EXPECTED:
        home.click(btn)
        home.wait_for_path("/kontak")
