"""TC-17, TC-18, TC-19, TC-20: berita, 404, keyboard, dan SEO."""
import pytest
from selenium.webdriver.common.keys import Keys

from pages.site_pages import ALL_PAGES, BeritaDetailPage, BeritaPage, HomePage, NotFoundPage


def test_tc17_kartu_berita_membuka_detail(driver, base_url):
    page = BeritaPage(driver, base_url).open()
    first = page.all(page.CARDS)[0]
    judul = first.find_element("tag name", "h3").text
    page.click(first)
    detail = BeritaDetailPage(driver, base_url)
    detail.wait.until(lambda d: detail.current_path().startswith("/berita/"))
    assert detail.visible(detail.H1).text == judul
    assert detail.find(detail.DATE).get_attribute("datetime")
    assert detail.find(detail.HERO_IMG).is_displayed()
    assert detail.find(detail.BODY).text.strip()
    detail.click(detail.BACK)
    detail.wait_for_path("/berita")


def test_tc18_halaman_404(driver, base_url):
    page = NotFoundPage(driver, base_url).open()
    assert "tidak ada" in page.find(page.H1).text
    page.click(page.HOME_LINK)
    page.wait_for_path("/")


@pytest.mark.desktop
def test_tc19_fokus_keyboard_terlihat(driver, base_url):
    home = HomePage(driver, base_url).open()
    body = driver.find_element("tag name", "body")
    body.send_keys(Keys.TAB)
    first = driver.switch_to.active_element
    assert first.text == "Lewati ke konten utama" and first.is_displayed()
    for _ in range(4):
        driver.switch_to.active_element.send_keys(Keys.TAB)
        el = driver.switch_to.active_element
        outline = driver.execute_script("return getComputedStyle(arguments[0]).outlineStyle", el)
        assert outline != "none", f"Fokus tidak terlihat pada {el.tag_name} {el.text!r}"


@pytest.mark.desktop
def test_tc20_judul_dan_deskripsi_unik(driver, base_url):
    titles, descs = set(), set()
    for _, cls in ALL_PAGES:
        page = cls(driver, base_url).open()
        titles.add(driver.title)
        desc = page.meta_description()
        assert len(desc) >= 50, f"Deskripsi terlalu pendek di {cls.path}"
        descs.add(desc)
    assert len(titles) == len(ALL_PAGES)
    assert len(descs) == len(ALL_PAGES)
