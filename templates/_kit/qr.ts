/**
 * A small QR encoder (ISO/IEC 18004): byte mode, error correction level M, versions 1 to 10, the mask with the lowest
 * penalty. Written here rather than imported so the gallery's one-file copies (which can only import Hyper Elements
 * and React) carry it too. test/qr.test.ts renders labels and decodes their codes with jsQR.
 *
 * qrPath() turns the matrix into one Svg path: a rectangle per run of dark modules in a row.
 */

// Level M: [EC codewords per block, blocks in group 1, data codewords each, blocks in group 2, data codewords each]
const M_BLOCKS: [number, number, number, number, number][] = [
  [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0],
  [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44],
];
const ALIGN: number[][] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

// GF(256), primitive polynomial 0x11d.
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]!;
const mul = (a: number, b: number) => (a && b ? EXP[LOG[a]! + LOG[b]!]! : 0);

function generator(degree: number): number[] {
  let g = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j]!;
      next[j + 1] ^= mul(g[j]!, EXP[i]!);
    }
    g = next;
  }
  return g;
}

function ecc(data: number[], degree: number): number[] {
  const g = generator(degree);
  const r = [...data, ...new Array(degree).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const c = r[i]!;
    if (c) for (let j = 0; j < g.length; j++) r[i + j] ^= mul(g[j]!, c);
  }
  return r.slice(data.length);
}

function bch(value: number, poly: number, bits: number): number {
  const deg = (x: number) => 31 - Math.clz32(x);
  let v = value << (deg(poly));
  while (v && deg(v) >= deg(poly)) v ^= poly << (deg(v) - deg(poly));
  return (value << bits) | v;
}

export function qrMatrix(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    const [, b1, d1, b2, d2] = M_BLOCKS[v - 1]!;
    const capacity = b1 * d1 + b2 * d2;
    const countBits = v < 10 ? 8 : 16;
    if (4 + countBits + bytes.length * 8 <= capacity * 8) {
      version = v;
      break;
    }
  }
  if (!version) throw new Error(`"${text}" is too long for the label's QR code (version 10, level M)`);
  const [ecPer, b1, d1, b2, d2] = M_BLOCKS[version - 1]!;
  const capacity = b1 * d1 + b2 * d2;

  // Data bits.
  const bits: number[] = [];
  const put = (v: number, n: number) => {
    for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1);
  };
  put(0b0100, 4);
  put(bytes.length, version < 10 ? 8 : 16);
  for (const b of bytes) put(b, 8);
  put(0, Math.min(4, capacity * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad = 0; data.length < capacity; pad++) data.push(pad % 2 ? 0x11 : 0xec);

  // Blocks, their EC, interleaved.
  const blocks: number[][] = [];
  let at = 0;
  for (let i = 0; i < b1; i++) blocks.push(data.slice(at, (at += d1)));
  for (let i = 0; i < b2; i++) blocks.push(data.slice(at, (at += d2)));
  const ecs = blocks.map((b) => ecc(b, ecPer));
  const codewords: number[] = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const b of blocks) if (i < b.length) codewords.push(b[i]!);
  for (let i = 0; i < ecPer; i++) for (const e of ecs) codewords.push(e[i]!);

  // Function patterns.
  const size = version * 4 + 17;
  const m: (boolean | null)[][] = Array.from({ length: size }, () => new Array(size).fill(null));
  const fn: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (r: number, c: number, v: boolean) => {
    m[r]![c] = v;
    fn[r]![c] = true;
  };
  const finder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const [rr, cc] = [r0 + r, c0 + c];
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
        set(rr, cc, ring !== 2 && ring !== 4);
      }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  const al = ALIGN[version - 1]!;
  const last = al.length - 1;
  al.forEach((r, i) =>
    al.forEach((c, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return; // under a finder
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
    }),
  );
  set(size - 8, 8, true); // the dark module
  // Reserve format and version areas.
  for (let i = 0; i < 9; i++) {
    if (!fn[8]![i]) set(8, i, false);
    if (!fn[i]![8]) set(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    set(8, size - 1 - i, false);
    set(size - 1 - i, 8, false);
  }
  if (version >= 7)
    for (let i = 0; i < 18; i++) {
      set(Math.floor(i / 3), size - 11 + (i % 3), false);
      set(size - 11 + (i % 3), Math.floor(i / 3), false);
    }

  // Data, in the zigzag.
  const stream: boolean[] = [];
  for (const cw of codewords) for (let i = 7; i >= 0; i--) stream.push(((cw >>> i) & 1) === 1);
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        if (fn[r]![c]) continue;
        m[r]![c] = k < stream.length ? stream[k]! : false;
        k++;
      }
    }
  }

  const MASKS: ((r: number, c: number) => boolean)[] = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  const build = (mask: number): boolean[][] => {
    const out = m.map((row, r) => row.map((v, c) => (fn[r]![c] ? !!v : !!v !== MASKS[mask]!(r, c))));
    const format = bch((0b00 << 3) | mask, 0x537, 10) ^ 0x5412; // level M is 00
    for (let i = 0; i < 15; i++) {
      const bit = ((format >>> i) & 1) === 1;
      // Around the top-left finder (row, column).
      if (i < 6) out[i]![8] = bit;
      else if (i < 8) out[i + 1]![8] = bit;
      else if (i === 8) out[8]![7] = bit;
      else out[8]![14 - i] = bit;
      // Under the top-right finder, and beside the bottom-left one.
      if (i < 8) out[8]![size - 1 - i] = bit;
      else out[size - 15 + i]![8] = bit;
    }
    out[size - 8]![8] = true;
    if (version >= 7) {
      const vbits = bch(version, 0x1f25, 12);
      for (let i = 0; i < 18; i++) {
        const bit = ((vbits >>> i) & 1) === 1;
        out[Math.floor(i / 3)]![size - 11 + (i % 3)] = bit;
        out[size - 11 + (i % 3)]![Math.floor(i / 3)] = bit;
      }
    }
    return out;
  };

  const penalty = (q: boolean[][]): number => {
    let p = 0;
    const lines = [...q, ...q[0]!.map((_, c) => q.map((row) => row[c]!))];
    for (const line of lines) {
      let run = 1;
      for (let i = 1; i <= line.length; i++) {
        if (i < line.length && line[i] === line[i - 1]) run++;
        else {
          if (run >= 5) p += run - 2;
          run = 1;
        }
      }
      const s = line.map((b) => (b ? "1" : "0")).join("");
      for (const pat of ["10111010000", "00001011101"]) for (let i = s.indexOf(pat); i !== -1; i = s.indexOf(pat, i + 1)) p += 40;
    }
    for (let r = 0; r < size - 1; r++)
      for (let c = 0; c < size - 1; c++) {
        const v = q[r]![c];
        if (v === q[r]![c + 1] && v === q[r + 1]![c] && v === q[r + 1]![c + 1]) p += 3;
      }
    const dark = q.flat().filter(Boolean).length;
    p += Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10;
    return p;
  };

  let best = build(0);
  let bestScore = penalty(best);
  for (let mask = 1; mask < 8; mask++) {
    const q = build(mask);
    const score = penalty(q);
    if (score < bestScore) [best, bestScore] = [q, score];
  }
  return best;
}

/** The dark modules as one path in a viewBox of (size + 2 × quiet) units, one unit per module. */
export function qrPath(text: string, quiet = 2): { d: string; size: number } {
  const q = qrMatrix(text);
  const parts: string[] = [];
  q.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (!row[c]) continue;
      let end = c;
      while (end + 1 < row.length && row[end + 1]) end++;
      parts.push(`M${c + quiet} ${r + quiet}h${end - c + 1}v1h-${end - c + 1}z`);
      c = end;
    }
  });
  return { d: parts.join(""), size: q.length + quiet * 2 };
}
