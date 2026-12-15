"""TC-11, TC-12: WhatsApp dan Google Maps."""
import re

from pages.site_pages import HomePage, KontakPage


def test_tc11_tombol_whatsapp_ke_wa_me(driver, base_url):
    page = KontakPage(driver, base_url).open()
    for a in [page.find(page.WA), page.find(page.FOOTER_WA)]:
        assert re.fullmatch(r"https://wa\.me/62\d{8,13}", a.get_attribute("href"))
        assert a.get_attribute("target") == "_blank"


def test_tc11_bar_bawah_whatsapp(driver, base_url, viewport):
    home = HomePage(driver, base_url).open()
    wa = home.find((home.BOTTOM_BAR[0], ".bar a.b2"))
    assert wa.get_attribute("href").startswith("https://wa.me/62")


def test_tc12_google_maps(driver, base_url):
    page = KontakPage(driver, base_url).open()
    maps = page.find(page.MAPS)
    assert maps.get_attribute("href").startswith("https://www.google.com/maps")
    assert maps.get_attribute("target") == "_blank"
