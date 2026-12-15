"""Page Object untuk tiap halaman website."""
from selenium.webdriver.common.by import By

from .base_page import BasePage


class HomePage(BasePage):
    path = "/"
    HERO_DAFTAR = (By.CSS_SELECTOR, ".hero [data-testid='daftar']")
    ALL_DAFTAR = (By.CSS_SELECTOR, "[data-testid='daftar']")
    STATS = (By.CSS_SELECTOR, "[data-testid='stats'] > div")
    JENJANG = (By.CSS_SELECTOR, "[data-testid='jenjang'] article")
    JADWAL = (By.CSS_SELECTOR, "[data-testid='jadwal'] > div")
    PSB_SECTION = (By.ID, "psb")
    PSB_STEPS = (By.CSS_SELECTOR, "#steps .st")
    NEWS = (By.CSS_SELECTOR, "[data-testid='berita'] article")
    BOTTOM_BAR = (By.CSS_SELECTOR, ".bar")

    def psb_in_view(self):
        return self.driver.execute_script(
            "const r=document.getElementById('psb').getBoundingClientRect();return r.top < innerHeight && r.bottom > 0"
        )


class ProfilPage(BasePage):
    path = "/profil"
    title_prefix = "Profil"


class PendidikanPage(BasePage):
    path = "/pendidikan"
    title_prefix = "Pendidikan"


class KehidupanPage(BasePage):
    path = "/kehidupan-santri"
    title_prefix = "Kehidupan Santri"


class BeritaPage(BasePage):
    path = "/berita"
    title_prefix = "Berita"
    CARDS = (By.CSS_SELECTOR, "[data-testid='berita'] article a")


class BeritaDetailPage(BasePage):
    BACK = (By.CSS_SELECTOR, "a.back")
    DATE = (By.CSS_SELECTOR, "article time")
    HERO_IMG = (By.CSS_SELECTOR, "img.article-hero")
    BODY = (By.CSS_SELECTOR, ".prose")


class GaleriPage(BasePage):
    path = "/galeri"
    title_prefix = "Galeri"
    PHOTOS = (By.CSS_SELECTOR, "#gal figure")


class KontakPage(BasePage):
    path = "/kontak"
    title_prefix = "Kontak"
    MAPS = (By.CSS_SELECTOR, "[data-testid='maps']")
    WA = (By.CSS_SELECTOR, "[data-testid='wa']")


class NotFoundPage(BasePage):
    path = "/halaman-yang-tidak-ada"
    HOME_LINK = (By.CSS_SELECTOR, "main a.btn[href='/']")


# Urutan sama dengan menu situs.
ALL_PAGES = [
    ("Beranda", HomePage),
    ("Profil", ProfilPage),
    ("Pendidikan", PendidikanPage),
    ("Kehidupan Santri", KehidupanPage),
    ("Berita", BeritaPage),
    ("Galeri", GaleriPage),
    ("Kontak", KontakPage),
]
