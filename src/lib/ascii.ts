/**
 * Pure image -> ASCII transcoder.
 *
 * No React, no JSX — this module is safe to import from a server component
 * because it never touches the DOM at module scope. Only the functions that
 * *need* `document`/`Image` reach for them, and only when actually called
 * (which should always be client-side, e.g. inside a `useEffect`).
 */

/** Target character-grid width used when a caller doesn't pass `cols`. */
const DEFAULT_COLS = 72;

/**
 * Monospace glyphs are roughly twice as tall as they are wide. To keep a
 * transcoded frame from looking vertically stretched we shrink the sampled
 * row count relative to the column count by this factor before we ever
 * touch a canvas.
 */
const CHAR_ASPECT = 0.5;

/** Assumed image aspect ratio (height / width) used by `asciiFallback` when no `rows` is given. */
const FALLBACK_ASPECT = 0.75;

/**
 * Default character ramp, ordered from the least visual weight (space, for
 * dark input luminance) to the most (`@`, for light input luminance). This
 * reads correctly with the site's ascii layer, which renders in a pale
 * foreground colour on a near-black surface: sparse glyphs let the dark
 * background show through, dense glyphs read as "bright".
 */
export const ASCII_RAMP = " .:-=+*#%@";

/**
 * A denser 70-character ramp (the classic Paul Bourke set, reversed to the
 * same sparse -> dense direction as `ASCII_RAMP`) for callers who want
 * finer luminance gradation at the cost of a busier glyph field.
 */
export const ASCII_RAMP_DENSE =
  " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

/** Options accepted by {@link imageToAscii}. */
export type AsciiOptions = {
  /** Character-grid width. Row count is derived from the image's aspect ratio. Default 72. */
  cols?: number;
  /** Character ramp to sample into. Defaults to {@link ASCII_RAMP}. */
  ramp?: string;
  /** Flip the luminance mapping (light input -> sparse glyph). Default false. */
  invert?: boolean;
  /** Multiplier applied around the 0.5 midpoint before ramp lookup. >1 punches up contrast, <1 flattens it. Default 1. */
  contrast?: number;
};

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Number of output rows for a given column count and source aspect ratio (height / width). */
function computeRows(cols: number, aspect: number): number {
  return Math.max(1, Math.round(cols * aspect * CHAR_ASPECT));
}

/**
 * Draws `img` onto an offscreen canvas at a small target grid, reads the
 * pixels back, and maps each cell's luminance onto a character ramp.
 *
 * Luminance uses the standard Rec. 709 coefficients
 * (`0.2126r + 0.7152g + 0.0722b`), composited against a mid-grey backdrop
 * for any alpha transparency so translucent pixels don't collapse to pure
 * black. Rows are derived from `cols` and the image's own aspect ratio,
 * corrected for monospace glyphs being ~2x taller than wide.
 *
 * Must be called client-side (it creates a `<canvas>`). If `document` is
 * unavailable, or the canvas read fails (e.g. a tainted cross-origin
 * canvas), this falls back to {@link asciiFallback} seeded on `img.src`
 * rather than throwing.
 */
export function imageToAscii(img: HTMLImageElement, opts: AsciiOptions = {}): string {
  const { cols = DEFAULT_COLS, ramp = ASCII_RAMP, invert = false, contrast = 1 } = opts;

  const naturalWidth = img.naturalWidth || img.width;
  const naturalHeight = img.naturalHeight || img.height;
  if (!naturalWidth || !naturalHeight) {
    return asciiFallback(img.src || "ascii", cols);
  }

  const rows = computeRows(cols, naturalHeight / naturalWidth);

  if (typeof document === "undefined") {
    return asciiFallback(img.src || "ascii", cols, rows);
  }

  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return asciiFallback(img.src || "ascii", cols, rows);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, cols, rows);

  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, cols, rows).data;
  } catch {
    // Cross-origin canvases that fail the crossOrigin handshake throw a
    // SecurityError on read. Degrade gracefully instead of crashing.
    return asciiFallback(img.src || "ascii", cols, rows);
  }

  const rampChars = Array.from(ramp);
  const lastIndex = rampChars.length - 1;
  const lines: string[] = new Array(rows);

  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3] / 255;

      let luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      luminance = luminance * a + 0.5 * (1 - a); // matte transparent pixels to mid-grey
      luminance = clamp01(0.5 + (luminance - 0.5) * contrast);
      if (invert) luminance = 1 - luminance;

      line += rampChars[Math.round(luminance * lastIndex)];
    }
    lines[y] = line;
  }

  return lines.join("\n");
}

/**
 * Loads an image for transcoding. Sets `crossOrigin = "anonymous"` so the
 * resulting canvas isn't tainted, and resolves with the loaded
 * `HTMLImageElement` (or rejects on load failure / non-browser environment).
 *
 * Client-side only — call it from an effect, never at module scope.
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || typeof Image === "undefined") {
      reject(new Error("loadImage() requires a browser environment"));
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/** Sparse -> dense block glyphs used by {@link asciiFallback}, biased toward the sparse end. */
const FALLBACK_GLYPHS = [" ", "·", "░", "▒", "▓", "█"] as const;

/**
 * djb2-ish string hash -> unsigned 32-bit seed. Same string always produces
 * the same seed, which is what lets the fallback art match between server
 * and client renders.
 */
function hashString(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}

/** Deterministic mulberry32 PRNG — no `Math.random()`, so output is reproducible from a seed alone. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickFallbackGlyph(r: number): string {
  if (r < 0.55) return FALLBACK_GLYPHS[0];
  if (r < 0.75) return FALLBACK_GLYPHS[1];
  if (r < 0.87) return FALLBACK_GLYPHS[2];
  if (r < 0.94) return FALLBACK_GLYPHS[3];
  if (r < 0.98) return FALLBACK_GLYPHS[4];
  return FALLBACK_GLYPHS[5];
}

/**
 * Deterministic, seeded block-glyph static — the placeholder shown before a
 * real transcode resolves, or when one fails outright. Same `seed` (e.g. the
 * image's `src`) always produces the same pattern, on server or client, so
 * there's no hydration mismatch and never an empty box.
 *
 * Uses a tiny mulberry32 PRNG seeded from a string hash — deliberately not
 * `Math.random()`, which would diverge between server and client renders.
 */
export function asciiFallback(seed: string, cols: number = DEFAULT_COLS, rows?: number): string {
  const resolvedRows = rows ?? computeRows(cols, FALLBACK_ASPECT);
  const random = mulberry32(hashString(seed));

  const lines: string[] = new Array(resolvedRows);
  for (let y = 0; y < resolvedRows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      line += pickFallbackGlyph(random());
    }
    lines[y] = line;
  }
  return lines.join("\n");
}
