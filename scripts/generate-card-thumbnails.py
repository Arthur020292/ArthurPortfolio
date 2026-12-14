"""Builds the 3:2 project card thumbnails in public/assets/work/cards/.

Run from the repo root: python3 scripts/generate-card-thumbnails.py [slug ...]
"""

import os
import sys

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public')
OUT_DIR = os.path.join(ROOT, 'assets', 'work', 'cards')
W, H = 1200, 800

# window: (source, x0, y0, width) as fractions of the source image; the crop height follows the card.
# phones: list of sources shown side by side.
CARDS = {
    'switchboard': {'tint': '#1574b8', 'window': ('/assets/work/switchboard/switchboard-board.jpg', 0.0, 0.0, 0.55)},
    'cats': {'tint': '#0f8b8d', 'window': ('/assets/work/cats/cats-dashboard.jpg', 0.0, 0.0, 0.55)},
    'zip': {'tint': '#1079ac', 'window': ('/assets/work/zip/screencapture-localhost-5173-dashboard-2026-03-22-15_35_33.png', 0.0, 0.0, 0.5)},
    'chronomedia': {'tint': '#1079ac', 'window': ('/assets/work/chronomedia/screencapture-chrono-chromedia-admin-2026-03-21-10_07_35.png', 0.0, 0.0, 0.52)},
    'nester': {'tint': '#1db673', 'window': ('/assets/work/nester/nester-dashboard-seller.png', 0.0, 0.0, 0.62)},
    'kidough': {'tint': '#49bca4', 'phones': [
        '/assets/work/kidough/Dashboard - Parent.png',
        '/assets/work/kidough/Dashboard - Child.png',
        '/assets/work/kidough/Savings v3.2.png',
    ]},
    'workrite': {'tint': '#5f8aa8', 'window': ('/assets/work/workrite/Work Observation.png', 0.0, 0.0, 0.82)},
    'harvest21': {'tint': '#57a0d3', 'phones': [
        '/assets/work/harvest21/LoggedOut Continent - Mobile.png',
        '/assets/work/harvest21/LoggedOut Continent Scroll - Mobile.png',
    ]},
    'portlandpedalpower': {'tint': '#8fb24a', 'window': ('/assets/work/portlandpedalpower-thumb.jpg', 0.0, 0.0, 0.82)},
    'chromedia-talent-intelligence': {'tint': '#5f8aa8', 'window': ('/assets/work/cti/Config - Candidates.png', 0.0, 0.0, 0.5)},
    'msp': {'tint': '#b5d332', 'window': ('/assets/work/msp/Franchise - Photography.png', 0.0, 0.0, 0.62)},
    'spokehealth': {'tint': '#7eb6c7', 'window': ('/assets/work/spokehealth/admin-members.lists copy 3.png', 0.0, 0.0, 0.82)},
    'chromedia': {'tint': '#3aaab6', 'window': ('/assets/work/chromedia/chromedia-2026-what-we-do.jpg', 0.0, 0.0, 0.9)},
    'carereview': {'tint': '#a51c30', 'window': ('/assets/work/carereview/carereview-home.jpg', 0.0, 0.0, 0.9)},
    'mrioa': {'tint': '#313765', 'window': ('/assets/work/mrioa/mrioa-desktop-01.png', 0.0, 0.0, 0.9)},
    'contractsrx': {'tint': '#db4136', 'window': ('/assets/work/contractsrx/contractsrx-problem.png', 0.06, 0.03, 0.9)},
    'nlrp': {'tint': '#97aecd', 'window': ('/assets/work/nlrp-final.png', 0.0, 0.745, 0.38)},
}


def hex_rgb(value):
    value = value.lstrip('#')
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


def pastel(value, keep=0.16):
    return tuple(round(255 * (1 - keep) + c * keep) for c in hex_rgb(value))


def rounded_mask(size, radius, bottom=True):
    mask = Image.new('L', size, 0)
    w, h = size
    box = (0, 0, w - 1, h - 1 if bottom else h + radius)
    ImageDraw.Draw(mask).rounded_rectangle(box, radius=radius, fill=255)
    return mask


def paste_with_shadow(canvas, image, xy, radius, bottom=True):
    x, y = xy
    shadow = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        (x, y + 12, x + image.width, y + image.height + 12), radius=radius, fill=(15, 23, 42, 46)
    )
    canvas.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(22)))

    mask = rounded_mask(image.size, radius, bottom)
    canvas.paste(image, (x, y), mask)

    border = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    box = (x, y, x + image.width - 1, y + image.height - 1 + (0 if bottom else radius))
    ImageDraw.Draw(border).rounded_rectangle(box, radius=radius, outline=(15, 23, 42, 30), width=2)
    canvas.alpha_composite(border)


def load(src):
    return Image.open(ROOT + src).convert('RGB')


def build_window(canvas, spec):
    src, fx, fy, fw = spec
    image = load(src)
    margin_x, top = 90, 80
    card_w = W - margin_x * 2
    card_h = H - top
    crop_w = image.width * fw
    crop_h = min(crop_w * card_h / card_w, image.height - image.height * fy)
    x0, y0 = image.width * fx, image.height * fy
    crop = image.crop((round(x0), round(y0), round(x0 + crop_w), round(y0 + crop_h)))
    crop = crop.resize((card_w, round(crop.height * card_w / crop.width)), Image.Resampling.LANCZOS)
    paste_with_shadow(canvas, crop.convert('RGBA'), (margin_x, top), 18, bottom=False)


def build_phones(canvas, sources):
    phones = [load(src) for src in sources]
    count = len(phones)
    phone_w = 330 if count == 3 else 380
    gap = 44
    total = count * phone_w + (count - 1) * gap
    x = (W - total) // 2
    for index, phone in enumerate(phones):
        scaled = phone.resize((phone_w, round(phone.height * phone_w / phone.width)), Image.Resampling.LANCZOS)
        top = 96 + (0 if index % 2 == 0 or count == 2 else -36)
        if count == 2:
            top = 80 + index * 70
        paste_with_shadow(canvas, scaled.convert('RGBA'), (x, top), 34)
        x += phone_w + gap


def build(slug):
    spec = CARDS[slug]
    canvas = Image.new('RGBA', (W, H), pastel(spec['tint']) + (255,))
    if 'window' in spec:
        build_window(canvas, spec['window'])
    else:
        build_phones(canvas, spec['phones'])
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f'{slug}.jpg')
    canvas.convert('RGB').save(out, quality=84, optimize=True, progressive=True)
    print(f'{slug}: {os.path.getsize(out) // 1024}KB')


if __name__ == '__main__':
    for slug in sys.argv[1:] or CARDS:
        build(slug)
