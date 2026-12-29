# Benchmark render “Kendi Ibu” di GitHub Actions

Paket ini mengukur kecepatan render visual “Kendi Ibu” (2.003 frame,
1080×1920, 30 fps) di runner GitHub Actions yang CPU saja, sebelum
memutuskan render penuh dipecah jadi berapa shard.

Benchmark hanya visual. Audio/voice terkunci **tidak** ikut di paket ini
dan tidak diubah.

## Isi paket

- `.github/workflows/benchmark.yml` — workflow manual
  (`workflow_dispatch`), tidak jalan sendiri saat push.
- `scripts/benchmark.sh` — skrip yang dijalankan workflow: warmup,
  render 20 frame penuh, ukur waktu, tulis laporan.
- `project/` — scene asli “Kendi Ibu” (`web/`, `film.json`, `render.mjs`)
  dari paket Kaggle varian dunia 3D asli, tanpa berkas audio.

## Cara menjalankan

1. Buat repo **private** baru di GitHub, lalu unggah isi folder ini
   sebagai isi repo (folder `.github`, `scripts`, `project`, dan
   `README.md` ini di akar repo).
2. Buka tab **Actions** di repo, pilih workflow
   **“Benchmark render Kendi Ibu”**, klik **Run workflow**.
   Jumlah Chrome bersamaan bawaan 3, sama dengan render shard.
3. Tunggu job selesai. Hasilnya ada di dua tempat:
   - ringkasan job (Summary): waktu setup terpisah dari waktu render;
   - artifact **kendi-ibu-benchmark**: 20 frame JPG hasil render,
     `report.json`, `report.md`, dan log render.

## Cara membaca hasil

- **Waktu setup/install** dihitung sendiri (checkout, Node, cek
  Chrome/ffmpeg) dan tidak dicampur ke waktu render.
- **Warmup** (2 frame) memuat tekstur/shader sekali dan tidak dihitung.
- **Render murni** adalah waktu 20 frame benchmark; laporan memberi
  rata-rata detik/frame (waktu dinding dengan 3 jendela Chrome) dan
  perkiraan kasar 2.003 frame di satu runner.
- Renderer WebGL di GitHub Actions hampir pasti **SwiftShader**
  (CPU), karena runner standar tidak punya GPU. Itu memang yang diukur:
  kecepatan jalur CPU ini.

## Dari benchmark ke render penuh

Render penuh dipecah per rentang frame, misalnya
`node render.mjs --rentang 0-199 --jendela 3` per job shard, lalu
frame dari semua shard digabung dan disusun jadi MP4 di luar GitHub.

Catatan batas dan biaya:

- Satu job GitHub Actions maksimal **6 jam**. Shard harus selesai
  di bawah itu; dari angka benchmark bisa dihitung ukuran shard aman.
- Repo **private**: menit Actions terbatas kuota bulanan akun
  (paket gratis 2.000 menit/bulan untuk runner Linux; menit yang
  terpakai adalah jumlah semua job shard, bukan waktu dinding).
  Render 2.003 frame CPU bisa memakan ribuan menit job, jadi hitung
  dulu dari hasil benchmark sebelum gas penuh.
- Repo **public**: menit Actions runner standar tidak dibatasi kuota
  yang sama, **tetapi seluruh berkas proyek ikut terbuka untuk siapa
  pun** — scene, naskah visual, dan aset film yang belum rilis.
  Karena itu repo **private direkomendasikan**, dan bila kuota menit
  tidak cukup, jalur Kaggle GPU atau render lokal lebih masuk akal
  daripada membuka proyeknya.

## Uji lokal

```bash
bash scripts/benchmark.sh                      # 20 frame penuh
BENCH_FRAMES=30 SKIP_WARMUP=1 bash scripts/benchmark.sh   # uji 1 frame
```

Butuh Node 18+, Chrome/Chromium, dan ffmpeg/ffprobe untuk verifikasi
dimensi frame. Hasil masuk ke `benchmark-out/`.
