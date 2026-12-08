import sys
from playwright.sync_api import sync_playwright
html, png, pdf = sys.argv[1:4]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1240, 'height': 1754})
    pg.goto('file://' + html); pg.wait_for_timeout(500)
    pg.screenshot(path=png, full_page=False, type='jpeg', quality=88)
    pg.pdf(path=pdf, width='1240px', height='1754px', print_background=True)
    h = pg.evaluate('document.querySelector(".page").scrollHeight')
    print('page height', h)
    b.close()
