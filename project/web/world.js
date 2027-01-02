// world.js: Episode 1 bangun bangunan — rumah cutaway orisinal di tanah 6 x 12 m (set tes yang lolos).
// Rumah dipecah jadi grup tahap (pr) supaya story.js bisa menjatuhkan tiap tahap berurutan;
// frame hero akhir sama dengan frame tes yang lolos, atap utuh hanya tamu sementara.
// Sumbu: x lebar tanah (-3..3), z kedalaman (depan/jalan +6, belakang -6), y tinggi. Semua satuan meter.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { kendaraan } from './world-sets.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  kendaraan(A); // mobilC dipakai sebagai mobil carport; properti lain tidak ditampilkan
  lingkungan(A);
  rumahUtama(A);
  return A.selesai();
}

function bahan(A) {
  const { S } = A;
  return {
    dinding: S('plester', '#fff7ea', 0.92, { ns: 0.55 }),
    dindingHangat: S('plester', '#f3dfc2', 0.92, { ns: 0.55 }),
    aksen: S('plester', '#d98a5f', 0.88, { ns: 0.7 }),
    beton: S('beton', '#e8e0d2', 0.9),
    paving: S('paving', '#f2e3cd', 0.9, { ns: 1.0 }),
    kayu: S('kayu', '#c98d5c', 0.72),
    kayuGelap: S('kayu', '#8a5a38', 0.76),
    kayuMuda: S('kayu', '#e8c08e', 0.7),
    genteng: S('genteng', '#e8c2ae', 0.9, { ns: 1.25 }),
    rumput: S('rumput', '#b9c98e', 1, { ns: 1.25 }),
    aspal: S('aspal', '#cfc9ca', 0.9, { ns: 1.0 }),
    tanah: S('tanah', '#c9a37e', 1, { ns: 1.2 }),
    putih: S('', '#fffaf0', 0.72),
    krem: S('', '#f3e4c6', 0.9),
    kuning: S('', '#ffd92e', 0.38, { em: '#ffb400', ei: 0.55 }),
    air: new THREE.MeshStandardMaterial({ color: '#62c7d8', roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.82, envMapIntensity: 1.5 }),
    kaca: new THREE.MeshStandardMaterial({ color: '#9fd4e8', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.42, envMapIntensity: 1.6, side: THREE.DoubleSide }),
  };
}

function alatGambar(A, M) {
  const { add, bx, cy, sp, G } = A;
  const box = (w, h, d, m, x, y, z, g, r, bev = 0.012) => add(bx(w, h, d, 1.6, bev), m, x, y, z, g, r);
  const slab = (x0, x1, z0, z1, y, tebal, m, g) => box(x1 - x0, tebal, z1 - z0, m, (x0 + x1) / 2, y, (z0 + z1) / 2, g, null, 0.008);
  const garisKotak = (x0, x1, z0, z1, y, g, m = M.kuning, t = 0.045) => {
    box(x1 - x0, t, t, m, (x0 + x1) / 2, y, z0, g, null, 0.004);
    box(x1 - x0, t, t, m, (x0 + x1) / 2, y, z1, g, null, 0.004);
    box(t, t, z1 - z0, m, x0, y, (z0 + z1) / 2, g, null, 0.004);
    box(t, t, z1 - z0, m, x1, y, (z0 + z1) / 2, g, null, 0.004);
  };
  const pot = (x, y, z, s, g, warna = '#c96a44') => {
    add(cy(0.17 * s, 0.12 * s, 0.3 * s, 18), A.S('plester', warna, 0.85), x, y + 0.15 * s, z, g);
    A.semak(x, z, 0.62 * s, Math.round((x + 10) * 7 + z * 3), g, { y: y + 0.22 * s, bunga: s > 0.9 });
  };
  return { box, slab, garisKotak, pot, G, add, cy, sp };
}

function lingkungan(A) {
  const M = bahan(A), D = alatGambar(A, M), { box, slab, pot } = D;
  const { lantai, pohon, semak, rumput, jendela, papan, pl, add, G, gab, PI } = A;
  const g = G(0, 0, 0);

  // Tanah besar, jalan, trotoar, dan alas kavling 6 x 12.
  lantai(-24, 24, -24, 18, M.rumput, 2.8, -0.04);
  slab(-13, 13, 7.0, 12.4, 0.0, 0.08, M.aspal, g);                    // jalan depan
  slab(-13, 13, 6.15, 7.0, 0.07, 0.14, M.paving, g);                  // trotoar
  for (let x = -11; x <= 11; x += 2.2) box(1.15, 0.018, 0.13, M.putih, x, 0.055, 9.65, g, null, 0.002);
  slab(-3.08, 3.08, -6.08, 6.08, 0.055, 0.11, M.beton, g);            // pelat kavling
  slab(-2.98, 2.98, -5.98, 5.98, 0.125, 0.035, M.paving, g);
  D.garisKotak(-3, 3, -6, 6, 0.17, g, M.kuning, 0.035);               // batas tanah terbaca

  // Label ukuran kecil di trotoar/samping kavling.
  const label = (teks, x, y, z, ry = 0) => {
    const q = add(pl(1.05, 0.34), papan(teks, 512, 170, '#1d1a20', '#ffd92e', 104), x, y, z, g, [-0.35, ry, 0]);
    q.castShadow = false;
  };
  label('6 m', 0, 0.34, 6.48);
  label('12 m', 3.55, 0.34, 0.2, 0.25);

  rumahTetangga(A, M, D, -7.45, '#f0dfb8', '#e2aa92', 1);
  rumahTetangga(A, M, D, 7.45, '#cfe0d8', '#dda08c', -1);

  // Latar belakang dan tanaman pembingkai, tidak menutup rumah utama.
  for (const [x, z, s, sd] of [[-10.5, -8, 1.25, 3], [10.8, -7.5, 1.15, 5], [-8.5, 4.8, 0.9, 7], [9.2, 5.2, 0.85, 9], [-13, -2, 1.35, 11], [13.5, -1, 1.3, 13]]) pohon(x, z, s, sd);
  for (const [x, z, s, sd] of [[-3.55, 5.7, 0.8, 2], [3.55, 5.65, 0.75, 4], [-3.6, -5.8, 0.9, 6], [3.6, -5.7, 0.85, 8]]) semak(x, z, s, sd, g, { y: 0.05, bunga: sd % 4 === 2 });
  rumput([[-3.45, 3.8, 0.35], [3.45, 3.4, 0.32], [-3.5, -2.5, 0.3], [3.5, -3.2, 0.34]], g);
  pot(-2.72, 0.14, 5.72, 0.8, g); pot(2.72, 0.14, 5.72, 0.8, g, '#3f7f6a');
  gab(g);
}

function rumahTetangga(A, M, D, cx, warna, warnaAtap, arah) {
  const { box, slab, pot } = D, { G, gab, jendela, semak, PI } = A;
  const g = G(cx, 0, -1.75), dinding = A.S('plester', warna, 0.92, { ns: 0.7 }), atap = A.S('genteng', warnaAtap, 0.92, { ns: 1.25 });
  slab(-3.05, 3.05, -6.1, 6.1, 0.06, 0.12, M.paving, g);
  box(5.9, 3.25, 10.8, dinding, 0, 1.72, -0.35, g, null, 0.02);       // badan rumah tetangga
  box(6.15, 0.28, 11.0, M.beton, 0, 0.2, -0.35, g, null, 0.01);
  // Atap pelana genteng: dua bidang miring + bubungan.
  box(3.55, 0.16, 11.35, atap, -1.48, 4.12, -0.35, g, [0, 0, 0.52], 0.01);
  box(3.55, 0.16, 11.35, atap, 1.48, 4.12, -0.35, g, [0, 0, -0.52], 0.01);
  A.add(A.cy(0.11, 0.11, 11.4, 14), atap, 0, 4.92, -0.35, g, [PI / 2, 0, 0]);
  // Teras depan, pintu, jendela, pagar rendah, pot.
  slab(-2.75, 2.75, 4.65, 6.05, 0.18, 0.16, M.paving, g);
  box(6.15, 0.1, 1.75, atap, 0, 2.78, 5.28, g, [0.16, 0, 0], 0.01);
  for (const s of [-1, 1]) box(0.13, 2.45, 0.13, M.kayuMuda, s * 2.72, 1.45, 5.92, g);
  box(0.98, 2.12, 0.09, M.kayuGelap, arah * 1.25, 1.28, 5.08, g);
  jendela(g, -arah * 1.45, 1.72, 5.08, 1.35, 1.1);
  for (let x = -2.8; x <= 2.81; x += 0.56) if (Math.abs(x - arah * 1.25) > 0.72) box(0.07, 0.72, 0.07, M.kayuMuda, x, 0.52, 6.02, g);
  box(5.75, 0.07, 0.07, M.kayu, 0, 0.82, 6.02, g);
  pot(-arah * 2.35, 0.24, 5.62, 0.85, g); pot(arah * 2.35, 0.24, 5.62, 0.75, g, '#3f7fcf');
  semak(-arah * 2.45, 4.75, 0.75, Math.round(cx * 3), g, { y: 0.2, bunga: true });
  gab(g);
}

function rumahUtama(A) {
  const M = bahan(A), D = alatGambar(A, M), { box, slab, garisKotak, pot } = D;
  const { G, gab, jendela, semak, pohon, PI, add, cy, sp, pl } = A;
  let g = A.pr('tahapLantai');
  const y0 = 0.14;          // lantai dasar
  const y1 = 3.18;          // lantai atas
  const yAtap = 6.18;       // tepi atas dinding belakang/kiri, atap sengaja dibuka

  // ---------- tahap 1: lantai dasar ----------
  slab(-2.95, 2.95, -5.95, 3.05, y0, 0.16, M.kayuMuda, g);            // lantai dasar rumah
  gab(g);

  // ---------- tahap 2: dinding dasar (belakang/kiri hanya setinggi lantai dasar) ----------
  g = A.pr('tahapDindingDasar');
  box(6.0, y1 - y0, 0.18, M.dinding, 0, (y0 + y1) / 2, -5.98, g, null, 0.01);        // belakang bawah
  box(0.18, y1 - y0, 9.0, M.dindingHangat, -2.98, (y0 + y1) / 2, -1.48, g, null, 0.01); // kiri bawah
  box(0.16, 1.08, 9.0, M.dinding, 2.98, y0 + 0.54, -1.48, g, null, 0.01);                 // kanan bawah terpotong
  box(6.0, 0.82, 0.16, M.dinding, 0, y0 + 0.41, 3.02, g, null, 0.01);                     // depan dasar rendah
  for (const [x, z] of [[-2.9, -5.9], [2.9, -5.9], [-2.9, 2.95], [2.9, 2.95]]) box(0.22, z > 0 ? 1.0 : y1 - y0, 0.22, M.beton, x, y0 + (z > 0 ? 0.5 : (y1 - y0) / 2), z, g);
  // Detail dinding kiri bawah: planter, AC, pipa, lampu.
  { const z = 1.9, y = 0.95; box(0.16, 0.28, 1.05, M.aksen, -2.84, y, z, g); semak(-2.78, z, 0.55, Math.round(z * 5 + 40), g, { y: y + 0.08, bunga: true }); }
  box(0.28, 0.62, 0.86, A.S('', '#dfe6ea', 0.45), -2.8, 2.55, -0.7, g, null, 0.025);
  add(cy(0.045, 0.045, 2.9, 12), A.baja('#9aa2ad', 0.5), -2.82, 1.6, 2.55, g);
  for (const z of [-1.4, 1.8]) { box(0.12, 0.3, 0.18, M.kayuGelap, -2.84, 2.45, z, g); add(sp(0.075, 14), A.S('', '#fff0c0', 0.25, { em: '#ffd98a', ei: 0.45 }), -2.76, 2.45, z, g); }
  jendela(g, -1.7, 1.72, -5.86, 1.1, 0.95);
  const jKiri2 = G(-2.86, 0, 0.9, g); jKiri2.rotation.y = PI / 2; jendela(jKiri2, 0, 1.75, 0, 1.25, 1.05);
  gab(g);

  // ---------- tahap 4: pelat lantai atas + balkon (tangga menyusul di bawah) ----------
  g = A.pr('tahapLantaiAtas');
  slab(-2.95, 0.48, -5.95, -0.55, y1, 0.18, M.kayuMuda, g);           // pelat atas kiri/kamar
  slab(0.48, 2.95, -5.95, -1.85, y1, 0.18, M.kayuMuda, g);            // pelat atas kanan belakang; void di kanan depan
  slab(-2.95, 0.48, -0.55, 0.25, y1 - 0.02, 0.14, M.beton, g);        // balkon/landing kecil menghadap ruang keluarga
  box(5.98, 0.16, 0.14, M.aksen, 0, y1 - 0.02, -0.48, g);
  box(0.14, 0.16, 1.35, M.aksen, 0.52, y1 - 0.02, -1.18, g);

  gab(g);

  // ---------- tahap 5: dinding atas cutaway + rangka atap terbuka ----------
  g = A.pr('tahapDindingAtas');
  box(6.0, yAtap - y1, 0.18, M.dinding, 0, (y1 + yAtap) / 2, -5.98, g, null, 0.01);       // belakang atas
  box(0.18, yAtap - y1, 9.0, M.dindingHangat, -2.98, (y1 + yAtap) / 2, -1.48, g, null, 0.01); // kiri atas
  box(0.16, 0.72, 4.1, M.dinding, 2.98, y1 + 0.36, -3.9, g, null, 0.01);                  // kanan atas rendah
  box(3.45, 0.66, 0.16, M.dinding, -1.22, y1 + 0.33, -0.52, g, null, 0.01);               // depan atas rendah
  for (const [x, z] of [[-2.9, -5.9], [2.9, -5.9]]) box(0.22, yAtap - y1, 0.22, M.beton, x, y1 + (yAtap - y1) / 2, z, g);
  box(6.05, 0.2, 0.24, M.kayuGelap, 0, yAtap + 0.02, -5.98, g);
  box(0.24, 0.2, 9.05, M.kayuGelap, -2.98, yAtap + 0.02, -1.48, g);
  // Sisa bidang atap kecil di belakang kiri: menunjukkan atap dibuka, bukan rumah belum jadi.
  box(2.25, 0.1, 1.15, M.genteng, -1.82, yAtap + 0.28, -5.48, g, [0.34, 0, 0.08], 0.008);

  // Rangka atap yang dibuka: kasau tipis dari dinding belakang, interior tetap terlihat.
  for (const x of [-2.45, -1.25, -0.05, 1.15, 2.35]) box(0.09, 0.09, 2.15, M.kayuGelap, x, yAtap + 0.34, -5.05, g, [0.3, 0, 0]);
  box(5.9, 0.1, 0.12, M.kayuGelap, 0, yAtap + 0.66, -5.95, g);
  // Detail dinding kiri atas: planter + sisa pipa.
  for (const [z, y] of [[-4.9, 3.85], [-2.2, 3.85]]) { box(0.16, 0.28, 1.05, M.aksen, -2.84, y, z, g); semak(-2.78, z, 0.55, Math.round(z * 5 + 40), g, { y: y + 0.08, bunga: true }); }
  add(cy(0.045, 0.045, 2.85, 12), A.baja('#9aa2ad', 0.5), -2.82, 4.48, 2.55, g);

  // Jendela dinding belakang dan kiri atas.
  jendela(g, -1.65, 4.72, -5.86, 1.25, 1.05);
  jendela(g, 1.55, 4.72, -5.86, 1.25, 1.05);
  const jKiri = G(-2.86, 0, -3.7, g); jKiri.rotation.y = PI / 2; jendela(jKiri, 0, 4.65, 0, 1.2, 1.0);
  gab(g);

  // ---------- tahap 6: partisi + isi tiga kamar ----------
  g = A.pr('tahapKamar');

  // ---------- partisi kamar atas (rendah agar isi terlihat) ----------
  const partisi = (w, d, x, z, y = y1, h = 0.82) => box(w, h, d, M.dinding, x, y + h / 2, z, g, null, 0.008);
  partisi(5.9, 0.13, 0, -3.38);                 // pemisah kamar belakang / depan
  partisi(0.13, 2.55, -0.12, -4.68);            // pemisah dua kamar belakang
  partisi(0.13, 2.8, 0.48, -1.98);              // pemisah kamar depan / landing+void
  partisi(2.45, 0.13, 1.72, -1.85);             // tepi kamar mandi/landing ke void
  // Bukaan pintu digambarkan panel kayu miring terbuka.
  for (const [x, z, ry] of [[-0.45, -3.3, 0.65], [0.75, -3.3, -0.55], [0.42, -1.15, 0.8]]) box(0.78, 1.08, 0.05, M.kayu, x, y1 + 0.55, z, g, [0, ry, 0]);

  // Sorotan kuning batas tiga kamar.
  garisKotak(-2.88, -0.2, -5.88, -3.45, y1 + 0.86, g);
  garisKotak(0.02, 2.88, -5.88, -3.45, y1 + 0.86, g);
  garisKotak(-2.88, 0.4, -3.3, -0.62, y1 + 0.86, g);

  kasur(A, M, D, -1.62, y1 + 0.1, -4.55, '#5f8f86', g);
  kasur(A, M, D, 1.55, y1 + 0.1, -4.55, '#d98a5f', g);
  kasur(A, M, D, -1.55, y1 + 0.1, -2.05, '#7a86c8', g, PI / 2);
  lemari(A, M, D, -2.48, y1 + 0.1, -3.78, g, 0);
  lemari(A, M, D, 2.48, y1 + 0.1, -3.78, g, 0);
  mejaKecil(A, M, D, -0.55, y1 + 0.1, -5.48, g);
  mejaKecil(A, M, D, 0.62, y1 + 0.1, -5.48, g);
  mejaKecil(A, M, D, -2.45, y1 + 0.1, -0.98, g);
  karpet(A, M, D, -1.55, y1 + 0.115, -4.35, 2.0, 1.35, '#b9d0c2', g);
  karpet(A, M, D, 1.55, y1 + 0.115, -4.35, 2.0, 1.35, '#f0c9a8', g);
  karpet(A, M, D, -1.35, y1 + 0.115, -1.85, 2.1, 1.45, '#c8cdea', g);

  // Kamar mandi atas kanan: bak, kloset, wastafel.
  box(1.45, 0.52, 0.78, M.putih, 1.45, y1 + 0.36, -5.35, g, null, 0.05);
  const airBak = box(1.28, 0.06, 0.6, M.air, 1.45, y1 + 0.6, -5.35, g, null, 0.02); airBak.userData.ndSkip = true;
  add(cy(0.24, 0.3, 0.42, 22), M.putih, 2.48, y1 + 0.31, -4.45, g);
  box(0.58, 0.12, 0.5, M.putih, 2.42, y1 + 0.62, -3.78, g, null, 0.03);
  box(0.5, 0.55, 0.42, M.kayuMuda, 2.42, y1 + 0.36, -3.78, g);

  gab(g);

  // Tangga + railing ikut tahap lantai atas; grup kedua dengan nama sama tidak bisa,
  // jadi tangga jadi grup sendiri yang dijatuhkan bersamaan di story.js.
  g = A.pr('tahapTangga');
  for (let i = 0; i < 11; i++) box(0.82, 0.16, 0.34, i % 2 ? M.kayuMuda : M.kayu, -2.42, y0 + 0.22 + i * 0.27, -0.82 - i * 0.31, g, null, 0.01);
  for (let i = 0; i < 7; i++) box(0.045, 0.78, 0.045, M.kayuGelap, -1.96, y0 + 0.72 + i * 0.43, -0.95 - i * 0.48, g);
  box(0.055, 0.055, 3.45, M.kayuGelap, -1.96, y0 + 2.05, -2.42, g, [0.72, 0, 0]);
  railing(A, M, D, 0.55, 2.88, -1.82, y1 + 0.1, g, 'x');
  railing(A, M, D, -2.85, 0.4, 0.18, y1 + 0.08, g, 'x');

  gab(g);

  // ---------- tahap 3: ruang keluarga + dapur terbuka ----------
  g = A.pr('tahapRuangDasar');
  karpet(A, M, D, -1.45, y0 + 0.1, 1.35, 2.45, 2.15, '#e8b48c', g);
  sofa(A, M, D, -1.55, y0 + 0.1, 0.55, g);
  mejaKopi(A, M, D, -1.5, y0 + 0.1, 1.55, g);
  // TV rendah di dinding depan terpotong, menghadap sofa.
  box(1.45, 0.42, 0.36, M.kayu, -1.5, y0 + 0.32, 2.68, g);
  box(1.35, 0.78, 0.06, A.hitam, -1.5, y0 + 0.92, 2.72, g);
  const layar = add(pl(1.24, 0.66), A.S('', '#7fb4d8', 0.18, { em: '#4a90c8', ei: 0.35 }), -1.5, y0 + 0.92, 2.68, g, [0, PI, 0]); layar.castShadow = false;
  // Dapur di tepi belakang ruang keluarga, bawah landing.
  box(2.65, 0.88, 0.62, M.kayuMuda, -1.45, y0 + 0.54, -0.28, g);
  box(2.78, 0.08, 0.72, M.beton, -1.45, y0 + 1.02, -0.28, g);
  for (const x of [-2.25, -1.45, -0.65]) box(0.68, 0.62, 0.035, M.kayu, x, y0 + 0.52, 0.045, g);
  box(0.72, 0.05, 0.48, A.baja('#8a929c', 0.35), -2.15, y0 + 1.08, -0.28, g);
  for (const [x, z] of [[-0.78, -0.42], [-0.48, -0.42], [-0.78, -0.14], [-0.48, -0.14]]) add(cy(0.11, 0.11, 0.025, 20), A.hitam, x, y0 + 1.08, z, g);
  add(cy(0.17, 0.14, 0.2, 20), A.baja('#c9ced6', 0.25), -0.62, y0 + 1.2, -0.3, g);
  box(0.62, 1.55, 0.58, A.S('', '#e4ebf0', 0.3, { env: 1.1 }), 0.12, y0 + 0.88, -0.28, g, null, 0.035);
  // Meja makan kecil dekat kolam.
  mejaMakan(A, M, D, -0.05, y0 + 0.1, 1.72, g);

  gab(g);

  // ---------- tahap 7: void/taman dalam + dek (kolam menyusul tahap 8) ----------
  g = A.pr('tahapVoid');
  slab(0.62, 2.92, 0.28, 3.0, y0 + 0.02, 0.2, M.kayu, g);              // dek kayu (lantai area kolam)
  // ---------- void / taman dalam ----------
  slab(0.58, 2.92, -1.82, 0.24, y0 + 0.03, 0.14, M.rumput, g);
  for (const [x, z] of [[1.05, -1.25], [1.55, -0.72], [2.05, -0.2], [2.45, 0.02]]) add(cy(0.3, 0.34, 0.07, 22), M.beton, x, y0 + 0.13, z, g);
  pohon(2.35, -1.28, 0.5, 17, g);
  semak(0.95, -1.48, 0.72, 19, g, { y: y0 + 0.08, bunga: true });
  semak(1.25, 0.02, 0.62, 23, g, { y: y0 + 0.08, bunga: false });
  pot(0.82, y0 + 0.08, -0.72, 0.9, g, '#3f7f6a');
  pot(2.68, y0 + 0.08, -0.25, 0.8, g);
  // Kisi kayu vertikal di tepi void: cahaya masuk, privasi tetap ada.
  for (let x = 0.68; x <= 2.86; x += 0.24) box(0.045, 2.55, 0.045, M.kayu, x, y0 + 1.38, 0.22, g);


  gab(g);

  // ---------- tahap 8: kolam kecil di samping taman ----------
  g = A.pr('tahapKolam');
  box(2.05, 0.52, 2.28, M.beton, 1.78, y0 + 0.32, 1.62, g, null, 0.025);
  box(1.82, 0.42, 2.05, A.S('paving', '#8fc8d8', 0.55), 1.78, y0 + 0.43, 1.62, g, null, 0.018);
  const air = box(1.76, 0.07, 1.99, M.air, 1.78, y0 + 0.66, 1.62, g, null, 0.012); air.userData.ndSkip = true;
  for (let i = 0; i < 3; i++) box(1.35 - i * 0.18, 0.014, 0.028, M.putih, 1.78, y0 + 0.715, 1.05 + i * 0.52, g, null, 0.004);
  for (let i = 0; i < 3; i++) box(0.52, 0.09, 0.28, M.beton, 0.92, y0 + 0.2 + i * 0.17, 2.78 - i * 0.22, g);
  // Payung kolam kecil dan kursi santai.
  add(cy(0.035, 0.045, 1.85, 12), M.kayuGelap, 2.62, y0 + 1.05, 0.62, g);
  add(cy(0.06, 0.72, 0.3, 24), A.S('plester', '#f0c23a', 0.85), 2.62, y0 + 2.05, 0.62, g);
  box(0.52, 0.1, 1.15, M.putih, 0.92, y0 + 0.32, 0.78, g, [-0.08, 0.25, 0], 0.025);
  box(0.52, 0.62, 0.1, M.putih, 0.78, y0 + 0.58, 0.3, g, [-0.5, 0.25, 0], 0.025);

  gab(g);

  // ---------- tahap 9: carport, gerbang, taman depan ----------
  g = A.pr('tahapCarport');
  slab(-2.95, -0.18, 3.05, 6.0, y0 + 0.015, 0.13, M.paving, g);
  slab(-0.1, 2.95, 3.05, 6.0, y0 + 0.02, 0.14, M.rumput, g);
  for (const x of [-2.78, -0.32]) box(0.14, 2.55, 0.14, M.kayuGelap, x, y0 + 1.35, 5.78, g);
  for (let i = 0; i < 5; i++) box(2.72, 0.06, 0.13, i % 2 ? M.kayuMuda : M.kayu, -1.55, y0 + 2.68, 3.45 + i * 0.58, g, [0.06, 0, 0]);
  // Gerbang geser terbuka sebagian + pagar depan rendah.
  for (let x = -2.85; x <= 2.86; x += 0.38) if (x < -2.55 || x > 0.15) box(0.055, 0.78, 0.055, M.kayuGelap, x, y0 + 0.48, 5.98, g);
  box(3.05, 0.07, 0.07, M.kayu, 1.48, y0 + 0.86, 5.98, g);
  box(0.65, 0.07, 0.07, M.kayu, -2.68, y0 + 0.86, 5.98, g);
  for (let i = 0; i < 5; i++) add(cy(0.34, 0.38, 0.07, 24), M.beton, 0.62 + i * 0.12, y0 + 0.14, 5.55 - i * 0.52, g);
  semak(2.45, 4.35, 0.95, 29, g, { y: y0 + 0.08, bunga: true });
  semak(1.15, 5.45, 0.7, 31, g, { y: y0 + 0.08, bunga: false });
  pot(0.35, y0 + 0.08, 3.35, 0.95, g);
  pot(2.68, y0 + 0.08, 3.35, 0.85, g, '#3f7fcf');
  // Pintu masuk dari taman ke ruang keluarga.
  box(0.92, 1.95, 0.08, M.kayuGelap, 0.28, y0 + 1.05, 3.08, g, [0, -0.5, 0]);
  gab(g);

  // Atap utuh sementara: dua bidang genteng lokal di sekitar titik tengahnya,
  // story.js menjatuhkannya menutup rumah lalu mengangkatnya pergi (atap dibuka).
  // Tidak tampil di frame hero akhir.
  for (const [nama, arah] of [['atapKiri', 1], ['atapKanan', -1]]) {
    const a = A.pr(nama);
    box(3.75, 0.14, 9.75, M.genteng, 0, 0, 0, a, [0, 0, arah * 0.48], 0.01);
    box(3.75, 0.07, 0.18, M.kayuGelap, 0, -0.1, 4.82, a, [0, 0, arah * 0.48]);
    box(3.75, 0.07, 0.18, M.kayuGelap, 0, -0.1, -4.82, a, [0, 0, arah * 0.48]);
    gab(a);
  }
}

function karpet(A, M, D, x, y, z, w, d, warna, g) {
  D.box(w, 0.035, d, A.S('plester', warna, 0.98, { ns: 0.45 }), x, y, z, g, null, 0.012);
  D.box(w - 0.22, 0.04, d - 0.22, A.S('plester', '#fff3df', 0.98, { ns: 0.35 }), x, y + 0.004, z, g, null, 0.01);
}
function kasur(A, M, D, x, y, z, warna, g, ry = 0) {
  const k = A.G(x, y, z, g); k.rotation.y = ry;
  D.box(1.42, 0.26, 2.02, M.kayu, 0, 0.16, 0, k, null, 0.025);
  D.box(1.34, 0.22, 1.94, M.putih, 0, 0.39, 0, k, null, 0.055);
  D.box(1.38, 0.11, 1.28, A.S('plester', warna, 0.95, { ns: 0.7 }), 0, 0.5, 0.3, k, null, 0.04);
  for (const s of [-1, 1]) D.box(0.54, 0.15, 0.36, M.putih, s * 0.33, 0.56, -0.72, k, null, 0.06);
  D.box(1.46, 0.86, 0.08, M.kayuGelap, 0, 0.55, -1.02, k, null, 0.02);
}
function lemari(A, M, D, x, y, z, g) {
  D.box(0.82, 1.55, 0.42, M.kayuMuda, x, y + 0.78, z, g, null, 0.02);
  for (const s of [-1, 1]) { D.box(0.36, 1.34, 0.035, M.kayu, x + s * 0.2, y + 0.78, z + 0.225, g); A.add(A.sp(0.032, 12), A.krom, x + s * 0.055, y + 0.78, z + 0.26, g); }
}
function mejaKecil(A, M, D, x, y, z, g) {
  D.box(0.58, 0.06, 0.42, M.kayu, x, y + 0.52, z, g);
  for (const a of [-1, 1]) for (const b of [-1, 1]) D.box(0.05, 0.5, 0.05, M.kayuGelap, x + a * 0.24, y + 0.26, z + b * 0.16, g);
  D.box(0.24, 0.05, 0.17, A.S('', '#d8453a', 0.7), x - 0.08, y + 0.58, z, g, [0, 0.35, 0]);
  A.add(A.cy(0.055, 0.045, 0.1, 16), M.putih, x + 0.16, y + 0.6, z + 0.05, g);
}
function sofa(A, M, D, x, y, z, g) {
  const c = A.S('plester', '#4f86b8', 0.95, { ns: 0.65 }), c2 = A.S('plester', '#6fa2cf', 0.95, { ns: 0.65 });
  D.box(1.95, 0.28, 0.82, c, x, y + 0.24, z, g, null, 0.055);
  D.box(1.95, 0.62, 0.2, c, x, y + 0.62, z - 0.34, g, [-0.1, 0, 0], 0.07);
  for (const s of [-1, 1]) { D.box(0.2, 0.48, 0.82, c, x + s * 0.98, y + 0.38, z, g, null, 0.07); D.box(0.84, 0.15, 0.62, c2, x + s * 0.43, y + 0.42, z + 0.06, g, null, 0.05); }
  D.box(0.4, 0.36, 0.13, A.S('plester', '#f0c23a', 0.95), x - 0.58, y + 0.62, z - 0.14, g, [-0.25, 0.2, 0.1], 0.05);
  D.box(0.38, 0.34, 0.13, A.S('plester', '#e0705a', 0.95), x + 0.58, y + 0.62, z - 0.14, g, [-0.25, -0.15, -0.08], 0.05);
}
function mejaKopi(A, M, D, x, y, z, g) {
  D.box(1.05, 0.07, 0.58, M.kayuMuda, x, y + 0.38, z, g, null, 0.018);
  for (const a of [-1, 1]) for (const b of [-1, 1]) D.box(0.055, 0.36, 0.055, M.kayuGelap, x + a * 0.45, y + 0.18, z + b * 0.22, g);
  D.box(0.3, 0.045, 0.22, A.S('', '#2f7a6a', 0.7), x - 0.18, y + 0.44, z, g, [0, -0.25, 0]);
  A.add(A.cy(0.06, 0.05, 0.1, 16), M.putih, x + 0.25, y + 0.46, z + 0.08, g);
}
function mejaMakan(A, M, D, x, y, z, g) {
  D.box(1.05, 0.07, 0.72, M.kayuMuda, x, y + 0.72, z, g, null, 0.018);
  for (const a of [-1, 1]) for (const b of [-1, 1]) D.box(0.06, 0.7, 0.06, M.kayuGelap, x + a * 0.45, y + 0.36, z + b * 0.28, g);
  for (const [cx, cz, ry] of [[-0.72, 0, Math.PI / 2], [0.72, 0, -Math.PI / 2], [0, -0.62, 0], [0, 0.62, Math.PI]]) {
    const k = A.G(x + cx, y, z + cz, g); k.rotation.y = ry;
    D.box(0.42, 0.06, 0.42, M.kayu, 0, 0.46, 0, k, null, 0.015);
    D.box(0.42, 0.52, 0.06, M.kayu, 0, 0.76, -0.2, k, [-0.08, 0, 0], 0.015);
    for (const a of [-1, 1]) for (const b of [-1, 1]) D.box(0.045, 0.45, 0.045, M.kayuGelap, a * 0.17, 0.23, b * 0.17, k);
  }
  A.add(A.cy(0.16, 0.12, 0.08, 20), M.putih, x, y + 0.8, z, g);
  for (let i = 0; i < 5; i++) A.add(A.sp(0.055, 12), A.S('', i % 2 ? '#f0a02a' : '#e84a3a', 0.55), x + Math.cos(i * 1.26) * 0.09, y + 0.88, z + Math.sin(i * 1.26) * 0.09, g);
}
function railing(A, M, D, x0, x1, z, y, g, sumbu) {
  const n = Math.max(3, Math.round((x1 - x0) / 0.42));
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; D.box(0.04, 0.78, 0.04, M.kayuGelap, x, y + 0.39, z, g); }
  D.box(x1 - x0, 0.055, 0.055, M.kayu, (x0 + x1) / 2, y + 0.8, z, g);
  D.box(x1 - x0, 0.04, 0.04, M.kayu, (x0 + x1) / 2, y + 0.42, z, g);
}
