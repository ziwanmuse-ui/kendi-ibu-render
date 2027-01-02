// story.js: Episode 1 bangun bangunan — tanah 6x12, tiga kamar, mobil masuk, muat kolam?
// Pola Kamu yang bikin. Voice 51,29 dtk mulai detik 0, gambar mengikuti timing kata.
// Tahap bangun jatuh seperti tes 5 detik yang lolos, direntangkan mengikuti kalimat.
import { cam, film, K, kick, M, clamp, ramp, lerp } from './director.js';
import { SIANG } from './lighting.js';

export const TOTAL = 1539; // ceil(51,294 x 30)
const ST = [
  ['1A', 0], ['1B', 123], ['2A', 228], ['2B', 339], ['3A', 404], ['4A', 520],
  ['5A', 637], ['6A', 743], ['6B', 812], ['7A', 928], ['7B', 1004],
  ['8A', 1106], ['8B', 1177], ['9A', 1281], ['9B', 1344], ['10A', 1414],
];
const TR = {};
const CAHAYA = { ...SIANG, az: 126, el: 52, hemi: 1.45, ex: 0.84, sat: 1.08, fogD: 0.0045, bay: 17 };
const REDUP = { ...CAHAYA, hemi: 1.05, ex: 0.72, sat: 0.92 };
const HERO_CAM = cam([7.0, 16.8, 21.8], [0, 1.0, 0.35], 40, 0);
const MOBIL_AKHIR = { p: [-1.55, 0.22, 4.32], r: [0, 0, 0], s: 0.82 };
const SEMUA = ['tahapLantai', 'tahapDindingDasar', 'tahapRuangDasar', 'tahapLantaiAtas',
  'tahapTangga', 'tahapDindingAtas', 'tahapKamar', 'tahapVoid', 'tahapKolam', 'tahapCarport'];
const DASAR = ['tahapLantai', 'tahapDindingDasar', 'tahapRuangDasar', 'tahapCarport'];
const TANPA_KOLAM = SEMUA.filter((n) => n !== 'tahapKolam');
const TANPA_VOID_KOLAM = TANPA_KOLAM.filter((n) => n !== 'tahapVoid');

const jatuhY = (s, t0, dur = 0.55, h = 1.1) => {
  if (s < t0) return null;
  const u = clamp((s - t0) / dur);
  return u < 0.72 ? h * (1 - (u / 0.72) ** 2)
                  : -0.055 * Math.sin((u - 0.72) / 0.28 * Math.PI);
};
const keadaan = (s, berdiri, jatuh = []) => {
  const p = {};
  for (const n of berdiri) p[n] = { p: [0, 0, 0] };
  for (const [n, t0, h] of jatuh) {
    const y = jatuhY(s, t0, 0.55, h);
    if (y !== null) p[n] = { p: [0, y, 0] };
  }
  return p;
};
const mobilMasuk = (s, t0, t1) => {
  if (s < t0) return {};
  const u = M.easeOut(ramp(s, t0, t1));
  const goyang = s > t1 ? 0.02 * Math.exp(-(s - t1) * 8) * Math.sin((s - t1) * 30) : 0;
  return { mobilC: { p: [-1.55, 0.22 + goyang, lerp(9.8, 4.32, u)], r: [0, 0, 0], s: 0.82 } };
};
const atapTutupBuka = (s, tTurun, tAngkat) => {
  if (s < tTurun || s >= tAngkat + 0.55) return {};
  let dy = 0, dz = 0, dx = 0;
  if (s < tAngkat) dy = jatuhY(s, tTurun, 0.5, 2.0) ?? 0;
  else { const v = ramp(s, tAngkat, tAngkat + 0.55); dy = 4.6 * v * v; dz = -3.0 * v * v; dx = 0.7 * v; }
  return {
    atapKiri:  { p: [-1.62 - dx, 6.95 + dy, -1.48 + dz], r: [0, 0, 0] },
    atapKanan: { p: [ 1.62 + dx, 6.95 + dy, -1.48 + dz], r: [0, 0, 0] },
  };
};
const hentak = (s, daftar) => daftar.reduce((v, t) => v + kick(s, t, 0.011, 0.22), 0);
const dasar = (camK, p, extra = {}) => ({
  cam: camK, foc: extra.foc || [0, 2.0, -0.8], ap: 0.00035, hand: 0,
  shake: extra.shake || 0, sh: [0, 0, -0.4], light: extra.light || CAHAYA,
  world: { p }, act: [],
});

const N = {
  '1A': (f, l, s) => dasar(K(s, [
    [0, cam([8.2, 18.6, 24.6], [0, 0.7, 0.5], 41, 0)],
    [4.1, HERO_CAM, 'io'],
  ]), { ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR }),
  '1B': (f, l, s) => dasar(K(s, [
    [4.1, cam([6.4, 13.5, 19.5], [-0.4, 0.4, 1.2], 42, 0)],
    [7.6, cam([5.6, 12.2, 17.8], [-0.6, 0.4, 0.8], 42, 0), 'io'],
  ]), {
    ...keadaan(s, [], [['tahapLantai', 4.35, 0.85]]),
    mobilC: { p: [-1.45, 0.22, lerp(8.6, 1.1, M.easeOut(ramp(s, 4.6, 5.6)))], r: [0, 0, 0], s: 0.82 },
  }, { shake: hentak(s, [4.75]) }),
  '2A': (f, l, s) => dasar(K(s, [
    [7.6, cam([7.6, 16.5, 23.5], [0, 0.6, 1.4], 41, 0)],
    [11.31, cam([6.2, 14.0, 20.5], [-0.5, 0.6, 2.6], 41, 0), 'io'],
  ]), {
    ...keadaan(s, ['tahapLantai'], [
      ['tahapDindingDasar', 7.95, 1.55], ['tahapRuangDasar', 8.55, 0.95], ['tahapCarport', 9.05, 1.05],
    ]),
    ...mobilMasuk(s, 9.75, 10.45),
  }, { shake: hentak(s, [8.35, 8.95, 9.45]) }),
  '2B': (f, l, s) => dasar(K(s, [
    [11.31, cam([5.4, 12.6, 18.6], [-0.4, 0.8, 1.6], 41, 0)],
    [13.48, cam([4.6, 11.8, 16.8], [-0.5, 1.0, -1.6], 41, 0), 'io'],
  ]), { ...keadaan(s, DASAR), mobilC: MOBIL_AKHIR }),
  '3A': (f, l, s) => dasar(K(s, [
    [13.48, cam([-6.8, 10.5, 17.5], [0.2, 1.2, -1.2], 42, 0)],
    [17.33, cam([-6.0, 9.6, 15.8], [0.2, 1.4, -1.8], 42, 0), 'io'],
  ]), { ...keadaan(s, DASAR), mobilC: MOBIL_AKHIR }, { light: REDUP }),
  '4A': (f, l, s) => dasar(K(s, [
    [17.33, cam([7.8, 15.5, 22.5], [0, 1.6, -1.2], 41, 0)],
    [21.22, cam([5.8, 14.8, 18.8], [-0.3, 2.8, -2.6], 40, 0), 'io'],
  ]), {
    ...keadaan(s, DASAR, [
      ['tahapLantaiAtas', 17.55, 1.35], ['tahapTangga', 17.95, 1.1],
      ['tahapDindingAtas', 18.45, 1.55], ['tahapKamar', 19.05, 0.95],
    ]),
    mobilC: MOBIL_AKHIR,
  }, { shake: hentak(s, [17.95, 18.35, 18.85, 19.45]), foc: [0, 3.2, -2.4] }),
  '5A': (f, l, s) => dasar(K(s, [
    [21.22, cam([6.8, 11.5, 18.0], [-0.8, 1.2, 0.2], 42, 0)],
    [24.78, cam([6.2, 10.8, 17.0], [-0.8, 1.1, 0.0], 42, 0), 'io'],
  ]), { ...keadaan(s, TANPA_VOID_KOLAM), mobilC: MOBIL_AKHIR },
  { light: REDUP, foc: [-1.0, 1.2, 0.6] }),
  '6A': (f, l, s) => dasar(K(s, [
    [24.78, cam([6.6, 14.5, 20.5], [0.6, 1.4, -0.4], 41, 0)],
    [27.08, cam([5.9, 13.6, 19.2], [0.9, 1.2, -0.6], 41, 0), 'io'],
  ]), {
    ...keadaan(s, TANPA_VOID_KOLAM, [['tahapVoid', 25.05, 1.05]]),
    mobilC: MOBIL_AKHIR,
  }, { shake: hentak(s, [25.45]), foc: [1.2, 1.2, -0.6] }),
  '6B': (f, l, s) => dasar(K(s, [
    [27.08, cam([5.2, 12.8, 17.6], [0.7, 1.1, -0.2], 41, 0)],
    [30.94, cam([4.7, 11.9, 16.4], [0.6, 1.0, 0.1], 41, 0), 'io'],
  ]), { ...keadaan(s, TANPA_KOLAM), mobilC: MOBIL_AKHIR }, { foc: [0.9, 1.1, -0.2] }),
  '7A': (f, l, s) => dasar(K(s, [
    [30.94, cam([4.9, 10.8, 15.8], [1.4, 0.7, 1.4], 41, 0)],
    [33.47, cam([4.5, 10.1, 14.8], [1.6, 0.6, 1.6], 41, 0), 'io'],
  ]), { ...keadaan(s, TANPA_KOLAM), mobilC: MOBIL_AKHIR }, { foc: [1.7, 0.7, 1.6] }),
  '7B': (f, l, s) => dasar(K(s, [
    [33.47, cam([5.6, 12.2, 17.8], [1.1, 0.9, 1.2], 41, 0)],
    [36.86, cam([5.1, 11.5, 16.6], [1.3, 0.8, 1.4], 41, 0), 'io'],
  ]), {
    ...keadaan(s, TANPA_KOLAM, [['tahapKolam', 33.75, 1.05]]),
    mobilC: MOBIL_AKHIR,
  }, { shake: hentak(s, [34.15]), foc: [1.6, 0.8, 1.6] }),
  '8A': (f, l, s) => dasar(K(s, [
    [36.86, cam([4.4, 9.8, 14.6], [1.7, 0.7, 1.6], 41, 0)],
    [39.23, cam([4.1, 9.3, 13.9], [1.8, 0.7, 1.6], 41, 0), 'io'],
  ]), { ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR }, { foc: [1.8, 0.8, 1.6] }),
  '8B': (f, l, s) => dasar(K(s, [
    [39.23, cam([-5.9, 12.4, 18.6], [1.0, 0.9, 0.8], 41, 0)],
    [42.69, cam([-5.4, 11.8, 17.6], [1.1, 0.9, 0.9], 41, 0), 'io'],
  ]), { ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR }, { foc: [1.4, 0.9, 1.0] }),
  '9A': (f, l, s) => dasar(K(s, [
    [42.69, cam([8.6, 19.2, 25.4], [0, 0.6, 0.6], 42, 0)],
    [44.8, cam([8.1, 18.4, 24.2], [0, 0.8, 0.5], 41, 0), 'io'],
  ]), { ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR }),
  '9B': (f, l, s) => dasar(K(s, [
    [44.8, cam([7.6, 17.4, 23.0], [0, 1.0, 0.3], 40, 0)],
    [47.13, HERO_CAM, 'io'],
  ]), { ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR }),
  '10A': (f, l, s) => dasar(K(s, [
    [47.13, HERO_CAM],
    [49.2, cam([6.8, 16.4, 21.2], [0, 1.1, 0.3], 40, 0), 'io'],
    [51.3, HERO_CAM, 'io'],
  ]), {
    ...keadaan(s, SEMUA), mobilC: MOBIL_AKHIR,
    ...atapTutupBuka(s, 48.55, 49.85),
  }, { shake: hentak(s, [48.95]) }),
};

const HERO = () => dasar(HERO_CAM, { ...keadaan(0, SEMUA), mobilC: MOBIL_AKHIR });
const LAIN = { THUMB: HERO };
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({
  TOTAL, ST, TR, N, cahaya: SIANG, lain: LAIN,
});
