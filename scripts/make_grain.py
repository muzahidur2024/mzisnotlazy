"""Bakes the paper grain tile used on every piece of paper. Needs numpy and Pillow."""
import numpy as np
from PIL import Image

N = 256
rng = np.random.default_rng(12)
fx, fy = np.meshgrid(np.fft.fftfreq(N), np.fft.fftfreq(N))
f = np.hypot(fx, fy)
# Filtering in frequency space keeps the tile seamless.
bumps = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * np.exp(-((f - 0.2) / 0.1) ** 2)).real
light = (np.roll(bumps, 1, 0) - bumps) + (np.roll(bumps, 1, 1) - bumps)
light /= light.std()
Image.fromarray(np.clip(248 + light * 4, 0, 255).astype("uint8")).save("public/grain.webp", quality=88)

# The same bumps as see-through light and dark specks, to lay over drawings such as MZ.
rgba = np.zeros((N, N, 4), "uint8")
rgba[..., :3] = np.where(light > 0, 255, 0)[..., None]
rgba[..., 3] = np.clip(np.abs(light) * np.where(light > 0, 9, 15), 0, 255)
Image.fromarray(rgba).save("public/grain-clear.webp", quality=60, alpha_quality=60)
