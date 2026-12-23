/**
 * Bakes the torn white sticker edges around MZ and the things in his room into
 * plain paths: src/mz/rims.ts and src/room/rims.ts. Run again after changing a drawing: node scripts/bake-rims.mjs
 */
import { existsSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const OUT = 'src/mz/rims.ts';
const NAMES = ['head', ...['bust', 'sit', 'stand'].flatMap((p) => [`${p}-calm`, `${p}-ears`])];
const write = (rims) => writeFileSync(OUT, `// Made by scripts/bake-rims.mjs. Don't edit by hand.\nexport const RIMS = ${JSON.stringify(rims, null, 2)} as const;\nexport type RimName = keyof typeof RIMS;\n`);
if (!existsSync(OUT)) write(Object.fromEntries(NAMES.map((n) => [n, ''])));

const vite = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { Head, BODIES } = await vite.ssrLoadModule('/src/mz/MzArt.tsx');
const { OBJECTS, PROPS } = await vite.ssrLoadModule('/src/room/RoomArt.tsx');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();

/** Runs in the browser: draw, widen, roughen, then trace the outside edge. */
async function trace({ art, rim, rough, seed, area }) {
  const S = 4, [X, Y, W, H] = area;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${X} ${Y} ${W} ${H}" width="${W * S}" height="${H * S}">${art}</svg>`;
  const img = new Image();
  img.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  await img.decode();
  const w = W * S, hh = H * S;
  const ctx = Object.assign(document.createElement('canvas'), { width: w, height: hh }).getContext('2d');
  for (let a = 0; a < 48; a++) for (const r of [rim, rim * 0.5]) ctx.drawImage(img, Math.cos(a / 48 * 6.283) * r * S, Math.sin(a / 48 * 6.283) * r * S);
  const px = ctx.getImageData(0, 0, w, hh).data;

  const hash = (x, y, k) => { const n = Math.sin(x * 127.1 + y * 311.7 + (k + seed) * 74.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y, k) => {
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = (t) => t * t * (3 - 2 * t);
    const top = hash(i, j, k) + (hash(i + 1, j, k) - hash(i, j, k)) * s(u);
    const low = hash(i, j + 1, k) + (hash(i + 1, j + 1, k) - hash(i, j + 1, k)) * s(u);
    return top + (low - top) * s(v) - 0.5;
  };
  const wob = (x, y, k) => (noise(x / 9, y / 9, k) + noise(x / 3.2, y / 3.2, k + 1) * 0.7) * rough;
  const on = (cx, cy) => {
    const x = cx / S, y = cy / S;
    const sx = Math.round((x + wob(x, y, 1)) * S), sy = Math.round((y + wob(x, y, 5)) * S);
    return sx >= 0 && sy >= 0 && sx < w && sy < hh && px[(sy * w + sx) * 4 + 3] > 127;
  };
  const grid = new Uint8Array(w * hh);
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) grid[y * w + x] = on(x, y) ? 1 : 0;

  // Walk along the pixel borders, keeping the shape on the right-hand side.
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < hh ? grid[y * w + x] : 0);
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const ahead = (x, y, d) => [[[x, y - 1], [x, y]], [[x, y], [x - 1, y]], [[x - 1, y], [x - 1, y - 1]], [[x - 1, y - 1], [x, y - 1]]][d];
  let best = [], seen = new Set();
  for (let sy = 0; sy < hh; sy += 8) for (let sx = 1; sx < w; sx++) {
    if (!at(sx, sy) || at(sx - 1, sy) || seen.has(sy * w + sx)) continue;
    let x = sx, y = sy + 1, d = 3; const loop = [];
    do {
      if (d === 3) seen.add((y - 1) * w + x);
      x += D[d][0]; y += D[d][1]; loop.push([x, y]);
      const [left, right] = ahead(x, y, d);
      if (at(...left)) d = (d + 3) % 4; else if (!at(...right)) d = (d + 1) % 4;
    } while (!(x === sx && y === sy + 1 && d === 3) && loop.length < 60000);
    if (loop.length > best.length) best = loop;
  }
  // Drop points that change nothing you can see.
  const thin = (p, tol) => {
    if (p.length < 3) return p;
    const [a, b] = [p[0], p.at(-1)], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let far = 0, k = 0;
    p.forEach((q, i) => { const e = Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / len; if (e > far) { far = e; k = i; } });
    return far <= tol ? [a, b] : [...thin(p.slice(0, k + 1), tol).slice(0, -1), ...thin(p.slice(k), tol)];
  };
  const half = best.length >> 1;
  const pts = [...thin(best.slice(0, half + 1), 1.3).slice(0, -1), ...thin(best.slice(half), 1.3)];
  return 'M' + pts.map(([x, y]) => `${+(x / S + X).toFixed(1)},${+(y / S + Y).toFixed(1)}`).join(' ') + 'Z';
}

const rims = {};
for (const [seed, name] of NAMES.entries()) {
  const [pose, arms] = name.split('-');
  const art = renderToStaticMarkup(name === 'head' ? h(Head) : h('g', null, BODIES[pose][arms].back, BODIES[pose][arms].front));
  rims[name] = await page.evaluate(trace, { art, rim: name === 'head' ? 6 : 5.2, rough: 3, seed, area: [-130, -240, 260, 390] });
  console.log(name, rims[name].length, 'characters');
}
write(rims);

const things = {};
for (const [i, [name, { box, Art }]] of Object.entries({ ...OBJECTS, ...PROPS }).entries()) {
  const [x, y, w, h_] = box.split(' ').map(Number);
  things[name] = await page.evaluate(trace, { art: renderToStaticMarkup(h(Art)), rim: 6, rough: 3, seed: i + 20, area: [x - 12, y - 12, w + 24, h_ + 24] });
  console.log(name, things[name].length, 'characters');
}
writeFileSync('src/room/rims.ts', `// Made by scripts/bake-rims.mjs. Don't edit by hand.\nexport const ROOM_RIMS = ${JSON.stringify(things, null, 2)} as const;\n`);
await browser.close();
await vite.close();
