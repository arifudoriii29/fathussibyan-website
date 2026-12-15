"""TC-08, TC-09: menu HP."""
import pytest

from pages.site_pages import ALL_PAGES, HomePage

pytestmark = pytest.mark.mobile


def test_tc08_tombol_menu_membuka_dan_menutup(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert home.find(home.MENU_BUTTON).is_displayed()
    assert not home.is_mobile_menu_open() and not home.menu_expanded()
    home.click(home.MENU_BUTTON)
    home.wait.until(lambda d: home.is_mobile_menu_open() and home.menu_expanded())
    home.click(home.MENU_BUTTON)
    home.wait.until(lambda d: not home.is_mobile_menu_open() and not home.menu_expanded())


def test_tc08_escape_menutup_menu(driver, base_url):
    home = HomePage(driver, base_url).open()
    home.open_mobile_menu()
    home.press_escape()
    home.wait.until(lambda d: not home.is_mobile_menu_open())


def test_menu_hp_berisi_semua_halaman_dan_tombol_daftar(driver, base_url):
    home = HomePage(driver, base_url).open()
    home.open_mobile_menu()
    assert [a.text for a in home.all(home.MOBILE_NAV_LINKS)] == [label for label, _ in ALL_PAGES]
    assert home.find(home.MOBILE_DAFTAR).text == "Daftar Santri Baru"


@pytest.mark.parametrize("label,page_cls", ALL_PAGES[1:], ids=[p[0] for p in ALL_PAGES[1:]])
def test_tc09_pilih_halaman_lalu_menu_tertutup(driver, base_url, label, page_cls):
    home = HomePage(driver, base_url).open()
    home.go_mobile(label)
    home.wait_for_path(page_cls.path)
    home.wait.until(lambda d: not home.is_mobile_menu_open() and not home.menu_expanded())

