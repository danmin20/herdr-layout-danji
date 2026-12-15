// A grand onsen ryokan (the kind in Jozankei, Sapporo's hot-spring valley): walls of dark timber in
// fine vertical slats (shell.js's texture for this style), a copper roof gone green with a triangular
// gable (chidori-hafu) in the middle and paper lanterns along the eaves, steam from the baths rising
// behind it. Its street front keeps a round window (marumado) of lit shoji per floor; its lobby a
// curved karahafu porch over lattice doors with a burgundy noren and two hanging lanterns, a bamboo
// fence with the outdoor bath's steam rising over it, a snow-viewing stone lantern, and a bench under
// a red parasol. Winter lays snow thick on the roof, the lantern's hat, the fence and the parasol and
// hangs icicles from the eaves.
import { div } from "gpui-kit";
import { SNOW } from "./scene.js";
import { rect } from "./pixel.js";
import { LOBBY_H } from "./styles.js";
import { walls, band, bodyTexture, glow, facadeX } from "./shell.js";

const night = (ctx) => ctx.time === "night";
const ICE = "#cfe6f5";
const LIT_PAPER = "#ffcf7a", DARK_PAPER = "#4a3f44";

function bumpy(a, b) {
  let h = (Math.round(a * 2) * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

// Pixel art from rows of characters (each a color in `key`; "." is left empty) at (x, y).
function pix(u, x, y, rows, key) {
  const out = [];
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length;) {
      const ch = row[c];
      if (ch === "." || !key[ch]) { c++; continue; }
      let e = c;
      while (e < row.length && row[e] === ch) e++;
      out.push(rect(u, x + c, y + r, e - c, 1, key[ch]));
      c = e;
    }
  });
  return out;
}

// Steam rising from (x, y), widening and fading as it drifts up and right, each puff breathing
// slowly (thicker on cold days). k scales it.
function steam(ctx, x, y, k = 1, id = "steam") {
  const { u } = ctx, c = night(ctx) ? "#aab3c8" : "#ffffff", a = ctx.winter ? 1.35 : 1;
  const puffs = [[0, 0, 4, 3, 0.4], [-2, -3, 6, 3, 0.32], [1, -6, 7, 3, 0.26], [3, -9, 8, 3, 0.18], [6, -12, 8, 2.5, 0.11]];
  return puffs.map(([dx, dy, w, h, o], i) => {
    const op = Math.min(0.8, o * a);
    return rect(u, x + dx * k, y + dy * k, w * k, h * k, c).id(`${id}-${i}`).rounded(Math.min(w, h) * k * u / 2)
      .opacity(op).loop("opacity", { from: op, to: op * 0.35, period: 2600 + i * 420 });
  });
}

// Paper in a lattice: by day, after dark lit (or not).
const paperOf = (ctx, lit = true) => (night(ctx) ? (lit ? LIT_PAPER : DARK_PAPER) : ctx.p.shojiDay);

// A hanging paper lantern (chochin) 4 x 7 cells at (x, y): black caps, warm ribbed paper, glowing
// after dark.
function lantern(ctx, x, y) {
  const { u, p } = ctx, dark = night(ctx);
  const out = [rect(u, x + 1.75, y - 1.5, 0.5, 1.5, p.lanternCap), rect(u, x + 0.5, y, 3, 1, p.lanternCap),
    rect(u, x, y + 1, 4, 5, dark ? "#ffd27a" : p.lantern).rounded(1.5 * u)];
  for (const ry of [y + 2.25, y + 3.5, y + 4.75]) out.push(rect(u, x + 0.25, ry, 3.5, 0.5, p.lanternRib));
  out.push(rect(u, x + 0.5, y + 6, 3, 1, p.lanternCap));
  if (dark) out.push(glow(u, x - 4, y - 2, 12, 11, LIT_PAPER, 0.35));
  if (ctx.winter) out.push(rect(u, x + 0.25, y - 0.5, 3.5, 0.75, SNOW));
  return out;
}

// The street front beside a floor h cells tall whose room spans L..L + roomCells: a round window
// of shoji in a dark wooden ring.
export function facadeRyokan(ctx, h, { lit, L, roomCells }) {
  const { u, p } = ctx, dark = night(ctx);
  const R = 6, cx = facadeX(ctx) + 9, cy = L + Math.round(roomCells / 2) - 1;
  const out = [rect(u, cx - R - 1, cy - R - 1, 2 * R + 2, 2 * R + 2, p.woodLight).rounded((R + 1) * u),
    rect(u, cx - R - 0.5, cy - R - 0.5, 2 * R + 1, 2 * R + 1, p.wood).rounded((R + 0.5) * u),
    rect(u, cx - R, cy - R, 2 * R, 2 * R, paperOf(ctx, lit)).rounded(R * u)];
  // The lattice, each bar cut to the circle.
  for (const d of [-4, -2, 0, 2, 4]) {
    const half = Math.sqrt(R * R - d * d) - 0.3;
    out.push(rect(u, cx + d - 0.25, cy - half, 0.5, 2 * half, p.latticeOut), rect(u, cx - half, cy + d - 0.25, 2 * half, 0.5, p.latticeOut));
  }
  if (dark && lit) out.push(glow(u, cx - R - 3, cy - R - 3, 2 * R + 6, 2 * R + 6, LIT_PAPER, 0.16));
  if (ctx.winter) out.push(rect(u, cx - 4, cy - R - 1.75, 8, 1, SNOW).rounded(0.5 * u));
  return out;
}

// ---------------------------------------------------------------------------------------------

// The crown: a copper hip roof gone green, its standing seams down the slope, the ridge with raised
// ends; in the middle a triangular gable (chidori-hafu) of white plaster with a dark lattice and a
// gold pendant under copper bargeboards. Under the eaves a light hinoki fascia, the rafter ends, and
// a lantern every so often along the slatted face. Steam from the baths rises behind.
export function crownRyokan(ctx) {
  const { u, p, cells } = ctx;
  const TOP = 4, EAVE = 18, FACE = 10, h = EAVE + 3 + FACE;
  const n = Math.floor(cells);
  const inset = (y) => Math.round((EAVE - 1 - y) * 1.5);
  const out = [];
  out.push(...steam(ctx, Math.round(cells * 0.1), 7, 1.2, "crown-steam-a"), ...steam(ctx, Math.round(cells * 0.82), 6, 1, "crown-steam-b"));
  for (let y = TOP; y < EAVE; y++) {
    const l = inset(y);
    out.push(rect(u, l, y, cells - 2 * l, 1, y < TOP + 3 ? p.copperHi : p.copper));
  }
  for (let x = 2; x < n - 2; x += 3) {
    let y0 = TOP;
    while (y0 < EAVE && inset(y0) > Math.min(x, n - 1 - x)) y0++;
    if (y0 < EAVE - 1) out.push(rect(u, x, y0, 0.5, EAVE - y0, p.copperSeam));
  }
  out.push(rect(u, 0, EAVE - 2, cells, 2, p.copperDark).opacity(0.35));
  const r0 = inset(TOP) + 1;
  out.push(rect(u, r0, 1, cells - 2 * r0, 3, p.ridge), rect(u, r0, 1, cells - 2 * r0, 0.75, p.ridgeTop));
  for (const ex of [r0 - 2, cells - r0 - 2]) out.push(rect(u, ex, 0, 4, 4, p.ridge), rect(u, ex + 1, 0, 2, 0.75, p.ridgeTop));
  // The gable in the middle of the body.
  const fx = facadeX(ctx), cx = Math.round(ctx.WL + (fx - ctx.WL) / 2);
  const AP = TOP - 1, HW = 15, half = (y) => ((y - AP) / (EAVE - 1 - AP)) * HW;
  for (let y = AP; y < EAVE; y++) {
    const hw = half(y);
    out.push(rect(u, cx - hw - 1.5, y, 2 * hw + 3, 1, p.copperDark));
    if (hw > 1) out.push(rect(u, cx - hw + 0.5, y, 2 * hw - 1, 1, p.plaster));
  }
  for (let d = -HW + 3; d < HW - 2; d += 2) {
    const ys = AP + ((Math.abs(d) + 1.5) / HW) * (EAVE - 1 - AP);
    if (ys < EAVE - 3) out.push(rect(u, cx + d - 0.25, ys, 0.5, EAVE - 3 - ys, p.wood));
  }
  for (let y = AP + 5; y < EAVE - 3; y += 2) {
    const hw = half(y) - 1;
    out.push(rect(u, cx - hw, y, 2 * hw, 0.5, p.wood));
  }
  out.push(rect(u, cx - HW, EAVE - 3, 2 * HW, 1, p.woodLight), rect(u, cx - 1.5, AP + 2, 3, 2.5, p.gold), rect(u, cx - 0.5, AP + 4.5, 1, 1, p.gold));
  // The eaves and the slatted face under them, lanterns along it (FACE holds a whole lantern and its glow after dark: 2..13).
  out.push(rect(u, 0, EAVE, cells, 1, p.woodLight), rect(u, 0, EAVE + 1, cells, 1.5, p.wood));
  for (let x = 0.75; x < cells; x += 2) out.push(rect(u, x, EAVE + 1.25, 1, 1, p.rafterEnd));
  out.push(band(ctx, EAVE + 3, FACE, p.wall), ...bodyTexture(ctx, EAVE + 3, FACE), ...walls(ctx, EAVE + 3, FACE),
    rect(u, 0, EAVE + 2.5, cells, 1, p.slabShadow).opacity(0.6));
  for (let x = ctx.WL + 8; x < fx - 6; x += 26) out.push(...lantern(ctx, x, EAVE + 4));
  if (ctx.winter) {
    // Snow thick on the upper slope with a ragged edge, on the ridge, along the gable's edges and
    // the eaves' lip; icicles hanging from the eaves.
    for (let y = TOP; y < TOP + 4; y++) out.push(rect(u, inset(y), y, cells - 2 * inset(y), 1, SNOW));
    for (let x = inset(TOP + 4); x < n - inset(TOP + 4); x += 3) {
      const d = (bumpy(x, 61) % 3) * 0.75;
      if (d) out.push(rect(u, x, TOP + 4, 3, d, SNOW));
    }
    out.push(rect(u, r0, 0, cells - 2 * r0, 1.25, SNOW), rect(u, r0 - 2, -0.75, 4, 1, SNOW), rect(u, cells - r0 - 2, -0.75, 4, 1, SNOW));
    for (let y = AP; y < EAVE - 1; y++) {
      const hw = half(y);
      out.push(rect(u, cx - hw - 1.5, y - 0.5, 1.5, 0.75, SNOW), rect(u, cx + hw, y - 0.5, 1.5, 0.75, SNOW));
    }
    out.push(rect(u, 0, EAVE - 1, cells, 1, SNOW).opacity(0.9));
    for (let x = 1; x < cells - 1; x += 2.5 + (bumpy(x, 63) % 3)) {
      const len = 1 + (bumpy(x, 67) % 4) * 0.75;
      out.push(rect(u, x, EAVE + 2.5, 0.75, len, ICE).opacity(0.9));
    }
  }
  return { el: div().relative().w(ctx.W).h(h * u).flex_none().children(out), height: h * u, overlap: 8 * u };
}

// ---------------------------------------------------------------------------------------------

// The lobby: the slatted wall over a dressed stone plinth, lattice windows glowing either side; in
// the middle the karahafu porch (a copper roof bowed up to a point, a gold pendant under it) on hinoki
// posts over lattice doors, the noren across them, a lantern under each end, a stepping stone; on
// the left a bamboo fence with the bath's steam over it and the snow-viewing lantern; on the right a
// bench with red felt under a red parasol, the season's tree beyond.
export function lobbyRyokan(ctx) {
  const { u, p, cells } = ctx, dark = night(ctx);
  const x0 = ctx.WL, fx = facadeX(ctx), cx = x0 + Math.round((fx - x0) / 2);
  const PL = 30;
  const plinth = (a, b) => {
    const out = [rect(u, a, PL, b - a, LOBBY_H - PL, p.plinth), rect(u, a, PL, b - a, 0.5, p.stoneTop)];
    for (let x = a + 3; x < b; x += 6) out.push(rect(u, x, PL + 0.5, 0.5, LOBBY_H - PL - 0.5, p.plinthLine));
    return out;
  };
  // A lattice of dark slats over glowing paper, at (x, y), w x hh cells.
  const koshi = (x, y, w, hh) => {
    const out = [rect(u, x - 1, y - 1, w + 2, hh + 2, p.wood), rect(u, x, y, w, hh, paperOf(ctx))];
    for (let bx = x + 0.75; bx < x + w - 0.25; bx += 1.5) out.push(rect(u, bx, y, 0.5, hh, p.wood));
    out.push(rect(u, x, y + Math.round(hh / 2), w, 0.5, p.wood));
    if (dark) out.push(glow(u, x - 2, y - 2, w + 4, hh + 4, LIT_PAPER, 0.14));
    return out;
  };
  const back = [band(ctx, 0, LOBBY_H, p.wall), ...bodyTexture(ctx, 0, PL), ...plinth(x0, fx)];
  const lwx = x0 + 5, lww = cx - 26 - lwx, rwx = cx + 24, rww = Math.min(22, fx - 4 - rwx);
  if (lww >= 8) back.push(...koshi(lwx, 10, lww, 15));
  if (rww >= 8) back.push(...koshi(rwx, 10, rww, 15));
  back.push(rect(u, cx - 11, 10, 22, PL - 10, p.wood), ...koshi(cx - 10, 11, 9.5, PL - 12), ...koshi(cx + 0.5, 11, 9.5, PL - 12));
  const wallsOver = [...koshi(fx + 3, 10, 12, 15), ...plinth(fx, cells), ...plinth(0, x0)];

  const front = [];
  // The stepping stone before the door.
  front.push(rect(u, cx - 8, PL + 1, 16, LOBBY_H + 1 - PL - 1, p.stone), rect(u, cx - 8, PL + 1, 16, 0.75, p.stoneTop));
  // The karahafu porch: posts, a beam, the bowed copper roof with its hinoki fascia, the gable board
  // under the bow with a gold pendant.
  const W = 18;
  front.push(rect(u, cx - 16, 9, 1.5, PL + 2 - 9, p.woodLight), rect(u, cx + 14.5, 9, 1.5, PL + 2 - 9, p.woodLight),
    rect(u, cx - 16, 9, 32, 1, p.woodLight));
  const bow = (x) => {
    const d = Math.abs(x + 0.5 - cx) / W;
    return d < 0.82 ? 2 + 4.5 * Math.pow(d, 0.7) : 2 + 4.5 * Math.pow(0.82, 0.7) - (d - 0.82) * 10;
  };
  for (let x = cx - W; x < cx + W; x++) {
    const t = bow(x);
    front.push(rect(u, x, t + 3.25, 1, Math.max(0, 9 - t - 3.25), p.wood), rect(u, x, t, 1, 2.5, x < cx ? p.copperHi : p.copper),
      rect(u, x, t + 2.5, 1, 0.75, p.woodLight));
    if (ctx.winter) front.push(rect(u, x, t - 1.25, 1, 1.5, SNOW));
  }
  front.push(rect(u, cx - 1.5, 5, 3, 2.5, p.gold), rect(u, cx - 0.5, 7.5, 1, 1, p.gold));
  // The noren: three panels on a rod, a white ring on the middle one.
  front.push(rect(u, cx - 11, 10, 22, 0.75, p.woodLight));
  for (const nx of [cx - 10.5, cx - 3.25, cx + 4]) front.push(rect(u, nx, 10.75, 6.5, 9, p.noren), rect(u, nx, 19, 6.5, 0.75, p.norenHem));
  front.push(rect(u, cx - 2, 13, 4, 4, p.crest).rounded(2 * u), rect(u, cx - 1, 14, 2, 2, p.noren).rounded(u));
  front.push(...lantern(ctx, cx - W - 2.5, 7), ...lantern(ctx, cx + W - 1.5, 7));
  if (dark) front.push(glow(u, cx - 12, 10, 24, 14, LIT_PAPER, 0.22));

  // The bamboo fence on the left, the outdoor bath's steam over it; the snow-viewing lantern.
  const lx = cx - 33, bx0 = x0 + 2, bx1 = lx - 3;
  if (bx1 - bx0 >= 8) {
    const FT = 17;
    front.push(...steam(ctx, bx0 + (bx1 - bx0) / 2 - 2, FT - 3, 1.3, "lobby-steam"));
    for (let x = bx0; x < bx1; x++) {
      front.push(rect(u, x, FT, 1, LOBBY_H + 1 - FT, x % 2 ? p.bambooDark : p.bamboo));
      if (x % 2 === 0) for (let ny = FT + 3 + (x % 4); ny < LOBBY_H; ny += 5) front.push(rect(u, x, ny, 1, 0.5, p.bambooDark));
    }
    front.push(rect(u, bx0 - 0.5, FT - 0.5, bx1 - bx0 + 1, 1, p.bambooDark), rect(u, bx0, FT + 4, bx1 - bx0, 0.75, p.tie),
      rect(u, bx0, FT + 11, bx1 - bx0, 0.75, p.tie));
    if (ctx.winter) front.push(rect(u, bx0 - 0.5, FT - 2, bx1 - bx0 + 1, 2, SNOW).rounded(u));
  }
  if (lx >= x0 + 2) {
    const ly = LOBBY_H + 1 - 11;
    front.push(...pix(u, lx, ly, [
      "....k....",
      "...sss...",
      ".sssssss.",
      "sssssssss",
      ".ddddddd.",
      "..sLLLs..",
      "..sLLLs..",
      "..sssss..",
      ".s..s..s.",
      ".s..s..s.",
      "s...s...s",
    ], { k: p.stoneDark, s: p.stone, d: p.stoneDark, L: dark ? LIT_PAPER : "#4a4440" }));
    if (dark) front.push(glow(u, lx - 2, ly + 3, 13, 8, LIT_PAPER, 0.3));
    if (ctx.winter) front.push(rect(u, lx - 0.75, ly + 0.25, 10.5, 3, SNOW).rounded(1.25 * u), rect(u, lx + 3.5, ly - 0.75, 2, 1.25, SNOW).rounded(0.5 * u));
  }
  // The bench under the red parasol, on the right.
  const sx = cx + 22;
  if (sx + 18 <= fx + 2) {
    const px = sx + 10;
    front.push(rect(u, px, 9, 0.75, LOBBY_H + 1 - 9, p.benchWood));
    for (const [y, w] of [[5, 6], [6, 12], [7, 16], [8, 18]]) front.push(rect(u, px + 0.4 - w / 2, y, w, 1, y === 8 ? p.parasolDark : p.parasol));
    for (let rx = px + 0.4 - 8.5; rx < px + 9; rx += 2) front.push(rect(u, rx, 9, 1, 0.5, p.parasolDark));
    if (ctx.winter) front.push(rect(u, px + 0.4 - 5, 3.75, 10, 1.5, SNOW).rounded(0.75 * u), rect(u, px + 0.4 - 8, 5.5, 16, 0.75, SNOW).opacity(0.9));
    front.push(rect(u, sx, 28, 15, 1.5, p.felt), rect(u, sx, 29.5, 15, 0.5, p.feltDark), rect(u, sx + 1, 30, 1, LOBBY_H + 1 - 30, p.benchWood),
      rect(u, sx + 13, 30, 1, LOBBY_H + 1 - 30, p.benchWood));
    if (ctx.winter) front.push(rect(u, sx, 27.25, 15, 0.75, SNOW));
  }
  const treeX = sx + 20, tree = treeX + 22 <= fx + 4 ? { side: "right", x: treeX } : null;
  return { back, wallsOver, front, tree, spots: {} };
}
