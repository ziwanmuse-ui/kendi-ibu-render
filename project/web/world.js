// world.js "Kendi Ibu": dapur masa kini (x 0) + dapur nenek flashback (x 60).
// Kit/set, FX, lighting disiapkan di sini; story.js hanya memilih properti per shot.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { ruangan } from './world-sets.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  ruangan(A, { x: 0, z: 0, cat: '#f3d9ae' });
  dapurKini(A);
  dapurNenek(A, 60);
  properti(A);
  fx(A);
  return A.selesai();
}

function dapurKini(A) {
  const { S, add, bx, cy, sp, tor, G, gab, krom, hitam } = A;
  const g = G(0, 0, 0);
  const kayu = S('kayu', '#c98f5f', 0.65), kayuTua = S('kayu', '#9a6a42', 0.8);
  const kabinet = S('plester', '#5f8f86', 0.75), kabinet2 = S('plester', '#4d7a72', 0.75);
  // counter dapur sepanjang dinding belakang, kendi di ujung kiri dekat jendela
  add(bx(3.1, 0.86, 0.58, 1.4, 0.02), kabinet, -0.75, 0.43, -2.12, g);
  add(bx(3.24, 0.06, 0.68, 1.2, 0.015), S('beton', '#f0e2c8', 0.45), -0.75, 0.89, -2.12, g);
  for (let i = 0; i < 4; i++) {
    add(bx(0.62, 0.62, 0.03, 1, 0.01), kabinet2, -1.95 + i * 0.78, 0.42, -1.815, g);
    add(cy(0.018, 0.018, 0.2, 10), krom, -1.95 + i * 0.78, 0.68, -1.78, g, [0, 0, Math.PI / 2]);
  }
  // backsplash tegel hijau + rak piring + panci/gelas kecil: dapur terasa dipakai
  add(bx(3.1, 0.72, 0.04, 0.55), S('plester', '#9fc4b8', 0.5), -0.75, 1.28, -2.43, g);
  for (const y of [1.72, 2.08]) add(bx(1.7, 0.045, 0.3, 1, 0.01), kayu, -0.35, y, -2.28, g);
  const piring = ['#fff6e6', '#f2c14e', '#7fb4d8', '#e88a6a', '#fff6e6', '#9fc4b8'];
  piring.forEach((c, i) => add(cy(0.105, 0.07, 0.025, 24), S('', c, 0.4), -1.02 + i * 0.27, 1.82, -2.28, g, [Math.PI / 2.25, 0, 0]));
  for (let i = 0; i < 5; i++) add(cy(0.045, 0.038, 0.11, 16), S('', ['#e8f4f6', '#f2c14e', '#e88a6a', '#9fc4b8', '#fff6e6'][i], 0.35), -0.95 + i * 0.24, 2.16, -2.28, g);
  // kompor + panci + ketel di kanan counter
  add(bx(0.62, 0.035, 0.5, 1, 0.01), hitam, 0.42, 0.94, -2.12, g);
  for (const [x, z, r] of [[0.28, -2.24, 0.11], [0.56, -2.24, 0.09], [0.28, -2.0, 0.09], [0.56, -2.0, 0.12]])
    add(tor(r, 0.018, Math.PI * 2, 24), S('', '#3a3f4a', 0.5), x, 0.965, z, g, [Math.PI / 2, 0, 0]);
  add(cy(0.16, 0.14, 0.17, 28), krom, 0.28, 1.05, -2.24, g);
  add(cy(0.165, 0.165, 0.03, 28), S('', '#8a94a4', 0.35, { m: 0.7 }), 0.28, 1.15, -2.24, g);
  add(sp(0.035, 14), hitam, 0.28, 1.19, -2.24, g);
  // galon + dispenser kecil, bakul nasi, talenan, pisau, cabai/bawang: detail hidup
  add(cy(0.16, 0.16, 0.42, 24), S('', '#bfe4f2', 0.25, { tr: 0.55 }), 1.18, 1.13, -2.18, g).userData.ndSkip = true;
  add(cy(0.07, 0.1, 0.12, 18), S('', '#7fb4d8', 0.35), 1.18, 1.4, -2.18, g);
  add(cy(0.19, 0.13, 0.16, 24), S('kayu', '#d8a468', 0.9), -0.28, 1.0, -2.05, g);
  add(sp(0.15, 20), S('', '#fff6e6', 0.95), -0.28, 1.09, -2.05, g).scale.y = 0.42;
  add(bx(0.42, 0.025, 0.28, 1, 0.01), kayu, -1.18, 0.935, -1.98, g, [0, 0.25, 0]);
  for (let i = 0; i < 6; i++) add(sp(0.032, 12), S('', i % 2 ? '#d8452e' : '#f2e3c8', 0.6), -1.3 + (i % 3) * 0.1, 0.975, -2.02 + Math.floor(i / 3) * 0.09, g);
  // meja kecil pojok kendi + taplak + alas anyaman
  add(bx(0.72, 0.05, 0.62, 1, 0.012), kayuTua, -1.72, 0.66, -1.62, g);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.055, 0.64, 0.055, 1), kayuTua, -1.72 + a * 0.29, 0.32, -1.62 + b * 0.24, g);
  add(bx(0.78, 0.018, 0.68, 0.8), S('plester', '#e88a6a', 0.95), -1.72, 0.695, -1.62, g);
  add(cy(0.27, 0.27, 0.018, 32), S('kayu', '#d8b078', 0.95), -1.72, 0.713, -1.62, g);
  // tanaman jendela + jemuran lap: siluet hangat di cahaya kiri
  add(cy(0.11, 0.085, 0.16, 18), S('tanah', '#b96a44', 0.9), -2.82, 0.98, -0.15, g);
  for (let i = 0; i < 7; i++) { const a = i * 0.9; add(sp(0.09, 12), S('', i % 2 ? '#4f8f4a' : '#67a856', 0.9), -2.82 + Math.cos(a) * 0.1, 1.16 + (i % 3) * 0.07, -0.15 + Math.sin(a) * 0.1, g).scale.set(1, 0.55, 1); }
  add(cy(0.012, 0.012, 0.9, 8), krom, 1.55, 1.95, -2.42, g, [0, 0, Math.PI / 2]);
  for (const [x, c] of [[1.32, '#f2c14e'], [1.62, '#7fb4d8']]) add(bx(0.24, 0.42, 0.025, 0.7), S('plester', c, 0.95), x, 1.72, -2.4, g, [0.04, 0, 0.03]);
  gab(g);
}

function dapurNenek(A, X) {
  const { S, add, bx, cy, sp, tor, G, gab, lantai, krom } = A;
  const g = G(X, 0, 0);
  const dinding = S('plester', '#e8cfa4', 0.95), kayu = S('kayu', '#8a5f3c', 0.85), kayu2 = S('kayu', '#a87850', 0.85);
  lantai(X - 3.2, X + 3.2, -2.7, 5, S('tanah', '#c9a878', 1), 1.1, 0.001);
  add(bx(6.4, 2.9, 0.12, 2.4), dinding, 0, 1.45, -2.56, g);
  add(bx(0.12, 2.9, 7.6, 2.4), dinding, 3.06, 1.45, 1.2, g);
  add(bx(0.12, 0.85, 7.6, 2.4), dinding, -3.06, 0.425, 1.2, g);
  add(bx(0.12, 0.65, 7.6, 2.4), dinding, -3.06, 2.575, 1.2, g);
  for (const [a, b] of [[-2.55, -1.55], [0.35, 5]]) add(bx(0.12, 1.4, b - a, 2.4), dinding, -3.06, 1.55, (a + b) / 2, g);
  add(bx(6.5, 0.1, 7.7, 2.4), S('kayu', '#7a5234', 0.9), 0, 2.95, 1.2, g);
  for (const x of [-2.2, -0.7, 0.8, 2.3]) add(bx(0.12, 0.14, 7.5, 1), kayu, x, 2.82, 1.2, g);
  // jendela kayu kiri, cahaya sore masuk
  for (const z of [-1.5, -0.6, 0.3]) add(bx(0.14, 1.45, 0.08, 1), kayu, -3.02, 1.55, z, g);
  for (const y of [0.88, 1.55, 2.22]) add(bx(0.14, 0.08, 1.9, 1), kayu, -3.02, y, -0.6, g);
  add(bx(0.34, 0.05, 2.05, 1, 0.01), kayu2, -2.92, 0.86, -0.6, g);
  const langit = add(new THREE.PlaneGeometry(12, 8), new THREE.MeshBasicMaterial({ color: '#ffe0ae' }), -6.5, 2, -0.5, g, [0, Math.PI / 2, 0]);
  langit.castShadow = false; langit.userData.ndSkip = true;
  // meja kayu rendah tempat kendi nenek + bangku + rak bambu + panci tanah
  add(bx(1.55, 0.06, 0.72, 1.1, 0.012), kayu2, -1.55, 0.68, -1.78, g);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.07, 0.66, 0.07, 1), kayu, -1.55 + a * 0.66, 0.33, -1.78 + b * 0.28, g);
  add(cy(0.3, 0.3, 0.02, 32), S('kayu', '#d8b078', 0.95), -1.95, 0.72, -1.78, g);
  add(bx(1.25, 0.05, 0.34, 1), kayu2, 0.65, 1.78, -2.32, g);
  add(bx(1.25, 0.05, 0.34, 1), kayu2, 0.65, 2.14, -2.32, g);
  for (let i = 0; i < 5; i++) add(cy(0.09, 0.065, 0.16, 18), S('tanah', ['#a85f3c', '#8a5f3c', '#b96a44', '#7a5234', '#a85f3c'][i], 0.95), 0.22 + i * 0.24, 1.89, -2.32, g);
  for (let i = 0; i < 4; i++) add(cy(0.11, 0.07, 0.03, 22), S('', '#e8dcc2', 0.7), 0.3 + i * 0.26, 2.24, -2.32, g, [Math.PI / 2.3, 0, 0]);
  // tungku bata + panci hitam + kayu bakar di kanan belakang
  add(bx(0.95, 0.52, 0.72, 0.7, 0.02), S('tanah', '#a85f4a', 1), 1.95, 0.26, -2.05, g);
  add(bx(0.42, 0.3, 0.05, 0.6), S('', '#2b211c', 1), 1.95, 0.24, -1.67, g);
  add(cy(0.24, 0.2, 0.24, 24), S('', '#3a3438', 0.55, { m: 0.35 }), 1.95, 0.65, -2.05, g);
  add(cy(0.25, 0.25, 0.035, 24), S('', '#5a5058', 0.5, { m: 0.35 }), 1.95, 0.79, -2.05, g);
  for (let i = 0; i < 5; i++) add(cy(0.035, 0.04, 0.62, 10), kayu, 2.62, 0.08 + Math.floor(i / 3) * 0.09, -1.55 + (i % 3) * 0.1, g, [Math.PI / 2, 0, 0.15 * i]);
  // bakul, tampah, sapu lidi, kalender lama tanpa tulisan terbaca
  add(cy(0.24, 0.17, 0.2, 24), S('kayu', '#d8a468', 0.95), -0.45, 0.81, -1.72, g);
  add(cy(0.34, 0.34, 0.025, 32), S('kayu', '#e0bc82', 0.95), 1.35, 1.85, -2.45, g, [Math.PI / 2, 0, 0]);
  add(cy(0.018, 0.018, 1.25, 8), kayu2, 2.72, 0.72, -0.75, g, [0, 0, 0.28]);
  for (let i = 0; i < 7; i++) add(cy(0.006, 0.006, 0.42, 6), S('', '#d8b078', 0.95), 2.55 + i * 0.035, 0.22, -0.75, g, [0, 0, 0.45 - i * 0.06]);
  add(bx(0.46, 0.62, 0.025, 1), S('', '#f4ead2', 0.9), -0.55, 1.95, -2.47, g, [0, 0, 0.025]);
  add(bx(0.46, 0.13, 0.03, 1), S('', '#b8452e', 0.8), -0.55, 2.2, -2.455, g, [0, 0, 0.025]);
  gab(g);
}

function buatKendi(A, nama, warna = '#b96a44') {
  const { S, add, cy, sp, tor, pr, gab } = A;
  const g = pr(nama);
  const tanah = S('', warna, 0.88), gelap = S('', '#8a5638', 0.95), lembap = S('', '#a8663f', 0.8);
  const pts = [[0.001, 0], [0.13, 0], [0.2, 0.035], [0.255, 0.13], [0.27, 0.24], [0.235, 0.36], [0.155, 0.45], [0.095, 0.5], [0.082, 0.58], [0.095, 0.64], [0.12, 0.665], [0.115, 0.69], [0.085, 0.69]].map(([x, y]) => new THREE.Vector2(x, y));
  add(new THREE.LatheGeometry(pts, 42), tanah, 0, 0, 0, g);
  add(tor(0.104, 0.018, Math.PI * 2, 36), gelap, 0, 0.685, 0, g, [Math.PI / 2, 0, 0]);
  add(cy(0.072, 0.072, 0.012, 28), S('', '#2e1d16', 1), 0, 0.686, 0, g);
  // cucuk/spout kendi miring ke kanan depan
  const spout = add(cy(0.03, 0.052, 0.25, 22), tanah, 0.205, 0.46, 0.07, g, [0.22, 0, -0.68]);
  add(tor(0.032, 0.01, Math.PI * 2, 24), gelap, 0.29, 0.555, 0.1, g, [0.22, 0, -0.68]);
  add(sp(0.075, 18), tanah, 0.16, 0.34, 0.05, g).scale.set(1.15, 0.8, 0.9);
  // garis bakar + bercak lembap di badan bawah
  for (const [y, r] of [[0.16, 0.262], [0.31, 0.252], [0.47, 0.125]]) add(tor(r, 0.008, Math.PI * 2, 42), gelap, 0, y, 0, g, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 0.16, y = 0.1 + (i % 4) * 0.07, r = 0.258 - Math.abs(y - 0.24) * 0.12;
    const q = add(sp(0.02 + (i % 3) * 0.005, 12), lembap, Math.sin(a) * r, y, Math.cos(a) * r, g);
    q.scale.set(1, 1.45, 0.28); q.rotation.y = a;
  }
  gab(g);
  return g;
}

function properti(A) {
  const { S, add, bx, cy, sp, tor, pr, gab, krom, hitam, tiap } = A;
  buatKendi(A, 'kendi', '#b96f45');
  buatKendi(A, 'kendiLama', '#b96f45');
  buatKendi(A, 'kendiMacro', '#bd7648');

  // tumbler 3D mahal: matte teal, cincin emas, tutup hitam
  { const g = pr('tumbler'), badan = S('', '#315f66', 0.32, { m: 0.45, env: 1.15 });
    add(cy(0.052, 0.044, 0.27, 36), badan, 0, 0.135, 0, g);
    add(cy(0.0535, 0.052, 0.035, 36), S('', '#d9a441', 0.28, { m: 0.85, env: 1.4 }), 0, 0.185, 0, g);
    add(cy(0.056, 0.056, 0.045, 36), hitam, 0, 0.292, 0, g);
    add(bx(0.055, 0.028, 0.045, 1, 0.008), S('', '#d9a441', 0.3, { m: 0.8 }), 0.012, 0.326, 0, g);
    add(cy(0.023, 0.023, 0.012, 24), S('', '#f4e3b2', 0.35, { m: 0.55 }), 0, 0.125, 0.049, g, [Math.PI / 2, 0, 0]);
    gab(g); }

  // gelas 3D berisi air
  { const g = pr('gelas'), kacaG = new THREE.MeshStandardMaterial({ color: '#dff4fa', roughness: 0.08, transparent: true, opacity: 0.38, envMapIntensity: 1.3 });
    const luar = add(cy(0.052, 0.043, 0.145, 32), kacaG, 0, 0.073, 0, g); luar.userData.ndSkip = true; luar.castShadow = false;
    add(cy(0.047, 0.04, 0.105, 32), S('', '#8fd8f2', 0.18, { tr: 0.72, env: 0.9 }), 0, 0.058, 0, g).userData.ndSkip = true;
    add(tor(0.052, 0.005, Math.PI * 2, 36), S('', '#f4fcff', 0.2), 0, 0.146, 0, g, [Math.PI / 2, 0, 0]).userData.ndSkip = true;
    gab(g); }

  // kipas angin berdiri; bilah berputar lewat world.kipas (radian), pita penanda angin
  let bilah, pita;
  { const g = pr('kipas'), rangka = S('', '#d8dee6', 0.42, { m: 0.45 });
    add(cy(0.24, 0.27, 0.055, 36), S('', '#315f66', 0.5), 0, 0.028, 0, g);
    add(cy(0.035, 0.045, 0.92, 18), rangka, 0, 0.51, 0, g);
    add(sp(0.11, 22), S('', '#315f66', 0.45), 0, 1.08, -0.08, g).scale.set(1, 1, 1.35);
    bilah = new THREE.Group(); bilah.position.set(0, 1.08, 0.035); g.add(bilah);
    for (let i = 0; i < 3; i++) {
      const b = add(sp(0.21, 20), S('', '#9fc4d8', 0.38, { tr: 0.82 }), 0, 0.19, 0, bilah);
      b.scale.set(0.62, 1.05, 0.12); b.rotation.z = 0.5;
      const holder = new THREE.Group(); holder.rotation.z = i * Math.PI * 2 / 3; bilah.add(holder); holder.add(b); b.position.set(0.08, 0.2, 0);
    }
    add(sp(0.075, 20), S('', '#d9a441', 0.35, { m: 0.6 }), 0, 1.08, 0.075, g).scale.z = 0.55;
    for (const r of [0.16, 0.25, 0.34, 0.42]) add(tor(r, 0.006, Math.PI * 2, 48), rangka, 0, 1.08, 0.085, g);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; add(cy(0.004, 0.004, 0.84, 6), rangka, Math.cos(a) * 0, 1.08, 0.085, g, [0, 0, a + Math.PI / 2]); }
    pita = add(bx(0.035, 0.34, 0.008, 1), S('', '#e2473f', 0.8), 0.31, 0.72, 0.1, g);
    gab(g); }
  tiap((s) => { if (bilah) bilah.rotation.z = s.kipas || 0; if (pita) pita.rotation.z = 0.12 + (s.pita || 0); });

  // kabel + colokan dicabut (visual "nggak dicolok listrik")
  { const g = pr('kabelPutus');
    const kurva = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.28, 0.28, 0), new THREE.Vector3(-0.1, 0.08, 0.03), new THREE.Vector3(0.12, 0.05, 0), new THREE.Vector3(0.3, 0.16, -0.02)]);
    add(new THREE.TubeGeometry(kurva, 32, 0.016, 8), hitam, 0, 0, 0, g);
    add(bx(0.09, 0.07, 0.07, 1, 0.012), hitam, 0.36, 0.18, -0.02, g, [0, 0, -0.35]);
    for (const d of [-0.02, 0.02]) add(cy(0.006, 0.006, 0.07, 8), krom, 0.425, 0.205 + d, -0.02, g, [0, 0, Math.PI / 2 - 0.35]);
    gab(g); }

  // es batu imajiner untuk pertanyaan anak
  { const g = pr('esBatu'), es = S('', '#cfeefc', 0.16, { tr: 0.78, env: 1.2 });
    for (const [x, y, z, r] of [[-0.14, 0.12, 0, 0.4], [0.02, 0.22, -0.03, -0.3], [0.16, 0.1, 0.02, 0.7], [0, 0.02, 0.05, 0.1]]) {
      const q = add(bx(0.15, 0.15, 0.15, 1, 0.035), es, x, y, z, g, [r, r * 0.7, r * 0.4]); q.userData.ndSkip = true;
    }
    gab(g); }

  // barang lama untuk CTA: bakul + radio kayu + daun pisang lipat (siluet seri berikutnya)
  { const g = pr('barangLama');
    add(cy(0.22, 0.15, 0.2, 26), S('kayu', '#d8a468', 0.95), -0.48, 0.1, 0, g);
    add(bx(0.52, 0.3, 0.18, 1.1, 0.025), S('kayu', '#8a5f3c', 0.7), 0.18, 0.15, -0.02, g);
    add(cy(0.085, 0.085, 0.025, 28), S('', '#3a3438', 0.7), 0.02, 0.15, 0.085, g, [Math.PI / 2, 0, 0]);
    add(bx(0.2, 0.07, 0.025, 1), S('', '#f4e3b2', 0.5), 0.34, 0.2, 0.085, g);
    add(cy(0.006, 0.006, 0.55, 8), krom, 0.42, 0.5, -0.04, g, [0, 0, -0.55]);
    for (let i = 0; i < 3; i++) { const q = add(sp(0.24, 18), S('', i % 2 ? '#4f8f4a' : '#67a856', 0.85), 0.62 + i * 0.05, 0.1 + i * 0.035, 0.08 - i * 0.04, g, [0.2, i * 0.5, -0.35]); q.scale.set(1.25, 0.16, 0.55); }
    gab(g); }
}

function fx(A) {
  const { S, add, bx, cy, sp, tor, pr, gab } = A;
  // aliran tuang kendi -> gelas
  { const g = pr('tuang'), air = new THREE.MeshStandardMaterial({ color: '#aee6fa', roughness: 0.1, transparent: true, opacity: 0.82, emissive: '#5fb8dd', emissiveIntensity: 0.25 });
    const kurva = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.42, 0), new THREE.Vector3(0.05, 0.28, 0), new THREE.Vector3(0.055, 0.12, 0), new THREE.Vector3(0.04, 0, 0)]);
    const q = add(new THREE.TubeGeometry(kurva, 24, 0.014, 10), air, 0, 0, 0, g); q.userData.ndSkip = true; q.castShadow = false;
    for (let i = 0; i < 7; i++) { const d = add(sp(0.016 - i * 0.001, 10), air, 0.045 + Math.sin(i * 2.1) * 0.012, 0.05 + i * 0.05, 0, g); d.scale.y = 1.7; d.userData.ndSkip = true; }
    gab(g); }

  // pori kecil di permukaan macro: titik gelap + tetes biru keluar
  { const g = pr('poriFX');
    for (let i = 0; i < 90; i++) {
      const a = -1.05 + (i % 15) * 0.15, y = 0.08 + Math.floor(i / 15) * 0.085, r = 0.272 - Math.abs(y - 0.25) * 0.1;
      const q = add(sp(0.006 + (i % 3) * 0.002, 8), S('', i % 4 ? '#4a2c1e' : '#8fd8f2', 0.55), Math.sin(a) * r, y, Math.cos(a) * r, g);
      q.scale.z = 0.35; q.rotation.y = a;
    }
    gab(g); }

  // rembesan + uap: tetes di badan, kabut biru-putih naik
  { const g = pr('uapFX'), uap = new THREE.MeshStandardMaterial({ color: '#eaf8ff', roughness: 1, transparent: true, opacity: 0.2, depthWrite: false });
    for (let i = 0; i < 18; i++) {
      const a = -0.85 + (i % 6) * 0.34, y = 0.13 + Math.floor(i / 6) * 0.13, r = 0.278 - Math.abs(y - 0.25) * 0.08;
      const d = add(sp(0.018, 12), S('', '#9fe2fa', 0.15, { tr: 0.85, env: 1.1 }), Math.sin(a) * r, y, Math.cos(a) * r, g);
      d.scale.set(0.8, 1.5, 0.45); d.rotation.y = a; d.userData.ndSkip = true;
    }
    for (let i = 0; i < 16; i++) {
      const t = i / 15, q = add(sp(0.035 + t * 0.065, 16), uap, Math.sin(i * 1.7) * (0.12 + t * 0.22), 0.34 + t * 0.72, 0.18 + Math.cos(i * 1.3) * 0.08, g);
      q.scale.set(1.25, 0.72, 0.55); q.castShadow = false; q.userData.ndSkip = true;
    }
    gab(g); }

  // panas ikut pergi: gelombang oranye naik menjauh dari kendi
  { const g = pr('panasFX'), panas = new THREE.MeshBasicMaterial({ color: '#ff9a3c', transparent: true, opacity: 0.78 });
    for (let k = 0; k < 5; k++) {
      const x0 = -0.28 + k * 0.14, pts = [];
      for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector3(x0 + Math.sin(t * 9 + k) * 0.045, t * 0.85, 0.12)); }
      const q = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.014, 8), panas, 0, 0, 0, g);
      q.castShadow = false; q.userData.ndSkip = true;
      add(cy(0.001, 0.035, 0.09, 12), panas, x0 + Math.sin(9 + k) * 0.045, 0.9, 0.12, g).userData.ndSkip = true;
    }
    gab(g); }

  // adem: cincin biru + kilau bintang kecil di sekitar gelas/kendi
  { const g = pr('ademFX'), biru = new THREE.MeshBasicMaterial({ color: '#7fd8fa', transparent: true, opacity: 0.72 });
    for (let i = 0; i < 3; i++) { const q = add(tor(0.2 + i * 0.11, 0.012, Math.PI * 2, 48), biru, 0, 0.08 + i * 0.13, 0, g, [Math.PI / 2.25, 0, i * 0.4]); q.castShadow = false; q.userData.ndSkip = true; }
    for (let i = 0; i < 10; i++) {
      const a = i * 0.63, q = add(new THREE.OctahedronGeometry(0.035), S('', '#dff6ff', 0.2, { em: '#9fe2fa', ei: 0.9 }), Math.cos(a) * (0.3 + (i % 3) * 0.08), 0.12 + (i % 4) * 0.13, Math.sin(a) * 0.18, g, [0.4, a, 0.2]);
      q.scale.y = 1.8; q.castShadow = false; q.userData.ndSkip = true;
    }
    gab(g); }

  // silang merah untuk kulkas/listrik/es: bukan dari situ
  { const g = pr('silang'), merah = S('', '#e2473f', 0.45);
    add(bx(0.62, 0.085, 0.035, 1, 0.02), merah, 0, 0, 0, g, [0, 0, 0.72]);
    add(bx(0.62, 0.085, 0.035, 1, 0.02), merah, 0, 0, 0, g, [0, 0, -0.72]);
    gab(g); }
}
