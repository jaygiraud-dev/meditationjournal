"""Builds the app icons from the coin artwork: the coin on the app's dark background.

Run:  python3 scripts/make-icons.py   (needs Pillow)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
COIN = Image.open(ROOT / 'src/assets/coin.webp').convert('RGBA')
OUT = ROOT / 'public/icons'
BG = (12, 14, 31, 255)


def icon(size: int, coin_frac: float) -> Image.Image:
    big = size * 4  # draw large, then scale down for smooth edges
    img = Image.new('RGBA', (big, big), BG)
    glow = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    r = big * coin_frac * 0.62
    c = big / 2
    ImageDraw.Draw(glow).ellipse((c - r, c - r, c + r, c + r), fill=(217, 168, 78, 70))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(big * 0.08)))
    d = int(big * coin_frac)
    coin = COIN.resize((d, d), Image.LANCZOS)
    img.alpha_composite(coin, ((big - d) // 2, (big - d) // 2))
    return img.resize((size, size), Image.LANCZOS).convert('RGB')


OUT.mkdir(parents=True, exist_ok=True)
icon(180, 0.80).save(OUT / 'apple-touch-icon.png', optimize=True)
icon(192, 0.82).save(OUT / 'icon-192.png', optimize=True)
icon(512, 0.82).save(OUT / 'icon-512.png', optimize=True)
icon(512, 0.66).save(OUT / 'icon-maskable-512.png', optimize=True)  # inside Android's safe zone
icon(64, 0.92).save(OUT / 'favicon-64.png', optimize=True)
print('icons written to', OUT)
