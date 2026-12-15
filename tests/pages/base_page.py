"""Page Object dasar: header, menu, footer, dan utilitas umum di semua halaman."""
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

SITE_NAME = "Pondok Pesantren Fathussibyan"


class BasePage:
    path = "/"
    title_prefix = ""  # contoh "Profil" → "Profil · Pondok Pesantren Fathussibyan"

    # Lokator
    LOGO = (By.CSS_SELECTOR, "header a.brand")
    DESKTOP_NAV = (By.ID, "nav")
    DESKTOP_NAV_LINKS = (By.CSS_SELECTOR, "#nav a")
    HEADER_PSB = (By.CSS_SELECTOR, "[data-testid='header-psb']")
    MENU_BUTTON = (By.ID, "mbtn")
    MOBILE_NAV = (By.ID, "mnav")
    MOBILE_NAV_LINKS = (By.CSS_SELECTOR, "#mnav a:not(.btn)")
    MOBILE_DAFTAR = (By.CSS_SELECTOR, "#mnav a.btn")
    ACTIVE_LINK = (By.CSS_SELECTOR, "a[aria-current='page']")
    FOOTER_LINKS = (By.CSS_SELECTOR, "footer ul a")
    FOOTER_WA = (By.CSS_SELECTOR, "footer a.wa")
    H1 = (By.TAG_NAME, "h1")
    MAIN = (By.ID, "konten")

    def __init__(self, driver, base_url):
        self.driver = driver
        self.base_url = base_url
        self.wait = WebDriverWait(driver, 10)

    # Navigasi
    def open(self):
        self.driver.get(self.base_url + self.path)
        self.wait.until(EC.visibility_of_element_located(self.H1))
        return self

    def wait_for_path(self, path):
        self.wait.until(lambda d: self.current_path() == path)

    def current_path(self):
        return self.driver.execute_script("return location.pathname")

    def find(self, locator):
        return self.wait.until(EC.presence_of_element_located(locator))

    def visible(self, locator):
        return self.wait.until(EC.visibility_of_element_located(locator))

    def all(self, locator):
        return self.driver.find_elements(*locator)

    def click(self, locator_or_el):
        el = locator_or_el if not isinstance(locator_or_el, tuple) else self.wait.until(EC.element_to_be_clickable(locator_or_el))
        self.driver.execute_script("arguments[0].scrollIntoView({block:'center'})", el)
        self.wait.until(lambda d: el.is_displayed() and el.is_enabled())
        el.click()

    @property
    def expected_title(self):
        return f"{self.title_prefix} · {SITE_NAME}" if self.title_prefix else SITE_NAME

    # Menu desktop
    def desktop_nav_labels(self):
        return [a.text for a in self.all(self.DESKTOP_NAV_LINKS)]

    def go_desktop(self, label):
        link = next(a for a in self.all(self.DESKTOP_NAV_LINKS) if a.text == label)
        self.click(link)

    # Menu HP
    def is_mobile_menu_open(self):
        return self.find(self.MOBILE_NAV).is_displayed()

    def menu_expanded(self):
        return self.find(self.MENU_BUTTON).get_attribute("aria-expanded") == "true"

    def open_mobile_menu(self):
        if not self.is_mobile_menu_open():
            self.click(self.MENU_BUTTON)
        self.wait.until(lambda d: self.is_mobile_menu_open())

    def press_escape(self):
        self.driver.find_element(By.TAG_NAME, "body").send_keys(Keys.ESCAPE)

    def go_mobile(self, label):
        self.open_mobile_menu()
        link = next(a for a in self.all(self.MOBILE_NAV_LINKS) if a.text == label)
        self.click(link)

    def active_labels(self):
        return [a.text for a in self.all(self.ACTIVE_LINK) if a.is_displayed()]

    # Tata letak
    def has_horizontal_scroll(self):
        return self.driver.execute_script(
            "return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1"
        )

    def broken_images(self):
        """Kembalikan daftar gambar yang gagal dimuat (setelah memaksa lazy-load)."""
        self.driver.execute_script("document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
        self.wait.until(lambda d: d.execute_script("return [...document.images].every(i => i.complete)"))
        return self.driver.execute_script(
            "return [...document.images].filter(i => i.naturalWidth === 0).map(i => i.currentSrc || i.src)"
        )

    def images_without_alt_attr(self):
        return self.driver.execute_script(
            "return [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src)"
        )

    def meta_description(self):
        return self.driver.execute_script(
            "const m=document.querySelector('meta[name=description]');return m?m.content:''"
        )
