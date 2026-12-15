"""Fixture Selenium bersama.

Jalankan:  pytest --base-url http://localhost:3000 --browser chrome
Variabel lingkungan BASE_URL dan BROWSER juga dibaca.
"""
import os
import pathlib

import pytest
from selenium import webdriver

VIEWPORTS = {
    "desktop": (1440, 900),
    "tablet": (820, 1180),
    "mobile": (390, 844),
}

REPORT_DIR = pathlib.Path(__file__).parent / "reports"


def pytest_addoption(parser):
    parser.addoption("--base-url", default=os.getenv("BASE_URL", "http://localhost:3000"))
    parser.addoption("--browser", default=os.getenv("BROWSER", "chrome"), choices=["chrome", "firefox"])
    parser.addoption("--headed", action="store_true", help="Tampilkan jendela browser")


@pytest.fixture(scope="session")
def base_url(pytestconfig):
    return pytestconfig.getoption("--base-url").rstrip("/")


def _make_driver(name: str, headed: bool):
    if name == "firefox":
        opts = webdriver.FirefoxOptions()
        if not headed:
            opts.add_argument("-headless")
        return webdriver.Firefox(options=opts)
    opts = webdriver.ChromeOptions()
    if not headed:
        opts.add_argument("--headless=new")
    for arg in ("--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--force-device-scale-factor=1"):
        opts.add_argument(arg)
    opts.set_capability("goog:loggingPrefs", {"browser": "ALL"})
    driver_path = os.getenv("CHROMEDRIVER")  # opsional: path chromedriver manual
    service = webdriver.ChromeService(executable_path=driver_path) if driver_path else None
    return webdriver.Chrome(options=opts, service=service)


def _set_viewport(driver, width, height):
    """Atur ukuran area halaman (bukan jendela) agar breakpoint CSS tepat."""
    driver.set_window_size(width, height)
    inner_w, inner_h = driver.execute_script("return [window.innerWidth, window.innerHeight]")
    driver.set_window_size(width + (width - inner_w), height + (height - inner_h))


@pytest.fixture(scope="session")
def _browser(pytestconfig):
    driver = _make_driver(pytestconfig.getoption("--browser"), pytestconfig.getoption("--headed"))
    driver.implicitly_wait(0)
    yield driver
    driver.quit()


@pytest.fixture(params=list(VIEWPORTS), ids=list(VIEWPORTS))
def viewport(request):
    return request.param


@pytest.fixture
def driver(_browser, viewport, request):
    marks = {m.name for m in request.node.iter_markers()}
    if "mobile" in marks and viewport != "mobile":
        pytest.skip("Khusus layar HP")
    if "desktop" in marks and viewport != "desktop":
        pytest.skip("Khusus layar desktop")
    _browser.get("about:blank")
    _set_viewport(_browser, *VIEWPORTS[viewport])
    return _browser


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Simpan screenshot otomatis saat tes gagal."""
    outcome = yield
    rep = outcome.get_result()
    if rep.when == "call" and rep.failed and "driver" in item.fixturenames:
        drv = item.funcargs.get("driver")
        if drv is not None:
            REPORT_DIR.mkdir(exist_ok=True)
            safe = "".join(c if c.isalnum() or c in "-_" else "_" for c in item.nodeid)[-150:]
            drv.save_screenshot(str(REPORT_DIR / f"{safe}.png"))
