"""TC-14, TC-15, TC-21: tata letak responsif, gambar, dan error console."""
import pytest

from pages.site_pages import ALL_PAGES

IDS = [p[0] for p in ALL_PAGES]


@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=IDS)
def test_tc14_tidak_ada_geser_ke_samping(driver, base_url, label, page_cls):
    page = page_cls(driver, base_url).open()
    assert not page.has_horizontal_scroll()


@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=IDS)
def test_tc15_semua_gambar_termuat_dan_punya_alt(driver, base_url, label, page_cls):
    page = page_cls(driver, base_url).open()
    assert page.broken_images() == []
    assert page.images_without_alt_attr() == []


@pytest.mark.desktop
@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=IDS)
def test_tc21_tidak_ada_error_console(driver, base_url, label, page_cls):
    if driver.capabilities.get("browserName") != "chrome":
        pytest.skip("Log console hanya tersedia di Chrome")
    driver.get_log("browser")  # kosongkan log lama
    page_cls(driver, base_url).open()
    errors = [e["message"] for e in driver.get_log("browser") if e["level"] == "SEVERE"]
    assert errors == []


@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=IDS)
def test_tc14_stylesheet_termuat(driver, base_url, label, page_cls):
    """Regresi: halaman tanpa CSS tetap 'lulus' tes fungsi, jadi cek gaya dasar secara eksplisit."""
    page = page_cls(driver, base_url).open()
    bg = driver.execute_script("return getComputedStyle(document.querySelector('.top')).backgroundColor")
    assert bg == "rgb(0, 117, 173)", f"CSS tidak termuat (warna pita atas {bg})"
    font = driver.execute_script("return getComputedStyle(document.querySelector('h1')).fontFamily")
    assert "Newsreader" in font or "__" in font or "font-serif" in font.lower() or "Georgia" in font


@pytest.mark.mobile
@pytest.mark.parametrize("label,page_cls", ALL_PAGES, ids=IDS)
def test_tc14_judul_tidak_menempel_di_hp(driver, base_url, label, page_cls):
    """Regresi: <br> yang disembunyikan di HP tidak boleh membuat kata menempel ('pondok,dari')."""
    import re
    page = page_cls(driver, base_url).open()
    for h in page.all(("css selector", "h1, h2")):
        text = h.text.replace("\n", " ")
        assert not re.search(r"[,:.][A-Za-z]", text), f"Kata menempel: {text!r}"
