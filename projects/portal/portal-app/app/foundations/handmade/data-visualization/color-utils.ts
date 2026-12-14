/**
 * Shared color utility functions for the dataviz palette page.
 * Centralised to avoid duplication across components.
 */

export function apcaTextColorFor(background: string, light = '#FFFFFF', dark = '#000835'): string {
  return apcaLc(light, background) >= apcaLc(dark, background) ? light : dark;
}

export function textColorFor(background: string): string {
  return apcaTextColorFor(background);
}

export function chartOutlineColor(color: string, style: { text: string; background: string }): string {
  return apcaLc(color, style.background) < 45 ? style.text : apcaTextColorFor(color, style.text, style.background);
}

function hexToRgb8(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.substring(i, i + 2), 16)) as [number, number, number];
}

/**
 * APCA reference sRGB-to-Y conversion.
 * This intentionally uses a simple 2.4 exponent on gamma-encoded channels,
 * matching the `apca-w3` reference implementation.
 */
function apcaSrgbToY(hex: string): number {
  const [r, g, b] = hexToRgb8(hex);
  const simpleExp = (chan: number) => Math.pow(chan / 255, 2.4);
  return 0.2126729 * simpleExp(r) + 0.7151522 * simpleExp(g) + 0.072175 * simpleExp(b);
}

/**
 * Compute signed APCA Lc using polarity-aware exponents.
 * Positive values mean dark text on a light background.
 * Negative values mean light text on a dark background.
 */
export function apcaLcSigned(fg: string, bg: string): number {
  const normBG = 0.56;
  const normTXT = 0.57;
  const revBG = 0.65;
  const revTXT = 0.62;
  const blkThrs = 0.022;
  const blkClmp = 1.414;
  const scaleBoW = 1.14;
  const scaleWoB = 1.14;
  const loBoWoffset = 0.027;
  const loWoBoffset = 0.027;
  const deltaYmin = 0.0005;
  const loClip = 0.1;

  let yFg = apcaSrgbToY(fg);
  let yBg = apcaSrgbToY(bg);

  if (yFg < blkThrs) yFg += Math.pow(blkThrs - yFg, blkClmp);
  if (yBg < blkThrs) yBg += Math.pow(blkThrs - yBg, blkClmp);

  if (Math.abs(yBg - yFg) < deltaYmin) return 0;

  if (yBg > yFg) {
    const sapc = (Math.pow(yBg, normBG) - Math.pow(yFg, normTXT)) * scaleBoW;
    return (sapc < loClip ? 0 : sapc - loBoWoffset) * 100;
  }

  const sapc = (Math.pow(yBg, revBG) - Math.pow(yFg, revTXT)) * scaleWoB;
  return (sapc > -loClip ? 0 : sapc + loWoBoffset) * 100;
}

/** Compute the APCA Lc magnitude between a foreground and background color. */
export function apcaLc(fg: string, bg: string): number {
  return Math.abs(apcaLcSigned(fg, bg));
}

/**
 * Simple deterministic pseudo-random number generator (mulberry32).
 * Use instead of Math.random() for reproducible chart data.
 */
export function seededRandom(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
