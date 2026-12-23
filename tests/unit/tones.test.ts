import { describe, expect, it } from 'vitest';
import { TONES } from '../../src/paper/tones';

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

describe('paper colours', () => {
  it.each(Object.entries(TONES))('%s can be read', (_, t) => {
    expect(contrast(t.paper, t.text)).toBeGreaterThanOrEqual("largeTextOnly" in t ? 3 : 4.5);
  });
});
