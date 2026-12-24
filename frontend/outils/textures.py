"""Dessine les deux matières du panneau : la feutrine (feutre.webp) et le papier de photocopieuse (papier.webp).

Tout est calculé ici, sans image de départ. Les bords se raccordent : le bruit est filtré par transformée de
Fourier, donc périodique, et chaque fibre est retracée de l'autre côté quand elle sort du carreau.

    python3 outils/textures.py        (numpy et Pillow)
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets'
rng = np.random.default_rng(1968)


def noise(size: int, low: float, high: float) -> np.ndarray:
    """Bruit périodique limité à une bande de fréquences, entre -1 et 1."""
    spectrum = np.fft.fft2(rng.standard_normal((size, size)))
    freq = np.hypot(*np.meshgrid(np.fft.fftfreq(size) * size, np.fft.fftfreq(size) * size))
    spectrum *= (freq >= low) & (freq <= high)
    field = np.fft.ifft2(spectrum).real
    return field / np.abs(field).max()


def fibres(size: int, count: int, length: float, blur: float) -> np.ndarray:
    """Poils courts et courbes, dans tous les sens."""
    layer = Image.new('L', (size * 2, size * 2))
    draw = ImageDraw.Draw(layer)
    for _ in range(count):
        x, y = rng.uniform(0, size * 2, 2)
        angle, bend = rng.uniform(0, 2 * np.pi), rng.normal(0, 0.35)
        points = []
        for _ in range(7):
            points.append((x, y))
            x, y = x + np.cos(angle) * length / 6, y + np.sin(angle) * length / 6
            angle += bend
        shade = int(rng.uniform(70, 230))
        for dx in (-size * 2, 0, size * 2):
            for dy in (-size * 2, 0, size * 2):
                moved = [(px + dx, py + dy) for px, py in points]
                if any(-20 < px < size * 2 + 20 and -20 < py < size * 2 + 20 for px, py in moved):
                    draw.line(moved, fill=shade, width=2)
    layer = layer.resize((size, size), Image.LANCZOS)
    if blur:
        # Le flou lit les pixels voisins : on décale d'un demi-carreau pour flouter aussi la couture.
        half = ImageChops.offset(layer.filter(ImageFilter.GaussianBlur(blur)), size // 2, size // 2)
        seam = ImageChops.offset(layer, size // 2, size // 2).filter(ImageFilter.GaussianBlur(blur))
        mask = Image.new('L', (size, size))
        ImageDraw.Draw(mask).rectangle([size // 2 - 24, 0, size // 2 + 24, size], fill=255)
        ImageDraw.Draw(mask).rectangle([0, size // 2 - 24, size, size // 2 + 24], fill=255)
        layer = ImageChops.offset(Image.composite(seam, half, mask), size // 2, size // 2)
    return np.asarray(layer, dtype=float) / 255


def save(name: str, colour: tuple[int, int, int], light: np.ndarray, quality: int) -> None:
    pixels = np.array(colour)[None, None, :] * (1 + light[..., None])
    Image.fromarray(np.clip(pixels, 0, 255).astype('uint8')).save(OUT / name, quality=quality, method=6)


felt = 480
save(
    'feutre.webp',
    (32, 78, 130),
    0.05 * noise(felt, 4, 14)
    + 0.10 * noise(felt, 60, 220)
    + 0.24 * (fibres(felt, 6200, 28, 0) - 0.26)
    - 0.24 * (fibres(felt, 4600, 24, 0.6) - 0.2),
    72,
)

paper = 300
save(
    'papier.webp',
    (250, 250, 250),
    0.012 * noise(paper, 2, 8) + 0.05 * noise(paper, 50, 150) - 0.07 * fibres(paper, 220, 16, 0.4),
    90,
)
