"""
Exports all 32 single-page wedding posters (English & Marathi HTML -> high-res JPG)
using headless Chromium + Pillow. Reads dynamic data from poster-data.js.
Runs identically both locally and inside GitHub Actions (.github/workflows/export-posters.yml).
"""
import functools
import glob
import http.server
import io
import os
import socketserver
import threading
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXPORTS_DIR = os.path.join(ROOT_DIR, "exports")


def discover_targets():
    targets = []
    # 1. Original Chameli pair saved at root
    if os.path.exists(os.path.join(ROOT_DIR, "english.html")):
        targets.append(("english.html", os.path.join(ROOT_DIR, "Gaurav-Dnyaneshwari-Invitation-English.jpg")))
    if os.path.exists(os.path.join(ROOT_DIR, "marathi.html")):
        targets.append(("marathi.html", os.path.join(ROOT_DIR, "Gaurav-Dnyaneshwari-Invitation-Marathi.jpg")))

    # 2. All theme*.html posters saved into exports/<slug>.jpg
    theme_htmls = sorted(
        glob.glob(os.path.join(ROOT_DIR, "theme*.html")),
        key=lambda p: (
            int("".join(ch for ch in os.path.basename(p).split("-")[0] if ch.isdigit()) or "0"),
            os.path.basename(p),
        ),
    )
    for html_path in theme_htmls:
        name = os.path.basename(html_path)
        jpg_path = os.path.join(EXPORTS_DIR, name.replace(".html", ".jpg"))
        targets.append((name, jpg_path))
    return targets


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def export_all():
    os.makedirs(EXPORTS_DIR, exist_ok=True)
    targets = discover_targets()
    if not targets:
        raise RuntimeError(f"No poster HTML files found in {ROOT_DIR}")

    handler = functools.partial(QuietHandler, directory=ROOT_DIR)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 640, "height": 1060}, device_scale_factor=2)
            page = context.new_page()

            for html_name, jpg_out in targets:
                page.goto(f"http://127.0.0.1:{port}/{html_name}", wait_until="networkidle")
                page.evaluate("() => document.fonts.ready")
                page.wait_for_timeout(300)
                png_bytes = page.locator(".poster-canvas").screenshot(type="png")
                img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
                img.save(jpg_out, format="JPEG", quality=93, optimize=True)
                print(f"Exported {os.path.relpath(jpg_out, ROOT_DIR)} ({img.size[0]}x{img.size[1]})")

            browser.close()
    finally:
        httpd.shutdown()
        httpd.server_close()


if __name__ == "__main__":
    export_all()
