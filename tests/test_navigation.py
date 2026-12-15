"""TC-02, TC-03, TC-04, TC-13: navigasi antarhalaman."""
import pytest

from pages.site_pages import ALL_PAGES, HomePage, ProfilPage

INNER = ALL_PAGES[1:]


@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=[p[0] for p in ALL_PAGES])
def test_tc02_halaman_terbuka_dengan_judul_benar(driver, base_url, label, page_cls):
    page = page_cls(driver, base_url).open()
    assert driver.title == page.expected_title
    assert page.find(page.H1).text.strip()


@pytest.mark.desktop
@pytest.mark.parametrize("label,page_cls", INNER, ids=[p[0] for p in INNER])
def test_tc02_menu_desktop_membuka_halaman(driver, base_url, label, page_cls):
    home = HomePage(driver, base_url).open()
    home.go_desktop(label)
    home.wait_for_path(page_cls.path)
    assert driver.title == page_cls(driver, base_url).expected_title


@pytest.mark.desktop
def test_menu_desktop_lengkap(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert home.desktop_nav_labels() == [label for label, _ in INNER]


@pytest.mark.parametrize("label,page_cls", INNER, ids=[p[0] for p in INNER])
def test_tc03_menu_aktif_ditandai(driver, base_url, viewport, label, page_cls):
    page = page_cls(driver, base_url).open()
    if viewport != "desktop":
        page.open_mobile_menu()
    assert page.active_labels() == [label]


def test_tc04_logo_kembali_ke_beranda(driver, base_url):
    page = ProfilPage(driver, base_url).open()
    page.click(page.LOGO)
    page.wait_for_path("/")


@pytest.mark.desktop
def test_tc13_link_footer_menuju_halaman_valid(driver, base_url):
    page = HomePage(driver, base_url).open()
    hrefs = {a.get_attribute("href") for a in page.all(page.FOOTER_LINKS)}
    assert len(hrefs) >= 8
    valid = {p.path for _, p in ALL_PAGES}
    for href in hrefs:
        path = href.replace(base_url, "").split("#")[0] or "/"
        assert path in valid, f"Link footer tidak dikenal: {href}"
