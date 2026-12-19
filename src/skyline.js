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

// Draw in the wall's framebuffer coordinates so the skyline participates in ripples.
export function drawSkyline({ g, L, t, wall }) {
  const width = L.width;
  const p = L.small ? 2 : 3;
  const shore = Math.floor((L.height * 0.92) / p) * p;
  const water = Math.max(0, L.height - shore);
  const time = wall.reducedMotion ? 0 : Math.floor(t / 85);
  const buildings = [9, 16, 12, 22, 11, 15, 10, 24, 14, 17];
  const nodes = [];

  g.rect(0, shore, width, water, 17);
  for (let x = 0; x < width; x += p * 18) {
    const index = Math.floor(x / (p * 18));
    const height = buildings[index % buildings.length] * p;
    const roof = shore - height;
    const body = p * (11 + (index % 5));
    g.rect(x, roof, body, height, 18);
    g.rect(x, roof, body, p, 19);
    g.rect(x + body - p, roof, p, height, 17);
    for (let y = roof + 3 * p; y < shore - p; y += 4 * p) {
      for (let column = x + 2 * p; column < x + body - 2 * p; column += 4 * p) {
        const pattern = (column / p + (3 * y) / p + index) % 7;
        if (pattern > 1) g.rect(column, y, p * 2, p, pattern === 2 ? 16 : 19);
      }
    }
    if (index % 3 === 1) {
      g.rect(x + p * 6, roof - p * 4, p, p * 4, 19);
      g.rect(x + p * 6, roof - p * 4, p, p, 15);
      nodes.push([x + p * 6, roof - p * 4]);
    }
    g.rect(
      x + p * (index % 4),
      shore + p * (2 + (index % 3)),
      p * (4 + (index % 7)),
      p,
      19,
    );
  }

  // A waterfront arch anchors the silhouette.
  const arch = Math.floor((width * 0.55) / p) * p;
  const tower = shore - 18 * p;
  g.rect(arch - 15 * p, tower + 4 * p, 30 * p, 14 * p, 20);
  g.rect(arch - 10 * p, tower, 20 * p, 4 * p, 20);
  for (const offset of [-14, 10]) {
    g.rect(arch + offset * p, tower - 3 * p, 4 * p, 7 * p, 20);
    g.rect(arch + (offset + 1) * p, tower - 4 * p, 2 * p, p, 21);
  }
  g.rect(arch - 4 * p, shore - 7 * p, 8 * p, 7 * p, 18);
  g.rect(arch - 3 * p, shore - 9 * p, 6 * p, 2 * p, 18);
  g.rect(0, shore, width, p, 21);

  for (let index = 1; index < nodes.length; index++) {
    const [x1, y1] = nodes[index - 1];
    const [x2, y2] = nodes[index];
    const overhead = Math.min(y1, y2) - p * 3;
    for (let x = x1; x < x2; x += p * 4) g.rect(x, overhead, p, p, 19);
    const position =
      (time + index * 11) % Math.max(1, Math.floor((x2 - x1) / p));
    g.rect(x1 + position * p, overhead, 2 * p, p, 14);
  }
}
