// story.js "Telepon Jam Sebelas Malam" — 18 shot, 43,42 dtk, voice kerja mulai detik 0, tidak diubah.
// Pola Fiksi haru, label "Cerita fiksi". Anak 38, Ibu 70. Berhenti di storyboard untuk penilaian Tuan.
import { clamp, lerp, ramp, sin, abs, q, E, pop, dip, ring, cam, K, m, Bk, TX, balon, potret, film } from './director.js';
import { DALAM, DALAM_KILAP, MALAM as MALAM_LUAR, lampuMuka } from './lighting.js';

export const TOTAL = 1304;
const ST = [
  ['S01', 0], ['S02', 60], ['S03', 123], ['S04', 207], ['S05', 309], ['S06', 369],
  ['S07', 435], ['S08', 522], ['S09', 615], ['S10', 678], ['S11', 750], ['S12', 852],
  ['S13', 909], ['S14', 975], ['S15', 1026], ['S16', 1104], ['S17', 1173], ['S18', 1230],
];
const TR = { S03: ['Z'], S05: ['W', 0, -1], S07: ['Z'], S11: ['Z'], S14: ['W', 1, 0], S16: ['W', -1, 0] };

const ANAK = { cloth: '#c47a2e', pant: '#5c4632', skin: '#c98a5e', hat: 'none', h1: 'h1RambutUbanA', hb: 'rambutB', rb: 'A', bx: 'bxKemejaA', f0: 'f0Lelah38', stache: '#4a3428', shoe: '#4a2e22', seed: 31, L: 'down', R: 'down' }; // Pilihan A
const IBU = { cloth: '#a86a8a', pant: '#6e4a5e', skin: '#d8a078', hat: 'hijab', scarf: '#cbb8d8', bx: 'bxDasterBungaA', mid: 'midJarikA', f0: 'f0Keriput', shoe: '#6e4a3a', seed: 34, lean: 4, L: 'down', R: 'down' }; // Pilihan A

const KAMAR = { kasur: { p: [-0.8, 0, -0.85] }, mejaSamping: { p: [0.52, 0, -0.4] }, sofa: { p: [1.85, 0, -1.9] } };
const HP_MEJA = { hpIbu: { p: [0.6, 0.545, -0.32], r: [-0.35, -0.15, 0], s: 0.62 } };
const RUMAH_IBU2 = { dapur: { p: [-1.55, 0, -2.14] }, kulkas: { p: [2.2, 0, -2.0] }, mejaMakan: { p: [0.9, 0, 0.7] } };
const RUMAH_IBU = { mejaMakan: { p: [0, 0, 0.25] }, kursiK0: { p: [-0.55, 0, -0.35] }, kursiK1: { p: [0.55, 0, -0.35] }, dapur: { p: [-1.55, 0, -2.14] }, kulkas: { p: [2.2, 0, -2.0] } };

const MALAM = { ...MALAM_LUAR, sunI: 0.5, hemi: 0.7, kx: 1.3, ex: 0.72, sat: 0.98, fogD: 0.004,
  titik: [{ c: '#ffcf98', i: 16, p: [0.5, 1.15, -0.45], d: 6 }, lampuMuka(-0.32, -0.15, 0, 10)] };
const MALAM_KILAP = { ...MALAM, mutu: { licin: 0.5, pendar: 1.1, sinar: 0.35, env: 0.9, lantai: [0] } };
const PAGI_IBU = { ...DALAM_KILAP, sun: '#ffe9c4', ex: 0.68, sat: 1.08 };
const SIANG_IBU = { ...DALAM, ex: 0.72, sat: 1.05 };
const SORE_IBU = { ...DALAM, sun: '#ffb070', sunI: 4.4, ex: 0.72, sat: 1.08 };

const anakDuduk = (o = {}) => m({ ...ANAK, sit: 1, ...o }, [-0.32, -0.06, -0.15]);
const ibuDuduk = (o = {}) => m({ ...IBU, sit: 1, ...o }, [0.55, -0.085, -0.05], 0.94);

const N = {
  // S01 hook: HP menyala "IBU 23.00" di meja samping, anak duduk tepi kasur membeku. Label Cerita fiksi.
  S01: (f, l, s) => ({
    cam: K(s, [[-0.4, cam([0.32, 1.18, 2.55], [0.05, 0.88, -0.4], 48, 1)], [2.0, cam([0.3, 1.12, 2.35], [0.06, 0.86, -0.4], 48, 0), 'lin']]),
    foc: [0.65, 0.75, -0.35], ap: 0.0016, sh: [0.2, 0, -0.5], light: MALAM_KILAP, hand: 0.5,
    world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut_', facing: q(0.65), look: q(0.9), nd: q(7), cr: q(-8 * dip(s, 0.35, 8)), headTilt: q(2.5 * ring(s, 0.4, 2.2, 5)), lean: q(2 * E(s, 0.3, 1.2)) }),
      ...TX('Cerita fiksi', [-0.18, 1.92, -0.9], 0.21, '#ffffff', s - 0.05, 2.4),
      ...TX('KRRING!', [0.42, 1.32, -0.35], 0.19, '#ffd23a', s - 0.3, 1.4)],
  }),
  // S02 muka anak takut menatap HP, tangan berhenti di udara
  S02: (f, l, s) => ({
    cam: K(s, [[2.0, cam([-0.15, 1.25, 1.7], [-0.28, 1.02, -0.3], 46, -1)], [4.1, cam([-0.05, 1.2, 1.45], [-0.25, 1.0, -0.3], 46, 0), 'lin']]),
    foc: [-0.3, 1.05, -0.15], ap: 0.0018, sh: [-0.2, 0, -0.4], light: MALAM, hand: 0.7,
    world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut_', R: 'down', R2: 'pegangHP', rk: q(0.85 * E(s, 2.3, 3.1) - 0.18 * E(s, 3.5, 4.0), 3), facing: q(0.55), look: q(0.95), nd: q(9), headTilt: q(3 + 1.6 * sin(s * 9)), lean: q(3 * E(s, 2.3, 3.4)) })],
  }),
  // S03 dulu: ibu menelepon ceria di dapur siang, HP di telinga
  S03: (f, l, s) => ({
    cam: K(s, [[4.1, cam([0.35, 1.35, 2.6], [-0.5, 1.05, -1.2], 48, 1)], [6.9, cam([0.15, 1.3, 2.25], [-0.55, 1.05, -1.2], 48, 0), 'lin']]),
    foc: [-0.6, 1.1, -1.1], ap: 0.0013, sh: [-0.4, 0, -0.8], light: PAGI_IBU,
    world: { p: RUMAH_IBU2 },
    act: [m({ ...IBU, expr: 'ibuCeria', R: 'angkatHP', hr: 'hpKecil', L: 'hip', facing: q(0.25), look: q(0.4), py: q(5 * sin(s * 3.2)), headTilt: q(3 * sin(s * 3.2 + 0.7)), cr: q(3 * sin(s * 6.4)) }, [-0.65, 0, -1.15], 0.94)],
  }),
  // S04 ibu dan anak di meja makan dulu: sudah makan belum, jangan pulang terlalu malam
  S04: (f, l, s) => ({
    cam: K(s, [[6.9, cam([0, 1.42, 3.5], [0, 1.0, -0.3], 50, -1)], [10.3, cam([0.25, 1.38, 3.15], [0.1, 1.0, -0.3], 50, 0), 'lin']]),
    foc: [0, 1.05, -0.1], ap: 0.0012, sh: [0, 0, -0.5], light: SIANG_IBU,
    world: { p: { ...RUMAH_IBU, mangkukSayur: { p: [-0.55, 0.775, 0.35] } } },
    act: [m({ ...ANAK, expr: 'ramah_', sit: 1, R: 'hold', hr: 'sendok', facing: q(0.6), look: q(0.85), nd: q(6 + 2.5 * sin(s * 4.5 + 1.2)), py: q(3 * sin(s * 4.5)) }, [-0.55, -0.085, -0.05]),
      ibuDuduk({ expr: 'ibuCeria', R: 'down', R2: 'point', rk: q(clamp(pop(s, 7.15, 0.22)), 3), facing: q(-0.6), look: q(-0.85), headTilt: q(2.5 * sin(s * 4.5)) }),
      ...balon('SUDAH MAKAN\nBELUM?', [0.62, 2.05, -0.2], 0.42, s - 7.1, { n: 1 + Math.floor((s - 7.1) / 0.2), f: -0.7 })],
  }),
  // S05 sekarang malam: HP berdering lagi, tangan anak melayang belum berani mengangkat
  S05: (f, l, s) => ({
    cam: K(s, [[10.3, cam([0.3, 1.2, 2.5], [0.04, 0.88, -0.4], 48, 1)], [12.3, cam([0.28, 1.14, 2.3], [0.05, 0.86, -0.4], 48, 0), 'lin']]),
    foc: [0.6, 0.78, -0.35], ap: 0.0016, sh: [0.2, 0, -0.5], light: MALAM, hand: 0.8,
    world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut_', R: 'down', R2: 'pegangHP', rk: q(0.9 * E(s, 10.7, 11.4) - 0.35 * E(s, 11.7, 12.2), 3), facing: q(0.7), look: q(1), nd: q(10), lean: q(2 + 3 * E(s, 10.7, 11.6)) }),
      ...TX('KRRING!', [0.42, 1.3, -0.35], 0.19, '#ffd23a', s - 10.6, 1.4)],
  }),
  // S06 close: menahan napas sebelum mengangkat
  S06: (f, l, s) => ({
    cam: K(s, [[12.3, cam([-0.55, 1.3, 1.35], [-0.3, 1.08, -0.3], 44, -2)], [14.5, cam([-0.48, 1.27, 1.18], [-0.3, 1.06, -0.3], 44, 0), 'lin']]),
    foc: [-0.32, 1.1, -0.15], ap: 0.002, sh: [-0.2, 0, -0.4], light: MALAM, hand: 0.35,
    world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut_', R: 'pegangHP', hr: 'hpKecil', facing: q(0.35), look: q(0.7), nd: q(8), na: 1, cr: q(1.2 * sin(s * 13)), headTilt: q(1.5 * sin(s * 13 + 1)), blink: s > 13.9 ? 0 : undefined })],
  }),
  // S07 tangan ibu gemetar menuang teh, sedikit tumpah di meja
  S07: (f, l, s) => { const g = q(3.2 * sin(s * 17)); return {
    cam: K(s, [[14.5, cam([0.45, 1.28, 1.85], [0.0, 0.95, -0.55], 48, 1)], [17.4, cam([0.36, 1.22, 1.65], [0.0, 0.92, -0.55], 48, 0), 'lin']]),
    foc: [0.15, 0.95, -0.45], ap: 0.0015, sh: [0, 0, -0.6], light: SORE_IBU,
    world: { p: { ...RUMAH_IBU, gelasTeh: { p: [0.28, 0.775, 0.32] } } },
    act: [m({ ...IBU, expr: 'ibuLembut_', R: 'tuangTeh', hr: 'tekoKecil', py: g, L: 'hold', facing: q(0.3), look: q(0.55), nd: q(11 + 1.5 * sin(s * 17)), lean: q(3), headTilt: q(2 * sin(s * 8.5)) }, [-0.25, 0, -0.55], 0.94)],
  }; },
  // S08 ibu naik tangga pegangan dengan dua tangan, pelan
  S08: (f, l, s) => { const u = ramp(s, 17.4, 20.7) - 0.06 * E(s, 18.9, 19.3) + 0.06 * E(s, 19.7, 20.4); return {
    cam: K(s, [[17.4, cam([0.15, 1.2, 2.7], [1.05, 1.0, -0.95], 50, -1)], [20.7, cam([0.3, 1.4, 2.45], [1.1, 1.18, -1.0], 50, 0), 'lin']]),
    foc: [1.35, 1.05, -1.0], ap: 0.0012, sh: [0.8, 0, -0.8], light: SIANG_IBU,
    world: { p: { ...RUMAH_IBU2, tangga: { p: [1.3, 0, -1.05] } } },
    act: [m({ ...IBU, expr: 'ibuLembut_', L: 'pegangan', R: 'pegangan', facing: q(0.15), look: q(0.3), nd: q(12), lean: q(6), cr: q(6 + 4 * abs(sin(s * 4.2))), headTilt: q(2 * sin(s * 4.2)) },
      [1.3, 0.18 + 0.34 * u, -0.42 - 0.5 * u], 0.94)],
  }; },
  // S09 kemarin ibu lupa: menelepon lagi sambil menatap kalender/jam
  S09: (f, l, s) => ({
    cam: K(s, [[20.5, cam([-0.9, 1.4, 2.4], [-0.35, 1.1, -1.0], 48, 1)], [22.6, cam([-0.75, 1.36, 2.15], [-0.35, 1.08, -1.0], 48, 0), 'lin']]),
    foc: [-0.4, 1.12, -0.9], ap: 0.0013, sh: [-0.3, 0, -0.7], light: SIANG_IBU,
    world: { p: { ...RUMAH_IBU2, jam23: { p: [0.35, 2.15, -2.44] } } },
    act: [m({ ...IBU, expr: 'ibuBingung_', R: 'angkatHP', hr: 'hpKecil', facing: q(0.55), look: q(0.85), nd: q(4), headTilt: q(-5 + 4 * ring(s, 21.3, 1.6, 3.5)) }, [-0.45, 0, -0.95], 0.94)],
  }),
  // S10 layar HP anak: IBU 2x hari ini
  S10: (f, l, s) => ({
    cam: K(s, [[22.6, cam([0.3, 1.2, 2.45], [0.04, 0.88, -0.4], 48, -1)], [25.0, cam([0.28, 1.14, 2.25], [0.05, 0.86, -0.4], 48, 0), 'lin']]),
    foc: [0.62, 0.8, -0.35], ap: 0.0016, sh: [0.2, 0, -0.5], light: { ...MALAM, sunI: 0.5, hemi: 0.8 },
    world: { p: { ...KAMAR, hpDua: { p: [0.6, 0.545, -0.32], r: [-0.35, -0.15, 0], s: 0.62 } }, malam: 0.6 },
    act: [anakDuduk({ expr: 'anakSedih_', facing: q(0.65), look: q(0.95), nd: q(7 + 5 * E(s, 23.2, 24.4)), cr: q(-5 * dip(s, 23.2, 6)), lean: q(3 * E(s, 23.2, 24.6)) })],
  }),
  // S11 malam ini masuk lagi jam sebelas: HP menyala, kamera naik ke jam dinding 23.00
  S11: (f, l, s) => { const u = E(s, 26.6, 27.6); return {
    cam: K(s, [[25.0, cam([0.8, 1.05, 1.7], [0.5, 0.8, -0.4], 46, 1)], [26.6, cam([0.72, 1.15, 1.9], [0.45, 1.0, -0.6], 46, 0), 'halus'], [28.4, cam([0.55, 1.55, 2.2], [0.35, 1.95, -2.2], 46, 0), 'lin']]),
    foc: [lerp(0.65, 0.35, u), lerp(0.8, 2.05, u), lerp(-0.35, -2.3, u)], ap: 0.0015, bl: 1, sh: [0.2, 0, -0.6], light: MALAM_KILAP, hand: 0.6,
    world: { p: { ...KAMAR, ...HP_MEJA, jam23: { p: [0.35, 2.12, -2.44] } }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut_', R: 'pegangHP', facing: q(0.65), look: q(0.95), nd: q(9), cr: q(-8 * dip(s, 25.3, 8)) }),
      ...TX('KRRING!', [0.42, 1.3, -0.35], 0.19, '#ffd23a', s - 25.3, 1.2)],
  }; },
  // S12 ibu cuma mau bilang: ibu tersenyum pegang HP di dapurnya
  S12: (f, l, s) => ({
    cam: K(s, [[28.4, cam([0.3, 1.35, 2.5], [-0.45, 1.05, -1.1], 48, -1)], [30.3, cam([0.15, 1.3, 2.2], [-0.5, 1.05, -1.1], 48, 0), 'lin']]),
    foc: [-0.55, 1.1, -1.05], ap: 0.0013, sh: [-0.4, 0, -0.8], light: { ...SORE_IBU, titik: [{ c: '#ffcf98', i: 12, p: [0, 2.3, -0.4], d: 8 }] },
    world: { p: { ...RUMAH_IBU2, panciSayur: { p: [-0.93, 0.95, -2.14] } }, malam: 0.7 },
    act: [m({ ...IBU, expr: 'ibuCeria', R: 'angkatHP', hr: 'hpKecil', L: 'hip', facing: q(0.2), look: q(0.35), py: q(4 * sin(s * 3)), headTilt: q(3 * sin(s * 3 + 0.8)), cr: q(2.5 * sin(s * 6)) }, [-0.6, 0, -1.1], 0.94)],
  }),
  // S13 besok masak sayur asem: panci di kompor, ibu menunjuk bangga
  S13: (f, l, s) => ({
    cam: K(s, [[30.3, cam([-0.15, 1.3, 2.1], [-0.75, 1.05, -1.9], 48, 1)], [32.5, cam([-0.22, 1.26, 1.9], [-0.78, 1.02, -1.9], 48, 0), 'lin']]),
    foc: [-1.0, 1.05, -2.05], ap: 0.0015, sh: [-0.7, 0, -1.2], light: { ...SORE_IBU, titik: [{ c: '#ffcf98', i: 12, p: [0, 2.3, -0.4], d: 8 }] },
    world: { p: { ...RUMAH_IBU, panciSayur: { p: [-0.93, 0.95, -2.14] } }, malam: 0.7 },
    act: [m({ ...IBU, expr: 'ibuCeria', R: 'down', R2: 'point', rk: q(clamp(pop(s, 30.7, 0.22)), 3), facing: q(-0.55), look: q(-0.85), nd: q(5), py: q(3 * sin(s * 3.4)) }, [-0.28, 0, -1.45], 0.94),
      ...TX('~ ~ ~', [-0.95 + 0.04 * sin(s * 2.6), 1.5 + 0.05 * sin(s * 3.1), -2.1], 0.34, '#ffffff', s - 30.6, 1.4)],
  }),
  // S14 anak tertawa lega
  S14: (f, l, s) => ({
    cam: K(s, [[32.5, cam([-0.1, 1.28, 1.8], [-0.28, 1.04, -0.3], 46, 1)], [34.2, cam([0, 1.24, 1.6], [-0.26, 1.02, -0.3], 46, 0), 'lin']]),
    foc: [-0.3, 1.06, -0.15], ap: 0.0016, sh: [-0.2, 0, -0.4], light: MALAM,
    world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakLega_', R: 'angkatHP', hr: 'hpKecil', facing: q(0.3), look: q(0.55), headTilt: q(-6 + 4 * sin(s * 7)), cr: q(8 * dip(s, 33.0, 7) + 3 * sin(s * 10) * E(s, 32.9, 33.3) * (1 - E(s, 33.9, 34.2))), py: q(4 * sin(s * 10) * E(s, 32.9, 33.3)) })],
  }),
  // S15 telepon ditutup, layar mati, anak menangis
  S15: (f, l, s) => ({
    cam: K(s, [[34.2, cam([0.35, 1.25, 2.5], [0.12, 0.95, -0.4], 48, -1)], [36.8, cam([0.3, 1.2, 2.3], [0.12, 0.92, -0.4], 48, 0), 'lin']]),
    foc: [0.1, 0.95, -0.3], ap: 0.0016, sh: [0, 0, -0.5], light: MALAM, hand: 0.45,
    world: { p: { ...KAMAR, hpMati: { p: [0.6, 0.545, -0.32], r: [-0.35, -0.15, 0], s: 0.62 } }, malam: 1 },
    act: [anakDuduk({ expr: 'anakNangis_', L: 'down', L2: 'tutupMuka', lk: q(E(s, 34.3, 35.0), 3), R: 'down', R2: 'tutupMuka', rk: q(E(s, 34.35, 35.05), 3), facing: q(0.2), look: q(0.4), nd: q(9 + 7 * E(s, 34.4, 35.4)), lean: q(2 + 4 * E(s, 34.5, 35.8)), cr: q(4 * sin(s * 5.5) * E(s, 35.2, 36.0)) })],
  }),
  // S16 bukan karena sayur asemnya: mangkuk di meja, anak menatap kosong
  S16: (f, l, s) => ({
    cam: K(s, [[36.8, cam([0.38, 1.22, 2.75], [0.1, 0.9, -0.3], 48, 1)], [39.1, cam([0.36, 1.18, 2.55], [0.11, 0.88, -0.3], 48, 0), 'lin']]),
    foc: [0.55, 0.8, -0.3], ap: 0.0015, sh: [0.2, 0, -0.5], light: MALAM,
    world: { p: { ...KAMAR, mejaMakan: { p: [0.85, 0, 0.55] }, mangkukSayur: { p: [0.7, 0.775, 0.45] }, hpMati: { p: [1.15, 0.775, 0.6], r: [-1.2, 0.3, 0], s: 0.5 } }, malam: 1 },
    act: [anakDuduk({ expr: 'anakSedih_', facing: q(0.75), look: q(1), nd: q(11), cr: q(1.5 * sin(s * 2.2)) })],
  }),
  // S17 karena suatu hari: kamera mundur, kamar makin sunyi, HP gelap
  S17: (f, l, s) => ({
    cam: K(s, [[39.1, cam([0.3, 1.35, 2.6], [0, 1.0, -0.6], 48, 0)], [41.0, cam([0.35, 1.5, 3.3], [0, 1.02, -0.7], 48, 0), 'lin']]),
    foc: [-0.1, 1.0, -0.4], ap: 0.0011, sh: [0, 0, -0.6], light: { ...MALAM, ex: 0.66 }, hand: 0.3,
    world: { p: { ...KAMAR, hpMati: { p: [0.6, 0.545, -0.32], r: [-0.35, -0.15, 0], s: 0.62 } }, malam: 1 },
    act: [anakDuduk({ expr: 'anakSedih_', facing: q(0.55), look: q(0.85), nd: q(10 + 2 * E(s, 39.6, 40.8)), lean: q(2 * E(s, 39.6, 40.9)) })],
  }),
  // S18 telepon itu tidak akan masuk lagi: hening, lalu di ujung HP menyala samar menyambung dering S01 (loop)
  S18: (f, l, s) => { const nyala = s > 42.9; return {
    cam: K(s, [[41.0, cam([0.3, 1.2, 2.6], [0.04, 0.88, -0.4], 48, 0)], [43.42, cam([0.28, 1.14, 2.4], [0.05, 0.86, -0.4], 48, 1), 'lin']]),
    foc: [0.65, 0.78, -0.35], ap: 0.0016, sh: [0.2, 0, -0.5], light: MALAM_KILAP, hand: 0.3,
    world: { p: { ...KAMAR, ...(nyala ? HP_MEJA : { hpMati: { p: [0.6, 0.545, -0.32], r: [-0.35, -0.15, 0], s: 0.62 } }) }, malam: 1 },
    act: [anakDuduk({ expr: 'anakSedih_', facing: q(0.65), look: q(0.95), nd: q(10), na: 1, blink: s > 42.2 ? 0 : undefined })],
  }; },
};

const LAIN = {
  ANAK: potret({ ...ANAK, expr: 'anakTakut' }),
  ANAK_BLK: potret(Bk({ ...ANAK })),
  IBU: potret({ ...IBU, expr: 'ibuLembut' }),
  IBU_BLK: potret(Bk({ ...IBU })),
  ANAK_SEDIH: potret({ ...ANAK, expr: 'anakSedih' }),
  IBU_CERIA: potret({ ...IBU, expr: 'ibuCeria' }),
  THUMB: () => ({
    cam: cam([0.38, 1.22, 2.75], [0.02, 0.92, -0.4], 48, 1), foc: [0.3, 0.85, -0.35], ap: 0.0014, hand: 0,
    sh: [0.2, 0, -0.5], light: MALAM_KILAP, world: { p: { ...KAMAR, ...HP_MEJA }, malam: 1 },
    act: [anakDuduk({ expr: 'anakTakut', na: 1, blink: 0, facing: 0.65, look: 0.9, nd: 7 })],
  }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: DALAM, lain: LAIN });
