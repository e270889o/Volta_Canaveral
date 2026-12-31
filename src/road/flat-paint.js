// Shared marking buffers. The optional cutter follows terrain in the full city.
import * as THREE from 'three';

export const WHITE = [152, 150, 143], YELLOW = [158, 104, 10], BLUE = [18, 58, 114], GREEN = [24, 84, 48]; // out of 255, as light reflected (not screen values)
const BL = 512, Y = .010;

class Buf { constructor() { this.n = 0; this.c = 4096; this.P = new Float32Array(this.c * 3); this.U = new Float32Array(this.c * 3); this.C = new Uint8Array(this.c * 4); this.I = []; }
  v(x, z, u, v, c, w, h = .05) { if (this.n === this.c) { this.c *= 2; for (const k of 'PUC') { const a = new this[k].constructor(this[k].length * 2); a.set(this[k]); this[k] = a; } } const n = this.n++; this.P[n * 3] = x; this.P[n * 3 + 1] = Y; this.P[n * 3 + 2] = z; this.U[n * 3] = u; this.U[n * 3 + 1] = v * h; this.U[n * 3 + 2] = h; this.C[n * 4] = c[0]; this.C[n * 4 + 1] = c[1]; this.C[n * 4 + 2] = c[2]; this.C[n * 4 + 3] = w * 255; return n; } }
export class FlatPaint {
  constructor() { this.b = new Map(); }
  at(x, z) { const k = Math.floor(x / BL) + ',' + Math.floor(z / BL); let b = this.b.get(k); if (!b) this.b.set(k, b = new Buf()); return b; }
  /** A straight mark centred on x, z: `len` metres along (dx, dz) and `wid` across. wear: .15 fresh to .5 nearly gone. */
  mark(x, z, dx, dz, len, wid, c = WHITE, wear = .3) { const b = this.at(x, z), l = len / 2, h = wid / 2, o = b.v(x - dx * l + dz * h, z - dz * l - dx * h, 0, -1, c, wear, h); b.v(x + dx * l + dz * h, z + dz * l - dx * h, len, -1, c, wear, h); b.v(x + dx * l - dz * h, z + dz * l + dx * h, len, 1, c, wear, h); b.v(x - dx * l - dz * h, z - dz * l + dx * h, 0, 1, c, wear, h); b.I.push(o, o + 2, o + 1, o, o + 3, o + 2); }
  bar(x1, z1, x2, z2, wid, c, wear) { const L = Math.hypot(x2 - x1, z2 - z1); if (L > .02) this.mark((x1 + x2) / 2, (z1 + z2) / 2, (x2 - x1) / L, (z2 - z1) / L, L, wid, c, wear); }
  /** A line that follows flat points [x, z, ...], shifted sideways by off (plus is right). */
  line(p, off, wid, c = WHITE, wear = .3, from = 0, to = p.length / 2 - 1) { if (to <= from) return; const b = this.at(p[from * 2], p[from * 2 + 1]); let s = 0, o = 0; for (let k = from; k <= to; k++) { const a = Math.max(from, k - 1), q = Math.min(to, k + 1); let x1 = p[k * 2] - p[a * 2], z1 = p[k * 2 + 1] - p[a * 2 + 1], x2 = p[q * 2] - p[k * 2], z2 = p[q * 2 + 1] - p[k * 2 + 1]; const l1 = Math.hypot(x1, z1), l2 = Math.hypot(x2, z2); if (l1 < 1e-5) { x1 = x2; z1 = z2; } if (l2 < 1e-5) { x2 = x1; z2 = z1; } const m1 = Math.hypot(x1, z1) || 1, m2 = Math.hypot(x2, z2) || 1; let nx = -(z1 / m1 + z2 / m2), nz = x1 / m1 + x2 / m2; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; const cs = 1 / Math.max(.5, nx * -z1 / m1 + nz * x1 / m1); s += l1; const A = (off - wid / 2) * cs, B = (off + wid / 2) * cs; o = b.v(p[k * 2] + nx * A, p[k * 2 + 1] + nz * A, s, -1, c, wear, wid / 2); b.v(p[k * 2] + nx * B, p[k * 2 + 1] + nz * B, s, 1, c, wear, wid / 2); if (k > from) b.I.push(o - 2, o - 1, o, o, o - 1, o + 1); } }
  *build(mat, put, terrain) {
    const out = [];
    for (const b of this.b.values()) {
      let P = b.P.slice(0, b.n * 3), U = b.U.slice(0, b.n * 3), C = b.C.slice(0, b.n * 4), I = b.I;
      if (terrain) {
        const r = yield* terrain(P, I, { aU: [U, 3], aP: [C, 4] });
        P = r.P; I = r.I; U = r.more.aU[0];
        const paint = r.more.aP[0]; C = new Uint8Array(paint.length);
        for (let i = 0; i < C.length; i++) C[i] = Math.round(paint[i]);
      }
      const g = new THREE.BufferGeometry(), n = P.length / 3, N = new Int8Array(n * 4);
      for (let i = 1; i < N.length; i += 4) N[i] = 127;
      g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true));
      g.setAttribute('aU', new THREE.BufferAttribute(U, 3)); g.setAttribute('aP', new THREE.BufferAttribute(C, 4, true));
      g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(I) : new Uint16Array(I), 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1; put(m); out.push(m); yield;
    }
    this.b = null; return out;
  }
}
