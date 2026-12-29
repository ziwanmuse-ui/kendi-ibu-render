// story.js "Kendi Ibu" — 27 shot, 66,76 dtk, voice terkunci mulai detik 0.
// Pola: Diremehkan. Ibu 63 nostalgia, anak 38 meremehkan, kendi menang tanpa istilah berat.
import { clamp, lerp, ramp, sin, abs, q, E, pop, dip, cam, K, m, Bk, JL, TX, potret, film } from './director.js';
import { DALAM, DALAM_KILAP } from './lighting.js';

export const TOTAL = 2003;
const ST = [
  ['A01', 0], ['A02', 60], ['A03', 144], ['A04', 219], ['A05', 282], ['A06', 363],
  ['A07', 444], ['A08', 507], ['A09', 585], ['A10', 639], ['A11', 747], ['A12', 819],
  ['A13', 885], ['A14', 945], ['A15', 999], ['A16', 1047], ['A17', 1098], ['A18', 1164],
  ['A19', 1239], ['A20', 1317], ['A21', 1410], ['A22', 1509], ['A23', 1611], ['A24', 1668],
  ['A25', 1716], ['A26', 1791], ['A27', 1871],
];
const TR = {
  A02: ['W', 1, 0], A04: ['Z'], A08: ['Z'], A11: ['W', -1, 0.15], A14: ['W', 1, -0.1],
  A19: ['Z'], A22: ['W', 0, -1], A26: ['W', -1, 0], A27: ['Z'],
};

// ---------- tokoh konsisten ----------
const ANAK = { cloth: '#2f6f8f', pant: '#35405e', skin: '#d99a6c', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'A', bx: 'mGaris', shoe: '#f2f0ea', seed: 5, L: 'down', R: 'down' };
const IBU = { cloth: '#8e3b46', pant: '#5a4636', skin: '#d8a078', hat: 'bun', hair: '#8a8494', bx: 'daster', apron: '#f4ead2', specs: 1, shoe: '#7a4a2c', seed: 9, L: 'down', R: 'down' };
const IBU_KECIL = { cloth: '#fff6e6', pant: '#c9342c', skin: '#e2a878', hat: 'hair', hair: '#2a2230', h0: 'rambutAnak', bx: 'tasSekolah', mid: 'rokSekolah', shoe: '#1d1a24', seed: 9, L: 'down', R: 'down' };
const NENEK = { cloth: '#6a5138', pant: '#4a3a30', skin: '#c98a5e', hat: 'bun', hair: '#d8d4cc', bx: 'daster', apron: '#e8dcc2', specs: 1, shoe: '#5a3a28', seed: 12, L: 'down', R: 'down' };

// ---------- set dapur kini ----------
const KENDI = { p: [-1.72, 0.722, -1.62], r: [0, 0.35, 0] };
const DASAR = {
  meja: { p: [0.45, 0, 0.95], r: [0, -0.06, 0] },
  kursiK0: { p: [-0.42, 0, 0.95], r: [0, 1.35, 0] },
  kursiK1: { p: [1.32, 0, 0.9], r: [0, -1.45, 0] },
  kulkas: { p: [1.98, 0, -1.38], r: [0, -0.08, 0] },
  kipas: { p: [1.82, 0, 0.78], r: [0, -0.38, 0] },
};
const P = (extra = {}) => ({ ...DASAR, kendi: KENDI, ...extra });
const PANAS = { ...DALAM, sun: '#ffd9a0', sunI: 6.4, ex: 0.74, sat: 1.12, hemi: 3.25 };
const LALU = { ...DALAM, sun: '#ffc98a', sunI: 6.0, ex: 0.72, sat: 1.14, hemi: 2.9, fog: '#f2ddba' };
const ADEM = { ...DALAM_KILAP, sun: '#ffe9c4', ex: 0.7, sat: 1.08 };
const bicara = (s, a, b) => q(clamp(0.18 + 0.3 * abs(sin(s * 9.5)), 0, 0.55) * ramp(s, a, a + 0.12) * (1 - ramp(s, b - 0.12, b)));

const N = {
  // A01 0,0-2,0 HOOK: kendi kiri vs tumbler mahal di tangan anak, langsung konflik.
  A01: (f, l, s) => ({
    cam: K(s, [[0, cam([0.05, 1.36, 4.12], [-0.38, 1.02, -1.12], 50, -1.5)], [2, cam([-0.05, 1.33, 3.86], [-0.44, 1.01, -1.18], 50, 0), 'lin']]),
    foc: [-1.15, 1.05, -1.15], ap: 0.0015, sh: [0, 0, -0.8], light: ADEM,
    world: { p: P(), kipas: s * 1.4, pita: 0.08 * sin(s * 2.2) },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'hold', facing: q(0.35), look: q(0.65) }, [-0.88, 0, -1.02], 0.96),
      m({ ...ANAK, expr: 'songongAnak', open: bicara(s, 0.05, 1.9), L: 'point', R: 'pegangEs', hr: 'tumblerMahal', facing: q(-0.28), look: q(-0.8), headTilt: q(-4) }, [0.36, 0, -0.62]),
    ],
  }),
  // A02 2,0-4,8 Anak jumawa dengan tumbler; kendi tetap terlihat di latar kiri.
  A02: (f, l, s) => ({
    cam: K(s, [[2, cam([1.5, 1.36, 2.62], [0.42, 1.14, -0.82], 46, 1.5)], [4.8, cam([1.34, 1.32, 2.38], [0.4, 1.12, -0.85], 46, 0), 'lin']]),
    foc: [0.72, 1.25, -0.62], ap: 0.0016, sh: [0.4, 0, -0.8], light: DALAM,
    world: { p: P(), kipas: s * 1.4, pita: 0.08 * sin(s * 2.2) },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'down', facing: q(0.5), look: q(0.7) }, [-1.18, 0, -1.15], 0.96),
      m({ ...ANAK, expr: 'songongAnak', open: bicara(s, 2.1, 4.7), L: 'hip', R: 'angkat', hr: 'tumblerMahal', facing: q(-0.18), look: q(-0.45), headTilt: q(-5), py: q(5 * dip(s, 4.39, 6)) }, [0.52, 0, -0.62]),
    ],
  }),
  // A03 4,8-7,3 Ibu tidak menjawab; ambil gelas dengan tenang.
  A03: (f, l, s) => ({
    cam: K(s, [[4.8, cam([0.18, 1.36, 2.42], [-1.12, 1.1, -1.18], 46, 0)], [7.3, cam([0.02, 1.32, 2.18], [-1.2, 1.08, -1.22], 46, -1), 'lin']]),
    foc: [-1.35, 1.15, -1.1], ap: 0.0015, sh: [-1, 0, -1], light: DALAM,
    world: { p: P({ gelas: { p: [-0.92, 0.92, -1.92] } }), kipas: s * 1.3 },
    act: [
      m({ ...ANAK, expr: 'bingung', L: 'hip', R: 'down', facing: q(-0.65), look: q(-0.9) }, [0.58, 0, -0.55]),
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'reach', facing: q(0.42), look: q(0.55), nd: q(7) }, [-1.05, 0, -1.05], 0.96),
    ],
  }),
  // A04 7,3-9,4 Tuang air kendi ke gelas, dekat dan jelas.
  A04: (f, l, s) => { const u = E(s, 7.45, 8.15); return {
    cam: K(s, [[7.3, cam([-0.58, 1.36, 0.32], [-1.6, 1.1, -1.9], 44, 1)], [9.4, cam([-0.72, 1.32, 0.08], [-1.64, 1.09, -1.92], 44, 0), 'lin']]),
    foc: [-1.55, 1.12, -1.9], ap: 0.0018, sh: [-1.4, 0, -1.6], light: ADEM,
    world: { p: { ...DASAR, kendi: { p: [-1.88, 1.18 + 0.05 * u, -1.92], r: [0, 0.25, -0.68 * u] }, gelas: { p: [-1.34, 0.92, -1.9], s: 1.25 }, tuang: { p: [-1.42, 0.99, -1.88], s: q(0.25 + 0.75 * u) } }, kipas: s * 1.2 },
    act: [m({ ...IBU, expr: 'ibuTenang', L: 'hold', R: 'reach', facing: q(0.25), look: q(0.35), nd: q(10), lean: q(-4) }, [-1.78, 0, -1.28], 0.96)],
  }; },
  // A05 9,4-12,1 "Minum dulu." Anak minum, kaget adem.
  A05: (f, l, s) => { const minum = ramp(s, 10.45, 10.75) * (1 - ramp(s, 11.35, 11.65)); return {
    cam: K(s, [[9.4, cam([0.05, 1.36, 3.28], [-0.24, 1.09, -0.9], 48, 0)], [12.1, cam([-0.05, 1.33, 3.04], [-0.28, 1.08, -0.92], 48, -1), 'lin']]),
    foc: [0.15, 1.2, -0.7], ap: 0.0015, sh: [0, 0, -0.8], light: DALAM,
    world: { p: P({ tumbler: { p: [0.95, 0.745, 0.78] }, ademFX: { p: [0.3, 0.82, -0.3], s: q(0.25 + 0.35 * ramp(s, 11.55, 12.0)) } }), kipas: s * 1.25 },
    act: [
      m({ ...IBU, expr: 'ibuTenang', open: bicara(s, 9.44, 10.36), L: 'down', R: 'serve', facing: q(0.55), look: q(0.8) }, [-0.72, 0, -0.82], 0.96),
      m({ ...ANAK, expr: s < 11.55 ? 'bingung' : 'ademKaget', R: [72, 18, 24, -28 - 82 * minum, 1], hr: 'gelasAir', py: q(-18 * minum), L: 'down', facing: q(-0.35), look: q(-0.55), headTilt: q(7 * minum), cr: q(10 * dip(s, 11.65, 7)) }, [0.48, 0, -0.62]),
    ],
  }; },
  // A06 12,1-14,8 Anak bertanya, kendi di antara mereka.
  A06: (f, l, s) => ({
    cam: K(s, [[12.1, cam([0.32, 1.38, 3.62], [-0.42, 1.08, -1.02], 48, 1)], [14.8, cam([0.22, 1.35, 3.38], [-0.48, 1.07, -1.05], 48, 0), 'lin']]),
    foc: [-0.45, 1.12, -0.95], ap: 0.0014, sh: [-0.4, 0, -0.9], light: DALAM,
    world: { p: P({ tumbler: { p: [0.98, 0.745, 0.78] }, gelas: { p: [0.25, 0.745, 0.82] } }), kipas: s * 1.25 },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'hold', facing: q(0.45), look: q(0.65) }, [-0.95, 0, -1.0], 0.96),
      m({ ...ANAK, expr: 'bingung', open: bicara(s, 12.18, 14.74), L: 'open', R: 'tunjukBawah', facing: q(-0.55), look: q(-0.9), headTilt: q(5) }, [0.52, 0, -0.62]),
    ],
  }),
  // A07 14,8-16,9 Tangan ibu di leher kendi; nostalgia mulai.
  A07: (f, l, s) => ({
    cam: K(s, [[14.8, cam([-0.82, 1.34, 1.18], [-1.72, 1.07, -1.48], 44, -1)], [16.9, cam([-0.98, 1.3, 0.92], [-1.78, 1.06, -1.52], 44, 0), 'lin']]),
    foc: [-1.8, 1.12, -1.58], ap: 0.0017, sh: [-1.8, 0, -1.4], light: { ...DALAM, sun: '#ffdca8', ex: 0.72, sat: 1.1 },
    world: { p: P(), kipas: s * 1.1 },
    act: [m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'reach', facing: q(-0.18), look: q(-0.35), nd: q(8), headTilt: q(4) }, [-1.28, 0, -1.1], 0.96)],
  }),
  // A08 16,9-19,5 Flashback: ibu kecil pulang sekolah masuk dapur nenek.
  A08: (f, l, s) => { const j = JL(s * 1.15), x = 60.62 - 0.38 * ramp(s, 16.9, 19.4); return {
    cam: K(s, [[16.9, cam([60.0, 1.26, 3.18], [59.98, 0.94, -1.05], 48, 1)], [19.5, cam([59.96, 1.22, 2.96], [59.96, 0.92, -1.08], 48, 0), 'lin']]),
    foc: [60.25, 0.95, -0.8], ap: 0.0014, sh: [60, 0, -0.8], light: LALU,
    world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] } } },
    act: [
      m({ ...NENEK, expr: 'ibuTenang', L: 'down', R: 'hold', facing: q(-0.45), look: q(-0.7) }, [60.88, 0, -1.62], 0.92),
      m({ ...IBU_KECIL, expr: 'santai', ...j, facing: q(-0.35), look: q(-0.75), sweat: 1 }, [x, 0, -0.62], 0.68),
    ],
  }; },
  // A09 19,5-21,3 Tas masih di punggung, sepatu belum dilepas; kamera rendah.
  A09: (f, l, s) => ({
    cam: K(s, [[19.5, cam([60.68, 0.42, 1.7], [60.28, 0.36, -0.72], 46, 2)], [21.3, cam([60.6, 0.45, 1.54], [60.26, 0.38, -0.74], 46, 0), 'lin']]),
    foc: [60.38, 0.62, -0.62], ap: 0.0016, sh: [60.2, 0, -0.8], light: LALU,
    world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] } } },
    act: [m({ ...IBU_KECIL, expr: 'fokus', L: 'down', R: 'reach', facing: q(-0.42), look: q(-0.8), nd: q(5) }, [60.3, 0, -0.55], 0.68)],
  }),
  // A10 21,3-24,9 Ibu kecil langsung minum; nenek latar, kendi tujuan.
  A10: (f, l, s) => { const minum = ramp(s, 22.4, 22.8) * (1 - ramp(s, 24.25, 24.7)); return {
    cam: K(s, [[21.3, cam([59.72, 1.16, 1.95], [59.42, 0.9, -1.25], 46, -1)], [24.9, cam([59.62, 1.12, 1.78], [59.4, 0.89, -1.27], 46, 0), 'lin']]),
    foc: [59.35, 1.0, -1.25], ap: 0.0015, sh: [59.6, 0, -1.2], light: LALU,
    world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] }, ademFX: { p: [59.45, 0.42, -0.8], s: q(0.18 + 0.18 * minum) } } },
    act: [
      m({ ...NENEK, expr: 'ibuTenang', L: 'down', R: 'down', facing: q(-0.55), look: q(-0.8) }, [60.55, 0, -1.7], 0.92),
      m({ ...IBU_KECIL, expr: minum > 0.4 ? 'santai' : 'fokus', R: [70, 16, 22, -24 - 78 * minum, 1], hr: 'gelasAir', py: q(-16 * minum), L: 'down', facing: q(-0.28), look: q(-0.5), headTilt: q(6 * minum) }, [59.45, 0, -1.0], 0.68),
    ],
  }; },
  // A11 24,9-27,3 Kembali kini: kendi diam di pojok sejak pagi, cahaya bergerak pelan.
  A11: (f, l, s) => ({
    cam: K(s, [[24.9, cam([-0.72, 1.24, 1.48], [-1.82, 1.01, -1.58], 44, 1.5)], [27.3, cam([-0.88, 1.2, 1.22], [-1.84, 1.0, -1.6], 44, 0), 'lin']]),
    foc: [-1.85, 1.05, -1.62], ap: 0.0016, sh: [-1.9, 0, -1.4], light: { ...PANAS, az: q(158 + 10 * ramp(s, 24.9, 27.3)) },
    world: { p: P({ tumbler: { p: [0.98, 0.745, 0.78] } }), kipas: s * 1.1 },
    act: [],
  }),
  // A12 27,3-29,5 Bukan kulkas, bukan listrik: silang merah + kabel dicabut.
  A12: (f, l, s) => ({
    cam: K(s, [[27.3, cam([0.72, 1.38, 3.85], [0.82, 1.05, -1.18], 48, 0)], [29.5, cam([0.84, 1.35, 3.62], [0.88, 1.04, -1.2], 48, -1), 'lin']]),
    foc: [1.25, 1.08, -1.25], ap: 0.0014, sh: [0.8, 0, -1], light: DALAM,
    world: { p: P({ silang: { p: [1.98, 1.05, -1.02], s: q(0.8 + 0.5 * pop(s, 27.65, 0.25, 1.2)) }, kabelPutus: { p: [0.82, 0.02, 0.22], r: [0, -0.35, 0], s: 1.9 } }), kipas: s * 1.15 },
    act: [m({ ...ANAK, expr: 'bingung', L: 'down', R: 'point', facing: q(0.55), look: q(0.9), headTilt: q(4) }, [0.42, 0, -0.58])],
  }),
  // A13 29,5-31,6 Dapur panas-panasnya: lebar, jendela terang, keringat.
  A13: (f, l, s) => ({
    cam: K(s, [[29.5, cam([0.22, 1.54, 4.32], [-0.28, 1.07, -1.22], 47, 1)], [31.6, cam([0.05, 1.5, 4.08], [-0.36, 1.06, -1.25], 47, 0), 'lin']]),
    foc: [-0.35, 1.1, -1.0], ap: 0.0011, sh: [0, 0, -0.9], light: PANAS,
    world: { p: P({ panasFX: { p: [-1.55, 1.05, -2.15], s: 1.25 } }), kipas: s * 1.0, pita: 0.05 * sin(s * 1.7) },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'down', facing: q(0.35), look: q(0.55), sweat: 1 }, [-0.88, 0, -0.92], 0.96),
      m({ ...ANAK, expr: 'pasrah', L: 'down', R: 'eye', facing: q(-0.25), look: q(-0.45), sweat: 1, headTilt: q(-5) }, [0.72, 0, -0.58]),
    ],
  }),
  // A14 31,6-33,3 Kipas muter kayak ogah: dekat, bilah lambat, pita hampir diam.
  A14: (f, l, s) => ({
    cam: K(s, [[31.6, cam([0.92, 1.3, 3.0], [1.68, 1.04, 0.52], 45, -1.5)], [33.3, cam([1.04, 1.26, 2.78], [1.72, 1.04, 0.55], 45, 0), 'lin']]),
    foc: [1.82, 1.08, 0.78], ap: 0.0016, sh: [1.2, 0, 0], light: PANAS,
    world: { p: P(), kipas: 31.6 + (s - 31.6) * 1.15, pita: q(0.05 + 0.05 * sin(s * 1.4)) },
    act: [m({ ...ANAK, expr: 'pasrah', L: 'hip', R: 'down', facing: q(0.72), look: q(0.95), sweat: 1 }, [0.62, 0, -0.42])],
  }),
  // A15 33,3-34,9 "Dikasih es ya?" Es imajiner muncul di atas gelas.
  A15: (f, l, s) => ({
    cam: K(s, [[33.3, cam([0.98, 1.34, 2.58], [0.24, 1.1, -0.76], 46, 1)], [34.9, cam([0.86, 1.31, 2.36], [0.2, 1.09, -0.8], 46, 0), 'lin']]),
    foc: [0.35, 1.14, -0.68], ap: 0.0015, sh: [0.2, 0, -0.8], light: DALAM,
    world: { p: P({ gelas: { p: [0.2, 0.745, 0.8], s: 1.2 }, esBatu: { p: [0.2, 1.05, 0.72], s: q(0.35 + 0.65 * pop(s, 34.35, 0.22, 1.25)) } }), kipas: s * 1.1 },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'down', facing: q(0.5), look: q(0.7) }, [-0.78, 0, -0.88], 0.96),
      m({ ...ANAK, expr: 'kepo', open: bicara(s, 33.3, 34.81), L: 'down', R: 'tunjukBawah', facing: q(-0.45), look: q(-0.75), headTilt: q(5) }, [0.42, 0, -0.58]),
    ],
  }),
  // A16 34,9-36,6 Ibu geleng. "Nggak."
  A16: (f, l, s) => { const geleng = sin(clamp((s - 34.95) / 1.45, 0, 1) * Math.PI * 3) * (1 - ramp(s, 36.25, 36.6)); return {
    cam: K(s, [[34.9, cam([-0.05, 1.34, 2.28], [-0.9, 1.16, -0.94], 45, 0)], [36.6, cam([-0.16, 1.31, 2.06], [-0.94, 1.15, -0.96], 45, -1), 'lin']]),
    foc: [-0.92, 1.22, -0.88], ap: 0.0016, sh: [-0.7, 0, -0.9], light: DALAM,
    world: { p: P({ esBatu: { p: [0.2, 1.05, 0.72], s: q(0.9 * (1 - ramp(s, 35.0, 35.45))) }, silang: { p: [0.02, 1.18, 0.42], s: q(0.55 * pop(s, 35.15, 0.2, 1.15)) } }), kipas: s * 1.1 },
    act: [m({ ...IBU, expr: 'ibuMenang', open: bicara(s, 35.99, 36.49), L: 'hip', R: 'down', facing: q(0.28 + 0.34 * geleng), look: q(0.45 + 0.4 * geleng), headTilt: q(5 * geleng) }, [-0.78, 0, -0.88], 0.96)],
  }; },
  // A17 36,6-38,8 "Di rumah nenekmu juga begini." Ibu menunjuk kendi, cahaya menghangat.
  A17: (f, l, s) => ({
    cam: K(s, [[36.6, cam([-0.18, 1.34, 2.88], [-1.22, 1.07, -1.22], 46, -1)], [38.8, cam([-0.34, 1.31, 2.64], [-1.34, 1.06, -1.28], 46, 0), 'lin']]),
    foc: [-1.45, 1.1, -1.25], ap: 0.0014, sh: [-1, 0, -1], light: { ...DALAM, sun: '#ffdca8', ex: 0.73, sat: 1.12 },
    world: { p: P(), kipas: s * 1.05 },
    act: [
      m({ ...ANAK, expr: 'bingung', L: 'down', R: 'down', facing: q(-0.7), look: q(-0.95) }, [0.72, 0, -0.55]),
      m({ ...IBU, expr: 'ibuTenang', open: bicara(s, 36.65, 38.79), L: 'point', R: 'hold', facing: q(0.3), look: q(0.5), headTilt: q(3) }, [-0.92, 0, -0.98], 0.96),
    ],
  }),
  // A18 38,8-41,3 Anak pegang badan kendi. "Lembap." Tetes terlihat.
  A18: (f, l, s) => ({
    cam: K(s, [[38.8, cam([-0.68, 1.28, 1.32], [-1.72, 1.01, -1.52], 44, 1)], [41.3, cam([-0.84, 1.24, 1.06], [-1.78, 1.0, -1.56], 44, 0), 'lin']]),
    foc: [-1.85, 1.02, -1.6], ap: 0.0017, sh: [-1.8, 0, -1.4], light: ADEM,
    world: { p: P({ uapFX: { p: [-1.72, 0.72, -1.62], s: q(0.55 + 0.3 * ramp(s, 40.75, 41.2)) } }), kipas: s * 1.05 },
    act: [m({ ...ANAK, expr: s < 40.8 ? 'fokus' : 'ademKaget', open: bicara(s, 40.83, 41.22), L: 'down', R: [82, 52, 168, 30, 1], facing: q(-0.55), look: q(-0.9), nd: q(9), lean: q(-5) }, [-1.02, 0, -0.92])],
  }),
  // A19 41,3-43,9 Macro dinding tanah liat penuh pori kecil.
  A19: (f, l, s) => ({
    cam: K(s, [[41.3, cam([0.28, 1.12, 1.35], [-0.05, 0.98, -1.45], 40, 1.5)], [43.9, cam([0.12, 1.06, 1.02], [-0.08, 0.95, -1.48], 40, 0), 'lin']]),
    foc: [-0.05, 0.98, -1.42], ap: 0.0021, sh: [0, 0, -1.2], light: ADEM,
    world: { p: { ...DASAR, kendiMacro: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: 2.55 }, poriFX: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: q(2.55 * (0.65 + 0.35 * ramp(s, 42.75, 43.35))) } }, kipas: s },
    act: [],
  }),
  // A20 43,9-47,0 Sedikit air merembes keluar, lalu menguap kena udara.
  A20: (f, l, s) => ({
    cam: K(s, [[43.9, cam([-0.62, 1.08, 0.92], [-0.12, 1.02, -1.48], 40, -1)], [47, cam([-0.48, 1.14, 0.68], [-0.1, 1.08, -1.5], 40, 0), 'lin']]),
    foc: [-0.08, 1.05, -1.45], ap: 0.002, sh: [0, 0, -1.2], light: ADEM,
    world: { p: { ...DASAR, kendiMacro: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: 2.55 }, poriFX: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: 2.55 }, uapFX: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: q(1.7 * (0.45 + 0.55 * ramp(s, 45.55, 46.8))) } }, kipas: s },
    act: [],
  }),
  // A21 47,0-50,0 Saat menguap, air ikut membawa panas pergi.
  A21: (f, l, s) => ({
    cam: K(s, [[47, cam([0.55, 1.0, 1.05], [-0.12, 1.12, -1.48], 41, 1.5)], [50, cam([0.42, 1.18, 0.78], [-0.1, 1.24, -1.5], 41, 0), 'lin']]),
    foc: [-0.08, 1.18, -1.45], ap: 0.0019, sh: [0, 0, -1.2], light: { ...ADEM, sun: '#ffd9a0' },
    world: { p: { ...DASAR, kendiMacro: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: 2.55 }, uapFX: { p: [-0.08, 0.12, -1.55], r: [0, 0.22, 0], s: 1.75 }, panasFX: { p: [-0.08, 0.72 + 0.28 * ramp(s, 47.5, 49.8), -1.38], s: q(1.55 * (0.5 + 0.5 * ramp(s, 48.3, 49.7))) } }, kipas: s },
    act: [],
  }),
  // A22 50,0-53,7 Air tertinggal di dalam lebih adem: kendi + gelas biru tenang.
  A22: (f, l, s) => ({
    cam: K(s, [[50, cam([0.08, 1.34, 3.5], [-0.32, 1.05, -1.02], 48, 0)], [53.7, cam([-0.02, 1.31, 3.26], [-0.36, 1.04, -1.05], 48, -1), 'lin']]),
    foc: [-0.45, 1.05, -1.05], ap: 0.0015, sh: [-0.4, 0, -1], light: ADEM,
    world: { p: P({ gelas: { p: [0.3, 0.745, 0.8], s: 1.45 }, ademFX: { p: [0.3, 0.82, 0.68], s: q(0.35 + 0.2 * ramp(s, 52.5, 53.6)) }, uapFX: { p: [-1.72, 0.72, -1.62], s: 0.8 } }), kipas: s },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'hold', facing: q(0.42), look: q(0.62) }, [-0.92, 0, -1.0], 0.96),
      m({ ...ANAK, expr: 'kagum', L: 'down', R: 'down', facing: q(-0.55), look: q(-0.9), nd: q(4) }, [0.4, 0, -0.58]),
    ],
  }),
  // A23 53,7-55,6 Nggak sedingin kulkas, iya. Anak mengangguk mengakui.
  A23: (f, l, s) => ({
    cam: K(s, [[53.7, cam([0.98, 1.35, 2.88], [0.52, 1.1, -0.98], 46, 1)], [55.6, cam([0.86, 1.32, 2.64], [0.48, 1.09, -1.0], 46, 0), 'lin']]),
    foc: [0.72, 1.16, -0.75], ap: 0.0014, sh: [0.6, 0, -0.9], light: DALAM,
    world: { p: P({ gelas: { p: [0.25, 0.745, 0.8], s: 1.25 } }), kipas: s },
    act: [m({ ...ANAK, expr: 'ngangguk', open: bicara(s, 53.73, 55.48), L: 'open', R: 'open', facing: q(0.35), look: q(0.65), headTilt: q(6 * dip(s, 55.15, 6)) }, [0.68, 0, -0.58])],
  }),
  // A24 55,6-57,3 Tapi cukup bikin aku diam. Tumbler diturunkan.
  A24: (f, l, s) => { const turun = ramp(s, 55.7, 56.7); return {
    cam: K(s, [[55.6, cam([1.08, 1.32, 2.42], [0.55, 1.14, -0.72], 45, -1)], [57.3, cam([0.98, 1.29, 2.2], [0.53, 1.13, -0.74], 45, 0), 'lin']]),
    foc: [0.62, 1.18, -0.62], ap: 0.0016, sh: [0.5, 0, -0.8], light: DALAM,
    world: { p: P({ gelas: { p: [0.2, 0.745, 0.8], s: 1.2 }, ademFX: { p: [0.2, 0.8, 0.72], s: 0.45 } }), kipas: s },
    act: [
      m({ ...IBU, expr: 'ibuTenang', L: 'down', R: 'down', facing: q(0.55), look: q(0.8) }, [-0.78, 0, -0.9], 0.96),
      m({ ...ANAK, expr: 'pasrah', L: 'down', R: [58, 62, 42, 96 * turun - 18, 1], hr: 'tumblerMahal', facing: q(-0.42), look: q(-0.72), nd: q(9 * turun), headTilt: q(4) }, [0.42, 0, -0.58]),
    ],
  }; },
  // A25 57,3-59,8 Ibu ambil gelas lagi. "Tumblermu mahal."
  A25: (f, l, s) => ({
    cam: K(s, [[57.3, cam([-0.02, 1.36, 3.52], [-0.3, 1.08, -0.98], 48, 0)], [59.8, cam([-0.12, 1.33, 3.28], [-0.36, 1.07, -1.0], 48, -1), 'lin']]),
    foc: [-0.55, 1.12, -0.9], ap: 0.0014, sh: [-0.4, 0, -0.9], light: DALAM,
    world: { p: P({ tumbler: { p: [0.98, 0.745, 0.78] } }), kipas: s },
    act: [
      m({ ...ANAK, expr: 'pasrah', L: 'down', R: 'down', facing: q(-0.55), look: q(-0.85), nd: q(6) }, [0.72, 0, -0.58]),
      m({ ...IBU, expr: 'ibuMenang', open: bicara(s, 58.58, 59.74), L: 'down', R: 'serve', hr: 'gelasAir', facing: q(0.48), look: q(0.78), headTilt: q(-3) }, [-0.78, 0, -0.88], 0.96),
    ],
  }),
  // A26 59,8-62,3 Punchline ibu: tumbler mahal bisa bikin adem sendiri nggak?
  A26: (f, l, s) => ({
    cam: K(s, [[59.8, cam([-0.18, 1.33, 2.22], [-0.9, 1.16, -0.94], 45, 1)], [62.3, cam([-0.3, 1.3, 2.0], [-0.94, 1.15, -0.96], 45, 0), 'lin']]),
    foc: [-0.92, 1.2, -0.88], ap: 0.0016, sh: [-0.7, 0, -0.9], light: ADEM,
    world: { p: P({ tumbler: { p: [0.98, 0.745, 0.78] }, ademFX: { p: [-0.35, 0.78, -0.45], s: q(0.35 + 0.25 * ramp(s, 60.9, 62.1)) } }), kipas: s },
    act: [
      m({ ...ANAK, expr: 'pasrah', L: 'down', R: 'down', facing: q(-0.72), look: q(-0.95), nd: q(8) }, [0.62, 0, -0.55]),
      m({ ...IBU, expr: 'ibuMenang', open: bicara(s, 60.23, 62.21), L: 'hip', R: 'serve', hr: 'gelasAir', facing: q(0.38), look: q(0.62), headTilt: q(-5), cr: q(8 * dip(s, 62.05, 7)) }, [-0.78, 0, -0.88], 0.96),
    ],
  }),
  // A27 62,3-66,76 CTA follow: kendi jadi hero di meja, barang lama lain di belakang.
  A27: (f, l, s) => ({
    cam: K(s, [[62.3, cam([0.1, 1.38, 3.92], [-0.14, 1.09, -0.98], 47, 0)], [66.76, cam([-0.02, 1.34, 3.66], [-0.18, 1.08, -1.0], 47, -1), 'lin']]),
    foc: [-0.15, 1.08, -0.85], ap: 0.0013, sh: [0, 0, -0.9], light: ADEM,
    world: { p: { ...DASAR, kendi: { p: [-0.12, 0.745, 0.78], r: [0, 0.3, 0], s: 1.08 }, tumbler: { p: [0.92, 0.745, 0.82], s: 0.9 }, gelas: { p: [-0.68, 0.745, 0.84], s: 1.15 }, barangLama: { p: [0.55, 0.92, -2.02], s: 0.95 }, ademFX: { p: [-0.12, 0.84, 0.62], s: 0.55 } }, kipas: s },
    act: [
      m({ ...IBU, expr: 'ibuMenang', open: bicara(s, 62.37, 66.55), L: 'down', R: 'point', facing: q(0.12), look: q(0.2), headTilt: q(-3) }, [-0.82, 0, -0.82], 0.96),
      m({ ...ANAK, expr: 'santai', L: 'hold', R: 'down', facing: q(-0.18), look: q(-0.3), headTilt: q(3) }, [0.62, 0, -0.72]),
      ...TX('FOLLOW →', [-0.12, 2.28, -1.15], 0.34, '#ffd23a', s - 62.55, 0.5),
    ],
  }),
};

const LAIN = {
  THUMB: () => ({
    cam: cam([-0.05, 1.34, 4.35], [-0.35, 1.12, -1.0], 46, -1), foc: [-0.45, 1.1, -0.9], ap: 0.0012, hand: 0, sh: [0, 0, -0.9], light: ADEM,
    world: { p: P(), kipas: 2 },
    act: [
      m({ ...IBU, expr: 'ibuMenang', na: 1, blink: 0, L: 'hip', R: 'serve', hr: 'gelasAir', facing: q(0.35), look: q(0.55) }, [-0.95, 0, -0.88], 0.96),
      m({ ...ANAK, expr: 'songongAnak', na: 1, blink: 0, L: 'point', R: 'angkat', hr: 'tumblerMahal', facing: q(-0.3), look: q(-0.75) }, [0.35, 0, -0.62]),
    ],
  }),
  ANAK: potret({ ...ANAK, expr: 'songongAnak', L: 'point', R: 'pegangEs', hr: 'tumblerMahal' }, [0.3, 0, -0.8], { world: { p: P() } }),
  IBU: potret({ ...IBU, expr: 'ibuMenang', L: 'hip', R: 'serve', hr: 'gelasAir' }, [-0.5, 0, -0.9], { world: { p: P() } }),
  IBU_KECIL: potret({ ...IBU_KECIL, expr: 'santai', R: 'serve', hr: 'gelasAir' }, [60, 0, -0.9], { world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] } } } }),
  NENEK: potret({ ...NENEK, expr: 'ibuTenang', R: 'hold' }, [60.6, 0, -1.2], { world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] } } } }),
  ANAK_BLK: potret(Bk({ ...ANAK, hr: undefined }), [0.3, 0, -0.8], { world: { p: P() } }),
  IBU_KECIL_BLK: potret(Bk({ ...IBU_KECIL }), [60, 0, -0.9], { world: { p: { kendiLama: { p: [59.02, 0.73, -1.62], r: [0, 0.4, 0] } } } }),
};

export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({
  TOTAL, ST, TR, N, cahaya: DALAM, lain: LAIN,
});
