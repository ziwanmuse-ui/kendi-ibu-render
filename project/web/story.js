// story.js — "Rumah Terakhir Ibu" Episode 1: Sudah Terjual (storyboard, berhenti untuk penilaian Tuan).
// Voice terkunci 109,924375 dtk = 3.298 frame @30fps, mulai detik 0, tidak diubah. 39 shot.
// Pola Fiksi twist berlapis, label "Cerita fiksi". Cast enam tokoh lolos Tuan, tidak diubah.
import { clamp, lerp, ramp, sin, abs, q, E, pop, dip, ring, cam, K, m, Bk, TX, potret, film, JL } from './director.js';
import { PAGI, SIANG, SEPI, SORE, DALAM, DALAM_KILAP, lampuMuka } from './lighting.js';

export const TOTAL = 3298;
const ST = [
  ['S01',0],['S02',78],['S03',159],['S04',261],['S05',342],['S06',462],['S07',579],['S08',636],
  ['S09',717],['S10',810],['S11',873],['S12',978],['S13',1089],['S14',1155],['S15',1278],['S16',1356],
  ['S17',1467],['S18',1605],['S19',1668],['S20',1722],['S21',1833],['S22',1881],['S23',1968],['S24',2058],
  ['S25',2142],['S26',2250],['S27',2367],['S28',2451],['S29',2520],['S30',2574],['S31',2664],['S32',2718],
  ['S33',2796],['S34',2910],['S35',2988],['S36',3051],['S37',3114],['S38',3204],['S39',3267],
];
const TR = { S02:['Z'], S04:['Z'], S07:['W',1,0], S10:['Z'], S13:['W',-1,0], S16:['W',1,0], S18:['Z'],
  S20:['W',1,0], S22:['Z'], S25:['W',-1,0], S28:['Z'], S30:['W',-1,0], S33:['Z'], S36:['W',1,0] };

// cast tetap (sama persis tahap cast lolos Tuan)
const GALIH = { cloth:'#d9a441', pant:'#3f4c63', skin:'#d99a6c', hat:'none', h1:'rambut', hb:'rambutB', rb:'A', bx:'kemejaGalih', f0:'wajahGalih', shoe:'#33302e', seed:71, expr:'galihTenang', L:'down', R:'down' };
const IBU = { cloth:'#7d3f5e', pant:'#6b4a35', skin:'#e2a878', hat:'hijab', scarf:'#b79acb', bx:'dasterIbu', mid:'jarikIbu', f0:'wajahIbu', specs:1, shoe:'#5e4632', seed:72, expr:'ibuTegas', L:'carry', R:'carry' };
const DIMAS = { cloth:'#24406e', pant:'#4a4038', skin:'#c98a5e', hat:'none', h1:'rambutDimas', hb:'rambutDimasBelakang', rb:'C', bx:'poloDimas', f0:'wajahDimas', stache:'#3d3436', belly:108, shoe:'#4a3423', seed:73, expr:'dimasDefensif', L:'dimasCross', R:'dimasCross' };
const SARI = { cloth:'#2e7d5b', pant:'#5c4a3a', skin:'#e8b488', hat:'bun', hair:'#3a2a22', bx:'blusSari', mid:'rokSari', f0:'wajahSari', shoe:'#2e2a2c', seed:74, expr:'sariTerkontrol', L:'hip', R:'down' };
const NIA = { cloth:'#efe3cc', pant:'#8a6f7d', skin:'#d8a078', hat:'none', h0:'rambutNiaBelakang', h1:'rambutNiaDepan', hb:'rambutNiaBelakang', bx:'cardiganNia', mid:'rokNia', f0:'wajahNia', shoe:'#7a5a48', seed:75, expr:'niaCemas', headTilt:3, L:'carry', R:'carry' };
const BIMO = { cloth:'#c9ced6', pant:'#343842', skin:'#d99a6c', hat:'none', h1:'rambutBimo', hb:'rambutB', rb:'B', bx:'kemejaBimo', f0:'wajahBimo', hr:'mapBimo', shoe:'#1f1d22', seed:76, expr:'bimoRamah', L:'open', R:'hold' };
const g_=(o,p)=>m({...GALIH,...o},p,1.0), i_=(o,p)=>m({...IBU,...o},p,0.94), d_=(o,p)=>m({...DIMAS,...o},p,1.03),
      s_=(o,p)=>m({...SARI,...o},p,0.97), n_=(o,p)=>m({...NIA,...o},p,0.95), b_=(o,p)=>m({...BIMO,...o},p,1.01);
const bicara=(s,a,b)=>({open:q(s>a&&s<b?0.14+0.5*abs(sin(s*11)*sin(s*4.3+1)):0,3)});

// set
const LUAR = { plangTerjual:{p:[-2.02,0,-4.4],r:[0,0.62,0]}, pagarIbu:{p:[-2.78,0,0]},
  gerbangIbu:{p:[-2.78,0,-3.95],r:[0,0.85,0]}, terasIbu:{p:[-3.2,0,-0.8]} };
const X=60;
const DALAM_SET = (meja='mejaEnam', ekstra={}) => ({ [meja]:{p:[X,0,-0.1]}, sofa:{p:[X+1.25,0,-1.85]},
  kursiK0:{p:[X-1.05,0,-0.95]}, kursiK1:{p:[X+0.95,0,-0.95]}, kursiK2:{p:[X-1.0,0,0.8]}, kursiK3:{p:[X+1.0,0,0.8]},
  fotoKeluarga:{p:[X+0.85,2.02,-2.47]}, ...ekstra });
const DAPUR_SET = { dapurIbu:{p:[X-1.15,0,-2.12]}, kendiIbu:{p:[X-0.4,0,-1.0]}, kalenderDapur:{p:[X-1.45,1.9,-2.48]} };
const AMPLOP = { amplop50:{p:[X-0.8,0.79,-0.32],r:[0,0.25,0]}, amplop25:{p:[X,0.79,-0.36],r:[0,-0.15,0]},
  amplop10:{p:[X+0.8,0.79,-0.32],r:[0,0.4,0]} };

const PAGI2 = {...PAGI, kx:0.72}, SORE2 = {...SORE, kx:1.0};
const DALAM2 = {...DALAM, titik:[lampuMuka(X,0,0,6)]};
const KILAP = {...DALAM_KILAP, titik:[lampuMuka(X,0,0,6)]};
// helper shot: kamera a->b selama t0..t1
const H=(s,t0,t1,ca,cb,act,world,light=PAGI2,foc=[0,1,-3],ap=0.0012,hand=0.7,shake=0)=>({
  cam:K(s,[[t0,ca],[t1,cb,'lin']]), foc, ap, hand, shake, light, sh:[foc[0],0,foc[2]], world:{p:world}, act });

const N = {
  // S01 hook: punggung Galih + plang terbaca + judul/label
  S01:(f,l,s)=>H(s,0,2.6,cam([1.05,1.42,2.7],[-0.95,1.32,-4.3],50,1),cam([0.9,1.38,2.15],[-1.05,1.3,-4.3],50,0),
    [m(Bk({...GALIH,...JL(s,0.85,1-E(s,1.5,2.3))}),[0.3,0,-0.55-0.8*E(s,0,2.3)],1.0)],
    {...LUAR,judulPart:{p:[-0.85,2.8,-5.2],r:[0,0.28,0]},labelFiksi:{p:[-1.62,2.3,-4.6],r:[0,0.2,0]}},
    PAGI2,[-1.4,1.4,-4.3],0.0013,0.6),
  // S02 Galih + sertifikat
  S02:(f,l,s)=>H(s,2.6,5.3,cam([0.75,1.3,0.9],[0.05,1.05,-2.3],46,-1),cam([0.55,1.26,0.35],[0.0,1.02,-2.3],46,0),
    [g_({expr:'galihCuriga',R:'hold',hr:'sertifikat',facing:q(-0.25),look:q(-0.4),nd:q(4)},[0.05,0,-2.3])],
    LUAR,PAGI2,[0.3,1.0,-2.3],0.0015),
  // S03 POV pagar/plang
  S03:(f,l,s)=>H(s,5.3,8.7,cam([0.85,1.35,0.2],[-1.9,1.3,-4.4],46,1),cam([0.35,1.32,-0.5],[-2.1,1.35,-4.4],46,0),
    [m(Bk({...GALIH}),[0.85,0,-1.15],1.0)],LUAR,PAGI2,[-2.2,1.5,-4.4],0.0012),
  // S04 crash zoom plang
  S04:(f,l,s)=>H(s,8.7,11.4,cam([0.05,1.58,-0.2],[-2.0,1.58,-4.4],48,-2),cam([-0.35,1.56,-1.0],[-2.05,1.58,-4.42],48,1),
    [],LUAR,PAGI2,[-2.3,1.6,-4.4],0.0016,0.9,q(0.012*Math.exp(-(s-8.8)*4))),
  // S05 Galih berhenti
  S05:(f,l,s)=>H(s,11.4,15.4,cam([1.15,1.15,0.6],[-0.4,0.95,-2.6],46,1),cam([1.05,0.85,0.35],[-0.35,0.7,-2.6],46,0),
    [g_({expr:'galihKaget',facing:q(-0.75),look:q(-0.95),cr:q(-7*dip(s,11.6,7)),lean:q(-2)},[-0.15,0,-2.55])],
    LUAR,PAGI2,[-0.3,1.0,-2.6],0.0013,0.45),
  // S06 cat basah dekat + jeda
  S06:(f,l,s)=>H(s,15.4,19.3,cam([0.75,1.52,0.55],[-1.55,1.32,-4.4],52,0),cam([0.5,1.47,0.05],[-1.62,1.27,-4.42],52,0),
    [g_({expr:'galihCuriga',R:'reach',facing:q(-0.8),look:q(-1),nd:q(6)},[-0.2,0,-2.85])],
    LUAR,PAGI2,[-2.3,1.25,-4.4],0.0018,0.3),
  // S07 ruang tamu lebar
  S07:(f,l,s)=>H(s,19.3,21.2,cam([X+0.5,1.5,3.9],[X,1.0,-0.8],50,0),cam([X+0.35,1.45,3.45],[X,1.0,-0.8],50,0),
    [m(Bk({...GALIH}),[X+0.45,0,1.15],1.0),
     d_({expr:'dimasDefensif'},[X-0.85,0,-1.05]),s_({},[X,0,-1.12]),n_({},[X+0.85,0,-1.05])],
    DALAM_SET('mejaKosong'),DALAM2,[X,1.0,-0.8],0.001,0.6),
  // S08 tiga saudara menunggu
  S08:(f,l,s)=>H(s,21.2,23.9,cam([X-0.3,1.5,3.3],[X-0.1,1.05,-1.05],52,1),cam([X+0.3,1.5,3.3],[X+0.1,1.05,-1.05],52,-1),
    [d_({expr:'dimasDefensif',facing:q(0.2),look:q(0.35)},[X-0.85,0,-1.05]),
     s_({expr:'sariTerkontrol',facing:q(0.15),look:q(0.3)},[X,0,-1.12]),
     n_({expr:'niaCemas',nd:q(7)},[X+0.85,0,-1.05])],
    DALAM_SET('mejaKosong'),DALAM2,[X,1.05,-1.05],0.0013),
  // S09 Dimas mengaku
  S09:(f,l,s)=>H(s,23.9,27.0,cam([X-0.35,1.4,1.55],[X-0.8,1.05,-1.05],46,1),cam([X-0.5,1.36,1.1],[X-0.82,1.03,-1.05],46,0),
    [d_({expr:'dimasDefensif',L:'hold',R:'hold',hl:'amplopDP',facing:q(0.3),look:q(0.5),sweat:1},[X-0.85,0,-1.05]),
     s_({expr:'sariMalu',nd:q(6)},[X+0.15,0,-1.2])],
    DALAM_SET('mejaKosong'),DALAM2,[X-0.85,1.05,-1.05],0.0015),
  // S10 amplop 50 dekat
  S10:(f,l,s)=>H(s,27.0,29.1,cam([X-0.35,1.7,1.25],[X-0.8,0.82,-0.4],48,0),cam([X-0.5,1.5,0.9],[X-0.8,0.8,-0.35],48,0),
    [d_({expr:'dimasDefensif',R:'push',facing:q(0.2),nd:q(9)},[X-0.85,0,-1.05])],
    DALAM_SET('mejaKosong',{amplop50:AMPLOP.amplop50}),DALAM2,[X-0.8,0.8,-0.32],0.0016,0.5),
  // S11 Sari 25
  S11:(f,l,s)=>H(s,29.1,32.6,cam([X+0.55,1.4,1.5],[X+0.05,1.05,-1.12],46,-1),cam([X+0.4,1.36,1.05],[X,1.03,-1.12],46,0),
    [s_({expr:'sariMalu',R:'hold',hr:'amplopDP',nd:q(5),facing:q(-0.3),look:q(-0.5)},[X,0,-1.12]),
     d_({expr:'dimasDefensif'},[X-0.95,0,-1.15])],
    DALAM_SET('mejaKosong',{amplop50:AMPLOP.amplop50,amplop25:AMPLOP.amplop25}),DALAM2,[X,1.05,-1.12],0.0015),
  // S12 Nia 10
  S12:(f,l,s)=>H(s,32.6,36.3,cam([X+1.25,1.5,1.45],[X+0.85,1.0,-1.05],46,1),cam([X+1.1,1.42,1.0],[X+0.85,0.98,-1.05],46,0),
    [n_({expr:'niaBersalah',L:'hold',R:'hold',hl:'amplopDP',nd:q(11),headTilt:q(5)},[X+0.85,0,-1.05]),
     s_({expr:'sariMalu',nd:q(6)},[X-0.1,0,-1.2])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X+0.85,1.0,-1.05],0.0015),
  // S13 tiga amplop
  S13:(f,l,s)=>H(s,36.3,38.5,cam([X,3.05,2.7],[X,0.75,-0.4],55,0),cam([X,2.8,2.3],[X,0.75,-0.4],55,0),
    [d_({expr:'dimasDefensif',nd:q(10)},[X-0.85,0,-1.05]),s_({expr:'sariMalu',nd:q(9)},[X,0,-1.12]),
     n_({expr:'niaBersalah',nd:q(12)},[X+0.85,0,-1.05])],
    DALAM_SET('mejaKosong',AMPLOP),KILAP,[X,0.8,-0.32],0.0014,0.5),
  // S14 Galih dialog
  S14:(f,l,s)=>H(s,38.5,42.6,cam([X+0.95,1.4,2.15],[X+0.45,1.08,0.55],46,-1),cam([X+0.8,1.36,1.8],[X+0.45,1.06,0.55],46,0),
    [g_({expr:'galihTenang',R:'point',facing:q(-0.45),look:q(-0.7),...bicara(s,38.6,42.0)},[X+0.45,0,0.55]),
     d_({expr:'dimasDefensif',nd:q(5)},[X-0.85,0,-1.15])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X+0.45,1.08,0.55],0.0016),
  // S15 diam
  S15:(f,l,s)=>H(s,42.6,45.2,cam([X,1.5,3.1],[X,1.02,-1.05],52,0),cam([X,1.5,3.0],[X,1.02,-1.05],52,0),
    [d_({expr:'dimasDefensif',facing:q(-0.8),look:q(-1),nd:q(6)},[X-0.85,0,-1.05]),
     s_({expr:'sariMalu',facing:q(0.8),look:q(1),nd:q(8)},[X,0,-1.12]),
     n_({expr:'niaBersalah',nd:q(14)},[X+0.85,0,-1.05])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X,1.05,-1.05],0.0012,0.25),
  // S16 kilas balik jarang pulang
  S16:(f,l,s)=>{const z=-6.5+1.1*(s-45.2);return H(s,45.2,48.9,cam([0.9,1.35,0.5],[0,1.0,-4.5],48,1),cam([1.0,1.5,1.6],[0,1.0,-5.5],48,0),
    [m(Bk({...GALIH,...JL(s,0.82)}),[0.1,0,z],1.0)],LUAR,{...SEPI,kx:0.8},[0,1.0,z],0.001,0.6);},
  // S17 mata saudara
  S17:(f,l,s)=>H(s,48.9,53.5,cam([X+0.25,1.5,3.0],[X-0.1,1.02,-0.95],52,1),cam([X+0.15,1.47,2.65],[X-0.1,1.02,-0.95],52,0),
    [m(Bk({...GALIH}),[X+0.72,0,0.45],1.0),
     d_({expr:'dimasDefensif',facing:q(0.35),look:q(0.55)},[X-0.85,0,-1.05]),
     s_({expr:'sariTerkontrol',facing:q(0.3),look:q(0.5)},[X,0,-1.12]),
     n_({expr:'niaCemas',facing:q(0.25),look:q(0.4)},[X+0.85,0,-1.05])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X,1.05,-1.0],0.0012),
  // S18 Ibu tatap Galih
  S18:(f,l,s)=>H(s,53.5,55.6,cam([X+0.15,1.4,1.15],[X-0.45,1.05,-1.15],46,-1),cam([X,1.37,0.85],[X-0.45,1.03,-1.15],46,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.55),look:q(0.8)},[X-0.45,0,-1.15]),
     d_({expr:'dimasDefensif',nd:q(6)},[X+0.75,0,-1.25])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X-0.45,1.05,-1.15],0.0015),
  // S19 Galih balas tatapan
  S19:(f,l,s)=>H(s,55.6,57.4,cam([X+0.95,1.38,2.0],[X+0.45,1.07,0.55],46,1),cam([X+0.82,1.35,1.7],[X+0.45,1.05,0.55],46,0),
    [g_({expr:'galihSedih',facing:q(-0.55),look:q(-0.8),lean:q(2)},[X+0.45,0,0.55])],
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X+0.45,1.07,0.55],0.0016),
  // S20 Ibu bawa nasi
  S20:(f,l,s)=>{const x=X-1.15+0.55*E(s,57.4,61.1);return H(s,57.4,61.1,cam([X+0.45,1.42,1.5],[X-0.7,1.02,-1.05],48,-1),cam([X+0.3,1.4,1.2],[X-0.55,1.02,-1.05],48,0),
    [i_({expr:'ibuTenang',L:'carry',R:'carry',hr:'bakulNasi',facing:q(0.35),look:q(0.5),...JL(s,0.72,0.55)},[x,0,-1.05]),
     g_({expr:'galihSedih',facing:q(-0.5),look:q(-0.75)},[X+0.75,0,0.45]),
] ,
    DALAM_SET('mejaKosong',AMPLOP),DALAM2,[X-0.6,1.02,-1.05],0.0013);},
  // S21 Ibu tidak menangis
  S21:(f,l,s)=>H(s,61.1,62.7,cam([X-0.05,1.38,1.15],[X-0.55,1.08,-1.05],44,0),cam([X-0.15,1.36,0.9],[X-0.55,1.07,-1.05],44,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.3),look:q(0.45),blink:s>61.9?0:undefined},[X-0.55,0,-1.05])],
    DALAM_SET('mejaLima'),DALAM2,[X-0.55,1.08,-1.05],0.0018,0.35),
  // S22 enam piring atas
  S22:(f,l,s)=>H(s,62.7,65.6,cam([X,2.68,2.35],[X,0.72,-0.25],58,0),cam([X,2.55,2.05],[X,0.72,-0.25],58,0),
    [i_({expr:'ibuTenang',R:'serve',facing:q(0.3),nd:q(10)},[X-0.75,0,-1.1]),
     g_({expr:'galihCuriga',nd:q(10)},[X+0.85,0,0.55])],
    DALAM_SET('mejaEnam'),KILAP,[X,0.8,-0.12],0.0013,0.5),
  // S23 Galih berlima
  S23:(f,l,s)=>H(s,65.6,68.6,cam([X+1.05,1.4,2.05],[X+0.55,1.05,0.5],46,-1),cam([X+0.9,1.36,1.7],[X+0.55,1.03,0.5],46,0),
    [g_({expr:'galihTenang',R:'point',L:'open',facing:q(-0.5),look:q(-0.75),...bicara(s,65.7,68.0)},[X+0.55,0,0.5]),
     i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.5),look:q(0.7)},[X-0.65,0,-1.1])],
    DALAM_SET('mejaEnam'),DALAM2,[X+0.55,1.05,0.5],0.0015),
  // S24 Ibu belum datang + kursi kosong + jeda
  S24:(f,l,s)=>H(s,68.6,71.4,cam([X-0.05,1.4,1.35],[X-0.6,1.06,-1.1],46,1),cam([X+0.25,1.36,1.55],[X-0.1,0.95,-0.6],46,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.45),look:q(0.65),...bicara(s,68.7,71.0)},[X-0.65,0,-1.1]),
     g_({expr:'galihKaget',facing:q(-0.6),look:q(-0.85)},[X+0.8,0,0.45])],
    DALAM_SET('mejaEnam'),DALAM2,[X-0.5,1.0,-0.9],0.0015,0.35),
  // S25 kendi dapur
  S25:(f,l,s)=>H(s,71.4,75.0,cam([X+0.55,1.45,1.15],[X-0.4,1.0,-1.0],46,-1),cam([X+0.3,1.35,0.75],[X-0.4,0.98,-1.0],46,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.4),look:q(0.6)},[X-1.15,0,-0.95])],
    DALAM_SET('mejaKosong',DAPUR_SET),KILAP,[X-0.4,1.0,-1.0],0.0016,0.5),
  // S26 Nia mau pindah, Ibu tahan
  S26:(f,l,s)=>H(s,75.0,78.9,cam([X+0.65,1.42,1.25],[X-0.25,1.0,-0.95],46,1),cam([X+0.45,1.38,0.95],[X-0.3,0.98,-0.95],46,0),
    [n_({expr:'niaCemas',R:'reach',L:'down',facing:q(-0.7),look:q(-0.9),nd:q(8),cr:q(-5*dip(s,77.3,8))},[X+0.3,0,-0.85]),
     i_({expr:'ibuTegas',R:'reach',L:'down',facing:q(0.65),look:q(0.85)},[X-1.05,0,-0.9])],
    DALAM_SET('mejaKosong',DAPUR_SET),DALAM2,[X-0.35,1.0,-0.95],0.0015,0.7),
  // S27 Ibu jangan dipindah
  S27:(f,l,s)=>H(s,78.9,81.7,cam([X-0.45,1.4,1.05],[X-0.95,1.07,-0.9],44,-1),cam([X-0.55,1.37,0.8],[X-0.95,1.06,-0.9],44,0),
    [i_({expr:'ibuTegas',R:'push',L:'down',facing:q(0.55),look:q(0.8),...bicara(s,79.0,81.5)},[X-1.0,0,-0.9]),
     n_({expr:'niaBersalah',nd:q(12),lean:q(-3)},[X+0.35,0,-0.85])],
    DALAM_SET('mejaKosong',DAPUR_SET),DALAM2,[X-0.95,1.07,-0.9],0.0017,0.4),
  // S28 Galih buka tas
  S28:(f,l,s)=>H(s,81.7,84.0,cam([X+1.0,1.45,2.0],[X+0.5,0.9,0.45],46,1),cam([X+0.85,1.3,1.65],[X+0.5,0.82,0.45],46,0),
    [g_({expr:'galihCuriga',R:'hold',L:'hold',nd:q(13),lean:q(5)},[X+0.5,0,0.45])],
    DALAM_SET('mejaEnam'),DALAM2,[X+0.5,0.9,0.45],0.0015),
  // S29 sertifikat terangkat
  S29:(f,l,s)=>H(s,84.0,85.8,cam([X+0.95,1.35,1.95],[X+0.45,1.05,0.4],46,-1),cam([X+0.8,1.42,1.6],[X+0.45,1.12,0.4],46,0),
    [g_({expr:'galihCuriga',R:'hold',hr:'sertifikat',facing:q(-0.4),look:q(-0.6)},[X+0.45,0,0.4]),
     d_({expr:'dimasPanik',facing:q(0.4),look:q(0.6)},[X-0.85,0,-1.1])],
    DALAM_SET('mejaEnam'),KILAP,[X+0.55,1.1,0.4],0.0016,0.6),
  // S30 kilas balik titip sertifikat
  S30:(f,l,s)=>H(s,85.8,88.8,cam([0.35,1.35,0.15],[-1.15,1.05,-2.6],46,1),cam([0.1,1.32,-0.25],[-1.25,1.03,-2.6],46,0),
    [i_({expr:'ibuTenang',R:'serve',L:'down',facing:q(0.65),look:q(0.85)},[-1.75,0,-2.6]),
     g_({expr:'galihSedih',R:'hold',hr:'sertifikat',L:'hold',facing:q(-0.65),look:q(-0.85),nd:q(7)},[-0.75,0,-2.55])],
    {pagarIbu:LUAR.pagarIbu,gerbangIbu:LUAR.gerbangIbu,terasIbu:LUAR.terasIbu},{...PAGI2,sat:0.92},[-1.25,1.05,-2.6],0.0015),
  // S31 sebelum merantau
  S31:(f,l,s)=>{const z=-2.4-1.0*(s-88.8);return H(s,88.8,90.6,cam([0.95,1.4,1.3],[-0.6,1.0,-3.6],48,-1),cam([1.05,1.55,2.0],[-0.6,1.0,-4.2],48,0),
    [m(Bk({...GALIH,...JL(s,0.78)}),[0.15,0,z],1.0),i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.5),look:q(0.7)},[-2.05,0,-3.1])],
    {pagarIbu:LUAR.pagarIbu,gerbangIbu:LUAR.gerbangIbu,terasIbu:LUAR.terasIbu},{...SEPI,kx:0.85},[-0.6,1.0,-3.6],0.001,0.6);},
  // S32 Dimas dialog plang
  S32:(f,l,s)=>H(s,90.6,93.2,cam([X-0.3,1.42,1.55],[X-0.85,1.07,-1.05],46,1),cam([X-0.45,1.38,1.2],[X-0.85,1.05,-1.05],46,0),
    [d_({expr:'dimasPanik',R:'point',L:'open',facing:q(-0.55),look:q(-0.8),sweat:1,...bicara(s,90.7,92.6)},[X-0.85,0,-1.05]),
     s_({expr:'sariMalu',facing:q(-0.5),look:q(-0.7)},[X+0.1,0,-1.15])],
    DALAM_SET('mejaEnam',{sertifikatMeja:{p:[X+0.45,0.79,0.12],r:[0,-0.3,0]}}),DALAM2,[X-0.85,1.07,-1.05],0.0016,0.8),
  // S33 piring keenam ditaruh
  S33:(f,l,s)=>{const y=1.02-0.2*E(s,93.6,95.8);return H(s,93.2,97.0,cam([X+0.85,2.0,1.25],[X+0.45,0.8,-0.15],48,0),cam([X+0.7,1.8,0.95],[X+0.5,0.79,-0.18],48,0),
    [i_({expr:'ibuTenang',R:'serve',nd:q(11),facing:q(0.4)},[X+0.05,0,-1.1])],
    DALAM_SET('mejaLima',{piringKeenam:{p:[X+0.55,y,-0.34]}}),KILAP,[X+0.5,0.82,-0.2],0.0015,0.5);},
  // S34 Ibu dialog miliknya
  S34:(f,l,s)=>H(s,97.0,99.6,cam([X+0.45,1.42,1.7],[X-0.25,1.05,-1.1],46,-1),cam([X+0.3,1.39,1.4],[X-0.3,1.04,-1.1],46,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.4),look:q(0.6),...bicara(s,97.1,101.2)},[X-0.35,0,-1.1]),
     g_({expr:'galihCuriga',facing:q(-0.5),look:q(-0.7)},[X+0.85,0,0.5])],
    DALAM_SET('mejaEnam'),DALAM2,[X-0.3,1.05,-1.0],0.0015,0.45),
  // S35 reaksi saudara
  S35:(f,l,s)=>H(s,99.6,101.7,cam([X-0.8,1.42,1.85],[X-0.5,1.05,-1.05],48,1),cam([X+0.8,1.42,1.85],[X+0.5,1.05,-1.05],48,-1),
    [d_({expr:'dimasPanik',facing:q(0.6),look:q(0.85),sweat:1},[X-0.85,0,-1.05]),
     s_({expr:'sariMalu',facing:q(-0.6),look:q(-0.85)},[X,0,-1.12]),
     n_({expr:'niaBersalah',nd:q(10)},[X+0.85,0,-1.05])],
    DALAM_SET('mejaEnam'),DALAM2,[X,1.05,-1.05],0.0013,0.7),
  // S36 motor berhenti
  S36:(f,l,s)=>{const z=-8.5+4.6*E(s,101.7,103.4);return H(s,101.7,103.8,cam([1.7,0.85,1.9],[-0.75,0.9,-4.2],52,1),cam([1.55,0.88,1.4],[-0.8,0.9,-4.2],52,0),
    [],{...LUAR,motorA:{p:[0.45,0,z],r:[0,0,0]}},SORE2,[-0.4,0.9,-4.0],0.0012,0.8);},
  // S37 seseorang turun map cokelat, wajah tidak dibuka
  S37:(f,l,s)=>H(s,103.8,106.8,cam([1.55,1.3,0.15],[0.55,1.0,-3.5],46,-1),cam([1.4,1.26,-0.35],[0.5,0.98,-3.5],46,0),
    [m(Bk({...BIMO,cr:q(-9*dip(s,104.6,8)),lean:q(3*ring(s,104.6,1.6,4))}),[0.72+0.23*E(s,103.8,105.2),0,-3.55+0.2*E(s,103.8,105.2)],1.01)],
    {...LUAR,motorA:{p:[0.3,0,-3.9],r:[0,0.25,0]}},SORE2,[0.8,1.0,-3.5],0.0014,0.6),
  // S38 Ibu Nah + jeda
  S38:(f,l,s)=>H(s,106.8,108.9,cam([X+0.25,1.4,1.45],[X-0.35,1.06,-1.1],46,0),cam([X+0.25,1.4,1.4],[X-0.35,1.06,-1.1],46,0),
    [i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.75),look:q(0.95),...bicara(s,106.9,107.3)},[X-0.35,0,-1.1]),
     g_({expr:'galihKaget',facing:q(0.7),look:q(0.9)},[X+0.8,0,0.45]),
     d_({expr:'dimasPanik',facing:q(0.7),look:q(0.9)},[X-1.0,0,-1.1])],
    DALAM_SET('mejaEnam'),DALAM2,[X-0.2,1.05,-0.9],0.0014,0.3),
  // S39 Dia datang: siluet bermap + end card
  S39:(f,l,s)=>H(s,108.9,109.92,cam([X-0.35,1.5,4.15],[X+0.25,1.02,-0.5],52,0),cam([X-0.45,1.54,4.4],[X+0.25,1.02,-0.5],52,0),
    [m(Bk({...BIMO}),[X+1.0,0,0.8],1.01),
     i_({expr:'ibuTenang',L:'down',R:'down',facing:q(0.7),look:q(0.9)},[X-0.35,0,-1.1]),
     g_({expr:'galihKaget',facing:q(0.65),look:q(0.85)},[X+0.3,0,0.1]),
] ,
    DALAM_SET('mejaEnam',{endCard:{p:[X-0.3,2.12,-1.85]}}),{...DALAM2,ex:0.6},[X+0.3,1.02,-0.5],0.0011,0.35),
};

const potretSkala=(o,skala)=>potret(null,[0,0,-6],{act:[m({...o,na:1,blink:0},[0,0,-6],skala)]});
const LAIN = {
  GALIH:potretSkala(GALIH,1.0), IBU:potretSkala(IBU,0.94), DIMAS:potretSkala(DIMAS,1.03),
  SARI:potretSkala(SARI,0.97), NIA:potretSkala(NIA,0.95), BIMO:potretSkala(BIMO,1.01),
  GALIH_BLK:potretSkala(Bk({...GALIH}),1.0), IBU_BLK:potretSkala(Bk({...IBU}),0.94), NIA_BLK:potretSkala(Bk({...NIA}),0.95),
  THUMB:()=>({cam:cam([0.62,1.3,1.7],[-0.75,1.2,-4.2],46,1),foc:[-1.6,1.4,-4.3],ap:0.0013,hand:0,
    sh:[-1.6,0,-4.3],light:PAGI2,world:{p:LUAR},act:[m(Bk({...GALIH,na:1,blink:0}),[0.42,0,-1.55],1.0)]}),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR, N, cahaya:PAGI2, lain:LAIN });
