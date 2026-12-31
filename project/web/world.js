// world.js — lokasi Episode 1 "Rumah Terakhir Ibu": gang/teras rumah Ibu (x=0),
// ruang tamu + dapur Ibu (shell ruangan di x=60, dibedakan properti).
import { alat, muatTekstur } from './world-tools.js';
import { kampung, ruangan, kendaraan } from './world-sets.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene);
  kampung(A);
  kendaraan(A);
  ruangan(A, { x: 60, z: 0, cat: '#f2dfba' });
  luar(A);
  dalam(A);
  return A.selesai();
}

// ---------- luar: pagar + plang SUDAH TERJUAL cat masih basah ----------
function luar(A) {
  const { S, add, bx, cy, sp, pr, gab, papan, pl, hitam } = A;
  // pagar kayu depan rumah Ibu (kiri gang) + gerbang miring terbuka
  { const g = pr('pagarIbu'), ky = S('kayu', '#d8b088', 0.8), ky2 = S('kayu', '#c49a68', 0.85);
    for (let i = 0; i < 16; i++) { const z = -7.4 + i * 0.34; if (z > -3.9 && z < -2.6) continue;
      add(bx(0.05, 1.05 + (i % 3) * 0.05, 0.26, 1, 0.012), i % 2 ? ky : ky2, 0, 0.55, z, g); }
    for (const y of [0.32, 0.82]) { add(bx(0.05, 0.08, 3.6, 1), ky2, 0.05, y, -5.7, g); add(bx(0.05, 0.08, 1.4, 1), ky2, 0.05, y, -1.95, g); }
    for (const z of [-7.4, -3.95, -2.55, -1.3]) add(bx(0.12, 1.25, 0.12, 1, 0.02), S('kayu', '#a87c4e', 0.85), 0, 0.62, z, g);
    // gerbang terbuka miring ke dalam
    const gt = pr('gerbangIbu');
    for (let i = 0; i < 4; i++) add(bx(0.04, 0.95, 0.24, 1, 0.01), ky, 0, 0.52, -0.45 + i * 0.3, gt);
    for (const y of [0.3, 0.78]) add(bx(0.04, 0.07, 1.25, 1), ky2, 0.04, y, 0, gt);
    gab(g); gab(gt); }
  // plang besar: papan putih, huruf merah, tetes cat basah mengilap di bawah huruf
  { const g = pr('plangTerjual');
    for (const s of [-1, 1]) add(bx(0.09, 1.7, 0.09, 1, 0.015), S('kayu', '#8a6238', 0.85), s * 0.72, 0.85, -0.06, g);
    add(bx(1.95, 1.02, 0.06, 1.4, 0.02), S('kayu', '#f7efdc', 0.55), 0, 1.62, 0, g);
    add(pl(1.88, 0.95), papan('SUDAH\nTERJUAL', 900, 460, '#fff8ea', '#c1271e', 210, { tepi: '#c1271e' }), 0, 1.62, 0.036, g);
    const catBasah = S('', '#c1271e', 0.12, { env: 1.4 });
    for (const [x, l] of [[-0.62, 0.3], [-0.3, 0.44], [0.05, 0.26], [0.38, 0.5], [0.68, 0.34]]) {
      add(cy(0.016, 0.02, l, 10), catBasah, x, 1.12 - l / 2, 0.045, g);
      add(sp(0.03, 12), catBasah, x, 1.1 - l, 0.045, g).scale.y = 1.5;
    }
    add(cy(0.14, 0.11, 0.26, 20), S('', '#c1271e', 0.4), 0.95, 0.13, 0.25, g); // kaleng cat di tanah
    add(cy(0.125, 0.125, 0.02, 20), catBasah, 0.95, 0.27, 0.25, g);
    add(bx(0.05, 0.34, 0.02, 1), S('kayu', '#d8b088', 0.8), 1.12, 0.2, 0.3, g, [0, 0, -0.5]); // kuas
    gab(g); }
  // judul part + label fiksi (hanya shot pembuka, papan teks bersih)
  { const g = pr('judulPart');
    add(pl(2.2, 0.82), papan('RUMAH TERAKHIR IBU\nPART 1', 1200, 440, '#241a2e', '#ffffff', 92, { tepi: '#ffd92e' }), 0, 0, 0, g);
    gab(g); }
  { const g = pr('labelFiksi');
    add(pl(0.92, 0.3), papan('Cerita fiksi', 640, 210, '#ffffff', '#241a2e', 104, { tepi: '#241a2e' }), 0, 0, 0, g);
    gab(g); }
  { const g = pr('endCard');
    add(pl(1.95, 0.72), papan('SIAPA ORANG KEENAMNYA?\nPART 2 BESOK 16.00 WIB', 1200, 440, '#241a2e', '#ffd92e', 88, { tepi: '#ffffff' }), 0, 0, 0, g);
    gab(g); }
  // pot + tanaman teras, sandal di depan pintu
  { const g = pr('terasIbu');
    for (const [x, z, c] of [[0, 0, '#c96a44'], [0.55, 0.2, '#3f7fcf'], [1.05, -0.1, '#e8e2d6']]) {
      add(cy(0.19, 0.14, 0.34, 18), S('plester', c, 0.8), x, 0.17, z, g);
      add(sp(0.26, 14), S('rumput', '#7fae5a', 1), x, 0.52, z, g).scale.y = 0.8;
    }
    for (const s of [-1, 1]) add(bx(0.11, 0.035, 0.3, 1, 0.015), S('', '#315f9f', 0.7), -0.5 + s * 0.14, 0.02, 0.5, g, [0, s * 0.25, 0]);
    gab(g); }
}

// ---------- dalam (x=60): meja makan enam piring, dapur, kendi ----------
function piring(A, g, x, y, z, c = '#fff6e6') {
  const { S, add, cy } = A;
  add(cy(0.145, 0.09, 0.028, 28), S('', c, 0.35, { env: 0.9 }), x, y, z, g);
  add(cy(0.1, 0.1, 0.012, 28), S('', '#f2e2c2', 0.4), x, y + 0.016, z, g);
}
function dalam(A) {
  const { S, add, bx, cy, sp, tor, pr, gab, papan, pl, hitam, krom } = A;
  // meja makan panjang + taplak + enam piring (piring6 terpisah untuk shot menaruh)
  const meja = (nama, jumlah, isi=true) => { const g = pr(nama), kayu = S('kayu', '#c98f5f', 0.65);
    add(bx(2.3, 0.06, 0.95, 1.4, 0.016), kayu, 0, 0.73, 0, g);
    add(bx(2.14, 0.025, 0.82, 1.2), S('plester', '#f7ead2', 0.95), 0, 0.772, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.08, 0.72, 0.08, 1, 0.015), kayu, a * 1.04, 0.36, b * 0.38, g);
    const pos = [[-0.85, -0.24], [-0.3, -0.26], [0.3, -0.26], [0.88, -0.24], [-0.55, 0.26], [0.55, 0.26]];
    pos.slice(0, jumlah).forEach(([x, z], i) => piring(A, g, x, 0.8, z, i === 5 ? '#f2c14e' : '#7fb4d8'));
    if (!isi) { gab(g); return; }
    // bakul nasi tengah + lauk + gelas
    add(cy(0.17, 0.13, 0.13, 24), S('kayu', '#d8a860', 0.8), 0, 0.85, 0.02, g);
    add(sp(0.14, 20), S('', '#ffffff', 0.9), 0, 0.93, 0.02, g).scale.y = 0.55;
    add(cy(0.15, 0.1, 0.07, 24), S('', '#b8452e', 0.5), -0.62, 0.82, 0.05, g);
    add(cy(0.13, 0.09, 0.06, 24), S('', '#4f8f5a', 0.5), 0.66, 0.82, 0.08, g);
    for (const x of [-1.0, -0.05, 0.95]) add(cy(0.045, 0.038, 0.11, 18), S('', '#dff4fa', 0.15, { tr: 0.45, env: 1.1 }), x, 0.845, 0.34, g).userData.ndSkip = true;
    gab(g); };
  meja('mejaEnam', 6); meja('mejaLima', 5); meja('mejaKosong', 0, false);
  { const g = pr('piringKeenam'); piring(A, g, 0, 0, 0, '#f2c14e'); gab(g); }
  // tiga amplop DP di meja ruang tamu
  const amplop = (nama, teks) => { const g = pr(nama);
    add(bx(0.52, 0.02, 0.34, 1, 0.008), S('', '#e8c98a', 0.75), 0, 0.01, 0, g);
    add(bx(0.44, 0.012, 0.2, 1), S('', '#bfe3c8', 0.7), 0, 0.026, -0.05, g);
    add(pl(0.46, 0.16), papan(teks, 640, 220, '#f4e6c8', '#7a4f26', 110), 0, 0.032, 0.07, g, [-Math.PI / 2, 0, 0]);
    gab(g); };
  amplop('amplop50', 'DP 50 JUTA'); amplop('amplop25', 'DP 25 JUTA'); amplop('amplop10', 'DP 10 JUTA');
  // sertifikat di meja
  { const g = pr('sertifikatMeja');
    add(bx(0.56, 0.015, 0.76, 1, 0.006), S('', '#fff8e2', 0.6), 0, 0.008, 0, g);
    add(pl(0.5, 0.68), papan('SERTIFIKAT\nTANAH', 560, 760, '#fff8e2', '#315f9f', 92), 0, 0.02, 0, g, [-Math.PI / 2, 0, 0]);
    add(cy(0.09, 0.09, 0.012, 24), S('', '#315f9f', 0.5), 0.15, 0.024, 0.2, g);
    gab(g); }
  // dapur: counter, kompor panci mengepul, rak piring, kalender, kendi tua di meja kecil
  { const g = pr('dapurIbu'), kayu = S('kayu', '#c98f5f', 0.65);
    add(bx(2.6, 0.86, 0.6, 1.3, 0.02), S('plester', '#7fa89a', 0.75), 0, 0.43, 0, g);
    add(bx(2.7, 0.06, 0.7, 1.2, 0.015), S('beton', '#f0e2c8', 0.45), 0, 0.89, 0, g);
    add(bx(0.66, 0.04, 0.52, 1), hitam, 0.75, 0.94, 0, g);
    for (const [x, z] of [[0.58, -0.13], [0.92, -0.13], [0.58, 0.14], [0.92, 0.14]]) add(cy(0.09, 0.09, 0.018, 24), S('', '#3a3f4a', 0.5), x, 0.97, z, g);
    add(cy(0.2, 0.17, 0.2, 28), krom, 0.75, 1.08, 0.02, g);
    add(cy(0.185, 0.185, 0.02, 28), S('', '#c97a3c', 0.35), 0.75, 1.185, 0.02, g);
    for (const y of [1.62, 2.0]) add(bx(2.0, 0.045, 0.32, 1), kayu, -0.25, y, -0.14, g);
    ['#fff6e6', '#f2c14e', '#7fb4d8', '#e88a6a', '#fff6e6', '#9fc4b8', '#fff6e6'].forEach((c, i) =>
      add(cy(0.11, 0.075, 0.028, 24), S('', c, 0.4), -1.1 + i * 0.28, 1.73, -0.14, g, [Math.PI / 2.3, 0, 0]));
    for (let i = 0; i < 5; i++) add(cy(0.07, 0.055, 0.16, 18), S('plester', ['#c96a44', '#e8b13c', '#4f8f5a', '#315f9f', '#e8e2d6'][i], 0.6), -1.05 + i * 0.3, 2.11, -0.14, g);
    add(cy(0.14, 0.12, 0.24, 20), S('', '#b8452e', 0.5), -0.95, 1.04, 0.08, g);
    add(sp(0.1, 16), S('', '#8e3320', 0.5), -0.95, 1.18, 0.08, g).scale.y = 0.5;
    gab(g); }
  { const g = pr('kendiIbu');
    add(bx(0.72, 0.05, 0.55, 1.2, 0.012), S('kayu', '#a87c4e', 0.75), 0, 0.62, 0, g); // meja kecil
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.06, 0.62, 0.06, 1), S('kayu', '#8a6238', 0.8), a * 0.3, 0.31, b * 0.21, g);
    const tanah = S('', '#b57e54', 0.68);
    add(sp(0.27, 28), tanah, 0, 0.92, 0, g).scale.y = 1.08;              // badan kendi
    add(cy(0.13, 0.19, 0.22, 24), tanah, 0, 1.22, 0, g);                  // leher
    add(tor(0.135, 0.028, Math.PI * 2, 28), S('', '#8a5a3c', 0.7), 0, 1.34, 0, g, [Math.PI / 2, 0, 0]); // bibir
    add(cy(0.115, 0.115, 0.015, 24), S('', '#2e4a5a', 0.15, { env: 1.3 }), 0, 1.33, 0, g); // air mengilap
    add(cy(0.16, 0.13, 0.05, 24), S('', '#8a5a3c', 0.8), 0, 0.67, 0, g); // alas
    add(cy(0.07, 0.055, 0.09, 18), S('', '#315f9f', 0.45), 0.42, 0.69, 0.12, g); // gayung/gelas enamel
    gab(g); }
  // foto keluarga + kalender dapur di dinding belakang (x=60 shell, z=-2.49)
  { const g = pr('fotoKeluarga');
    add(bx(1.15, 0.82, 0.04, 1, 0.01), S('kayu', '#8a5f3c', 0.75), 0, 0, 0, g);
    add(pl(1.02, 0.7), papan('KELUARGA', 760, 520, '#f7ead2', '#8a5a3c', 92, { tepi: '#c9a878' }), 0, 0, 0.026, g);
    gab(g); }
  { const g = pr('kalenderDapur');
    add(pl(0.46, 0.62), papan('BULAN INI', 460, 620, '#fffaf0', '#c9342c', 84, { tepi: '#c9342c' }), 0, 0, 0, g);
    gab(g); }
}
