// world.js "Telepon Jam Sebelas Malam": satu shell ruangan, dua rumah dibedakan properti + cahaya.
// Kamar anak malam (kasur, meja samping, lampu tidur) dan rumah ibu (dapur, tangga, meja makan).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { ruangan } from './world-sets.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  ruangan(A, { x: 0, z: 0, cat: '#e6ddc4' });
  dinding(A);
  properti(A);
  return A.selesai();
}

function dinding(A) {
  const { S, add, bx, sp, G, gab, papan, pl, krom } = A;
  const g = G(0, 0, 0), kayuTua = S('kayu', '#9a6a42', 0.8);
  // foto keluarga di dinding belakang kiri
  add(bx(0.66, 0.5, 0.035, 1, 0.01), kayuTua, -1.7, 2.02, -2.46, g);
  add(pl(0.56, 0.4), papan('IBU + AKU', 512, 368, '#f7ead2', '#8a5a3c', 84, { tepi: '#c9a878' }), -1.7, 2.02, -2.435, g);
  // pintu di dinding belakang kanan
  add(bx(0.86, 2.06, 0.06, 1), S('', '#4a3a34', 0.95), 2.35, 1.03, -2.47, g);
  add(bx(0.74, 1.94, 0.045, 1, 0.01), S('kayu', '#b98a5e', 0.75), 2.35, 0.97, -2.43, g);
  add(sp(0.032, 12), krom, 2.08, 1.0, -2.38, g);
  gab(g);
}

function buatHP(A, nama, layar, mati) {
  const { S, add, bx, sp, pr, gab, papan, pl } = A;
  const g = pr(nama);
  add(bx(0.34, 0.68, 0.035, 1, 0.03), S('', '#1c1f28', 0.35, { env: 1.1 }), 0, 0.34, 0, g);
  const sc = add(pl(0.29, 0.6), papan(layar, 360, 740, mati ? '#232733' : '#dff0ff', mati ? '#3a4152' : '#1d3550', 92, { px2: 64 }), 0, 0.35, 0.021, g);
  if (!mati) sc.material.emissive = new THREE.Color('#9fd0ff'), sc.material.emissiveIntensity = 0.55, sc.material.emissiveMap = sc.material.map;
  gab(g);
}

function properti(A) {
  const { S, add, bx, cy, sp, tor, pr, gab, krom, hitam, papan, pl } = A;
  buatHP(A, 'hpIbu', 'IBU\n23.00', false);
  buatHP(A, 'hpMati', '23.04', true);
  buatHP(A, 'hpDua', 'IBU\n2x HARI INI', false);
  // meja samping + lampu tidur
  { const g = pr('mejaSamping'), kayu = S('kayu', '#a87850', 0.7);
    add(bx(0.52, 0.05, 0.42, 1.2, 0.012), kayu, 0, 0.52, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.05, 0.5, 0.05, 1), kayu, a * 0.21, 0.25, b * 0.16, g);
    add(cy(0.07, 0.09, 0.03, 18), hitam, -0.13, 0.56, -0.08, g);
    add(cy(0.014, 0.014, 0.26, 8), hitam, -0.13, 0.7, -0.08, g);
    add(cy(0.07, 0.11, 0.15, 24), S('', '#f2c98a', 0.6, { em: '#ffcf98', ei: 0.8 }), -0.13, 0.88, -0.08, g);
    add(bx(0.2, 0.035, 0.15, 1, 0.008), S('', '#315f9f', 0.7), 0.14, 0.56, 0.1, g, [0, 0.4, 0]); // buku
    gab(g); }
  // meja makan rumah ibu
  { const g = pr('mejaMakan'), kayu = S('kayu', '#d8a468', 0.6);
    add(bx(1.7, 0.055, 0.8, 1.4, 0.016), kayu, 0, 0.725, 0, g);
    add(bx(1.52, 0.02, 0.62, 1.0), S('plester', '#f4ead2', 0.95), 0, 0.762, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.07, 0.71, 0.07, 1), S('kayu', '#b98a5e', 0.7), a * 0.76, 0.355, b * 0.32, g);
    gab(g); }
  // counter dapur + kompor + rak piring (rumah ibu)
  { const g = pr('dapur'), kayu = S('kayu', '#c98f5f', 0.65);
    add(bx(2.2, 0.86, 0.56, 1.3, 0.02), S('plester', '#7fa89a', 0.75), 0, 0.43, 0, g);
    add(bx(2.3, 0.06, 0.66, 1.2, 0.015), S('beton', '#f0e2c8', 0.45), 0, 0.89, 0, g);
    add(bx(0.62, 0.03, 0.5, 1), hitam, 0.62, 0.935, 0, g); // kompor
    for (const [x, z] of [[0.47, -0.12], [0.77, -0.12], [0.47, 0.14], [0.77, 0.14]]) add(cy(0.085, 0.085, 0.015, 24), S('', '#3a3f4a', 0.5), x, 0.955, z, g);
    for (const y of [1.66, 2.02]) add(bx(1.7, 0.045, 0.3, 1), kayu, -0.2, y, -0.16, g);
    ['#fff6e6', '#f2c14e', '#7fb4d8', '#e88a6a', '#fff6e6', '#9fc4b8'].forEach((c, i) =>
      add(cy(0.105, 0.07, 0.025, 24), S('', c, 0.4), -0.85 + i * 0.27, 1.76, -0.16, g, [Math.PI / 2.25, 0, 0]));
    add(cy(0.13, 0.11, 0.2, 24), S('', '#b8452e', 0.5), -0.78, 1.02, 0.05, g); // teko di counter
    add(sp(0.09, 16), S('', '#8e3320', 0.5), -0.78, 1.13, 0.05, g).scale.y = 0.5;
    gab(g); }
  // tangga rumah ibu: anak tangga naik ke belakang + pegangan dua sisi
  { const g = pr('tangga'), kayu = S('kayu', '#b98a5e', 0.75), kayuTua = S('kayu', '#8a5f3c', 0.85);
    for (let i = 0; i < 7; i++) add(bx(1.15, 0.07, 0.3, 1.2, 0.012), kayu, 0, 0.12 + i * 0.19, 0.75 - i * 0.29, g);
    for (const s of [-1, 1]) {
      add(bx(0.07, 0.07, 2.3, 1, 0.02), kayuTua, s * 0.62, 1.28, -0.12, g, [0.58, 0, 0]); // pegangan miring
      for (let i = 0; i < 4; i++) add(cy(0.028, 0.028, 0.85, 10), kayuTua, s * 0.62, 0.55 + i * 0.38, 0.68 - i * 0.55, g);
    }
    gab(g); }
  // panci sayur asem + uap (uap digambar di story lewat TX bila perlu)
  { const g = pr('panciSayur');
    add(cy(0.21, 0.18, 0.2, 32), krom, 0, 0.1, 0, g);
    add(cy(0.195, 0.195, 0.02, 32), S('', '#c97a3c', 0.35), 0, 0.2, 0, g); // kuah asem
    for (let i = 0; i < 8; i++) { const a = i * 0.8; add(sp(0.035, 10), S('', i % 2 ? '#4f9a4a' : '#e8b13c', 0.8), Math.cos(a) * 0.11, 0.215, Math.sin(a) * 0.11, g).scale.y = 0.55; }
    for (const s of [-1, 1]) add(tor(0.055, 0.014, Math.PI, 18), hitam, s * 0.22, 0.16, 0, g, [0, 0, s * -1.2]);
    add(cy(0.012, 0.012, 0.34, 8), S('kayu', '#c99668', 0.7), 0.16, 0.3, 0.05, g, [0, 0, -0.6]); // sendok sayur
    gab(g); }
  // mangkuk sayur asem di meja anak
  { const g = pr('mangkukSayur');
    add(cy(0.14, 0.08, 0.09, 32), S('', '#fff6e6', 0.35), 0, 0.045, 0, g);
    add(cy(0.125, 0.125, 0.015, 32), S('', '#c97a3c', 0.35), 0, 0.09, 0, g);
    for (let i = 0; i < 6; i++) { const a = i * 1.05; add(sp(0.028, 10), S('', i % 2 ? '#4f9a4a' : '#e8b13c', 0.8), Math.cos(a) * 0.07, 0.1, Math.sin(a) * 0.07, g).scale.y = 0.55; }
    add(bx(0.17, 0.012, 0.028, 1), krom, 0.17, 0.03, 0.08, g, [0, 0.6, 0]);
    gab(g); }
  // gelas teh + tumpahan
  { const g = pr('gelasTeh');
    add(cy(0.055, 0.045, 0.13, 28), S('', '#dff4fa', 0.15, { tr: 0.4, env: 1.1 }), 0, 0.065, 0, g).userData.ndSkip = true;
    add(cy(0.05, 0.042, 0.09, 28), S('', '#8a5426', 0.25, { tr: 0.35 }), 0, 0.05, 0, g).userData.ndSkip = true;
    add(cy(0.11, 0.11, 0.006, 28), S('', '#a86a34', 0.3, { tr: 0.55 }), 0.1, 0.004, 0.06, g).userData.ndSkip = true; // tumpahan
    gab(g); }
  // jam dinding besar 23.00
  { const g = pr('jam23');
    add(cy(0.3, 0.3, 0.05, 40), S('', '#315f9f', 0.45), 0, 0, 0, g, [Math.PI / 2, 0, 0]);
    add(cy(0.26, 0.26, 0.055, 40), S('', '#fffaf0', 0.6), 0, 0, 0.004, g, [Math.PI / 2, 0, 0]);
    add(bx(0.02, 0.16, 0.012, 1), hitam, 0, 0.07, 0.04, g);           // jarum menit ke 12
    add(bx(0.02, 0.12, 0.012, 1), hitam, -0.045, 0.035, 0.04, g, [0, 0, 0.52]); // jarum jam ke 11
    add(sp(0.022, 12), S('', '#e2473f', 0.5), 0, 0, 0.045, g);
    gab(g); }
}
