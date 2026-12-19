export const skylineIcon = [
  ".......XX...",
  "......XXXX..",
  "......XXXX..",
  "..XX..XXXX..",
  "..XX..XXXX..",
  "..XX..XXXX.X",
  "..XXXXXXX..X",
  "..XXX.XXXXXX",
  "XXXXXXXXXXXX",
  "XXXXXXXXXXXX",
  "XXXXXXXXXXXX",
  "XXXXXXXXXXXX",
];

export const backdrops = ["skyline", "clouds", "dinos"];

// Palette slots 39–54 keep the waterfront readable in every wall theme.
export const skylineColors = [
  "#101529",
  "#191e39",
  "#26264b",
  "#343054",
  "#515079",
  "#797497",
  "#17223b",
  "#233956",
  "#3c6074",
  "#e5a46a",
  "#ffdc97",
  "#98718a",
  "#d7a48a",
  "#6fdedb",
  "#8b8aff",
  "#ed826f",
];

const towers = [
  [15, 28, 10, 4],
  [11, 19, 8, 1],
  [17, 34, 12, 6],
  [9, 16, 5, 2],
  [20, 23, 12, 5],
  [13, 29, 8, 7],
  [15, 18, 12, 3],
  [11, 22, 7, 4],
  [19, 31, 13, 6],
];

// Integer geometry keeps the silhouettes steady while the packets and ferry move.
export function drawSkyline({ g, L, t, wall }) {
  const p = L.small ? 1 : 2;
  const width = Math.ceil(L.width / p);
  const height = Math.ceil(L.height / p);
  const shore = Math.floor(height * 0.85);
  const time = wall.reducedMotion ? 0 : Math.floor(t / 90);
  const rect = (x, y, w, h, color) => g.rect(x * p, y * p, w * p, h * p, color);

  // Stars sit around the menu's edges and use the wall's native pixel scale.
  for (const [x, y, bright] of [
    [0.06, 0.24, true],
    [0.16, 0.18, false],
    [0.04, 0.47, false],
    [0.15, 0.48, true],
    [0.26, 0.14, false],
    [0.74, 0.13, false],
    [0.85, 0.29, false],
    [0.94, 0.43, true],
    [0.96, 0.31, false],
  ]) {
    const sx = Math.floor(width * x);
    const sy = Math.floor(height * y);
    rect(sx, sy, 1, 1, bright ? 44 : 43);
    if (bright) {
      rect(sx - 1, sy, 3, 1, 44);
      rect(sx, sy - 1, 1, 3, 44);
    }
  }

  // Distant roofs, hazy in the violet light above the harbor.
  for (let x = -4, i = 0; x < width; x += 13, i++) {
    const rise = 13 + ((i * 17 + 11) % 19);
    const base = shore - 4;
    rect(x, base - rise, 16, rise, i % 2 ? 39 : 40);
    rect(x + 3, base - rise - 2, 8, 2, 40);
    rect(x + 5, base - rise - 5, 1, 3, 42);
    for (let y = base - rise + 3; y < base - 2; y += 5) {
      if ((y + i) % 4 < 2) rect(x + 2 + (y % 6), y, 2, 1, 42);
    }
  }

  const nodes = [];
  for (let x = -8, index = 0; x < width; index++) {
    const [body, rise, crown, spire] = towers[index % towers.length];
    const roof = shore - Math.min(rise, Math.floor(height * 0.2));
    const cut = Math.floor((body - crown) / 2);
    const color = 40 + (index % 3);
    rect(x, roof, body, shore - roof, color);
    rect(x + body - 3, roof + 1, 3, shore - roof - 1, 39);
    rect(x + cut, roof - 3, crown, 3, color);
    rect(x + cut + 2, roof - 5, crown - 4, 2, color);
    rect(x + cut, roof - 3, crown, 1, 43);
    rect(x, roof, body, 1, 42);
    if (index % 2 === 0) {
      const tip = x + Math.floor(body / 2);
      rect(tip, roof - 5 - spire, 1, spire, 43);
      rect(tip, roof - 5 - spire, 1, 1, 53);
      nodes.push([tip, roof - 5 - spire]);
    }
    for (let y = roof + 4; y < shore - 2; y += 4) {
      for (let col = 2; col < body - 3; col += index % 2 ? 4 : 3) {
        const shade = (index * 13 + y * 11 + col * 7) % 11;
        if (shade < 4)
          rect(x + col, y, 2, 1, shade === 0 ? 48 : shade === 1 ? 47 : 43);
        else if (shade < 8) rect(x + col, y, 1, 1, 44);
      }
      if (index % 3 === 1) rect(x, y + 2, body - 3, 1, 42);
    }
    x += body + 2 + (index % 3);
  }

  for (let i = 1; i < nodes.length; i++) {
    const [x1, y1] = nodes[i - 1];
    const [x2, y2] = nodes[i];
    const arc = (x) => {
      const f = (x - x1) / (x2 - x1);
      return Math.round(y1 + (y2 - y1) * f - 10 * f * (1 - f));
    };
    for (let x = x1; x < x2; x += 4) rect(x, arc(x), 1, 1, 43);
    const x = x1 + ((time + i * 13) % (x2 - x1));
    rect(x, arc(x), 2, 1, 52);
  }

  // Waterfront masonry, a domed roofline, and the Gateway's recessed arch.
  const gateway = Math.floor(width * (L.small ? 0.52 : 0.64));
  const dome = gateway - 36;
  rect(dome - 13, shore - 19, 27, 19, 50);
  rect(dome - 15, shore - 20, 31, 2, 51);
  for (let row = 0; row < 10; row++) {
    const half = Math.round(9 * Math.sqrt(1 - ((9 - row) / 10) ** 2));
    rect(dome - half, shore - 30 + row, half * 2 + 1, 1, row < 4 ? 54 : 50);
    rect(dome + half - 1, shore - 30 + row, 2, 1, 41);
  }
  rect(dome, shore - 33, 1, 4, 48);
  for (let col = -10; col < 13; col += 5) {
    for (let row = 5; row < 17; row += 5) {
      rect(dome + col, shore - row - 2, 2, 1, 48);
      rect(dome + col, shore - row - 1, 2, 2, 47);
    }
  }

  rect(gateway - 17, shore - 19, 34, 19, 50);
  rect(gateway - 14, shore - 23, 28, 5, 51);
  rect(gateway - 10, shore - 26, 20, 3, 50);
  for (const side of [-1, 1]) {
    const x = gateway + side * 13 - 2;
    rect(x, shore - 26, 4, 26, 51);
    rect(x - 1, shore - 27, 6, 2, 50);
    rect(x + 1, shore - 29, 2, 2, 47);
  }
  rect(gateway - 15, shore - 18, 30, 2, 51);
  rect(gateway - 15, shore - 4, 30, 1, 51);
  for (let y = 0; y < 16; y++) {
    const half = y < 6 ? Math.floor(2 + y * 0.65) : 6;
    rect(gateway - half - 1, shore - 16 + y, half * 2 + 3, 1, 47);
    rect(gateway - half, shore - 15 + y, half * 2 + 1, 1, 39);
  }
  for (const offset of [-10, 9]) {
    rect(gateway + offset, shore - 12, 2, 5, 41);
    rect(gateway + offset, shore - 5, 2, 2, 41);
  }

  rect(0, shore, width, height - shore, 45);
  rect(0, shore, width, 1, 51);
  rect(0, shore + 1, width, 2, 40);
  for (let x = 3, i = 0; x < width; x += 11, i++) {
    rect(x, shore - 3, 1, 3, 50);
    rect(x - 1, shore - 4, 3, 1, 48);
    for (let y = 5; y < height - shore; y += 3) {
      const scatter = (i * i * 7 + y * y * 11 + i * y) % 17;
      if (y > 14 && scatter > 4) continue;
      const shift = (scatter + Math.floor(time / 3)) % 9;
      const length = 2 + ((i * y) % 7);
      rect(
        x + shift,
        shore + y,
        length,
        1,
        y < 14 && i % 3 === 0 ? 46 + (y % 2) : 46,
      );
      if (y < 14 && i % 3 === 0 && shift < 4)
        rect(x + shift + 1, shore + y, 2, 1, 50);
    }
  }

  const ferry = width - (time % (width + 24));
  const ferryY = shore + Math.max(7, Math.floor((height - shore) * 0.47));
  rect(ferry - 12, ferryY + 1, 23, 1, 47);
  rect(ferry - 10, ferryY - 1, 19, 2, 39);
  rect(ferry - 8, ferryY - 4, 13, 3, 51);
  rect(ferry - 5, ferryY - 6, 2, 2, 50);
  for (let x = -7; x < 5; x += 3) rect(ferry + x, ferryY - 3, 2, 1, 48);
  rect(ferry + 9, ferryY, 8, 1, 47);
  rect(ferry + 16, ferryY + 2, 10, 1, 46);
}
