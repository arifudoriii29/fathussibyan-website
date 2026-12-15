"""TC-01, TC-05, TC-10: isi Beranda."""
import pytest

from pages.site_pages import HomePage, ProfilPage


def test_tc01_beranda_menampilkan_semua_bagian(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert home.visible(home.HERO_DAFTAR).text == "Daftar Santri Baru"
    assert len(home.all(home.STATS)) == 4
    assert len(home.all(home.JENJANG)) == 4
    assert len(home.all(home.JADWAL)) >= 1
    assert len(home.all(home.PSB_STEPS)) >= 1
    assert 1 <= len(home.all(home.NEWS)) <= 3


@pytest.mark.desktop
def test_tc05_tombol_psb_header_ke_bagian_psb(driver, base_url):
    page = ProfilPage(driver, base_url).open()
    page.click(page.HEADER_PSB)
    home = HomePage(driver, base_url)
    home.wait_for_path("/")
    home.wait.until(lambda d: home.psb_in_view())


@pytest.mark.mobile
def test_tc10_bar_bawah_muncul_di_beranda_hp(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert home.find(home.BOTTOM_BAR).is_displayed()


@pytest.mark.mobile
def test_tc10_bar_bawah_tidak_ada_di_halaman_lain(driver, base_url):
    page = ProfilPage(driver, base_url).open()
    assert not any(el.is_displayed() for el in page.all(HomePage.BOTTOM_BAR))


@pytest.mark.desktop
def test_tc10_bar_bawah_tersembunyi_di_desktop(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert not home.find(home.BOTTOM_BAR).is_displayed()


@pytest.mark.desktop
def test_tc08_menu_hp_tersembunyi_di_desktop(driver, base_url):
    home = HomePage(driver, base_url).open()
    assert not home.find(home.MENU_BUTTON).is_displayed()
