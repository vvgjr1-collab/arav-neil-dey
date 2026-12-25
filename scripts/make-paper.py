"""Generates the seamless paper grain in src/assets: paper.webp for light
grounds, paper-ink.webp (fainter, no fibres) for dark ones.
Needs numpy and Pillow. Only run it to change the texture."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N = 420
rng = np.random.default_rng(11)
fx, fy = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N)
f = np.hypot(fx, fy)


def noise(centre, width):
    """Band-limited noise; periodic, so the tile has no seams."""
    spectrum = np.fft.fft2(rng.standard_normal((N, N))) * np.exp(-(((f - centre) / width) ** 2))
    out = np.real(np.fft.ifft2(spectrum))
    return out / out.std()


grain = 0.7 * noise(14, 9) + 1.5 * noise(60, 40) + 2.6 * noise(150, 60)

# A few short fibres, drawn at 3x on a wrapped canvas.
K = 3
sheet = Image.new('L', (N * K, N * K), 128)
draw = ImageDraw.Draw(sheet)
for _ in range(34):
    x, y = rng.uniform(0, N * K, 2)
    angle, bend = rng.uniform(0, 2 * np.pi), rng.normal(0, 0.035)
    pts = []
    for _ in range(int(rng.uniform(5, 13))):
        pts.append((x, y))
        x, y, angle = x + 5 * np.cos(angle), y + 5 * np.sin(angle), angle + bend
    for dx in (-N * K, 0, N * K):
        for dy in (-N * K, 0, N * K):
            draw.line([(a + dx, b + dy) for a, b in pts], fill=int(rng.choice([98, 108])), width=2)
fibres = np.asarray(sheet.resize((N, N), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.35)), float) - 128


def save(name, tone, strength):
    # Shadows are ink-brown, highlights white; strength lives in alpha.
    rgb = np.where(tone[..., None] < 0, np.array([70, 54, 30]), 255).astype(np.uint8)
    alpha = np.clip(np.abs(tone) * strength, 0, 60).round().astype(np.uint8)
    # 16 levels are plenty this faint, and compress far better.
    alpha = (alpha // 2 * 2).astype(np.uint8)
    Image.fromarray(np.dstack([rgb, alpha])).save(f'src/assets/{name}', quality=30, alpha_quality=35, method=6)


save('paper.webp', grain + fibres * 0.5, 2.7)
save('paper-ink.webp', np.abs(grain), 1.5)
