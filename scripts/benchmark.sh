#!/usr/bin/env bash
# Benchmark render visual "Kendi Ibu" di GitHub Actions (CPU/SwiftShader).
# Merender 20 frame penuh 1080x1920 yang tersebar di beberapa shot,
# memisahkan waktu warmup dari waktu render murni, lalu menulis laporan.
#
# Variabel lingkungan opsional:
#   BENCH_FRAMES   daftar frame dipisah koma (bawaan: 20 frame tersebar)
#   BENCH_WINDOWS  jumlah Chrome bersamaan (bawaan: 3, sama dengan render shard)
#   BENCH_OUT      folder keluaran (bawaan: benchmark-out)
#   SKIP_WARMUP=1  lewati warmup (untuk uji lokal cepat)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT="$ROOT/project"
OUT="${BENCH_OUT:-$ROOT/benchmark-out}"
WINDOWS="${BENCH_WINDOWS:-3}"
# 20 frame tersebar melintasi shot awal/tengah/akhir supaya mewakili beban
# scene yang berbeda-beda, bukan satu shot ringan saja. Total film 2.003 frame.
FRAMES="${BENCH_FRAMES:-0,60,144,282,444,507,639,747,819,885,999,1047,1098,1164,1239,1317,1410,1611,1791,2002}"
WARMUP_FRAMES="30,140"

mkdir -p "$OUT/frames" "$OUT/warmup"

# Aset biner (tekstur/font) disimpan sebagai .b64 di repo; pulihkan dulu.
while IFS= read -r -d '' b64; do
  target="${b64%.b64}"
  if [ ! -f "$target" ]; then
    base64 -d "$b64" > "$target"
  fi
done < <(find "$PROJECT" -name '*.b64' -print0)

now_ms() { date +%s%3N; }

echo "== Lingkungan =="
echo "OS      : $(uname -srm)"
echo "CPU     : $(nproc) core"
echo "Node    : $(node --version)"
CHROME_BIN="$(node "$PROJECT/render.mjs" --chrome)"
echo "Chrome  : $CHROME_BIN"
"$CHROME_BIN" --version || true
echo "Frame   : $FRAMES"
echo "Jendela : $WINDOWS Chrome bersamaan"
echo

# --- Warmup: muat tekstur/shader sekali, tidak dihitung ke render murni ---
WARMUP_MS=0
if [ "${SKIP_WARMUP:-0}" != "1" ]; then
  echo "== Warmup ($WARMUP_FRAMES) =="
  T0=$(now_ms)
  (cd "$PROJECT" && KISALORA_GPU_MODE=swiftshader node render.mjs --cek "$WARMUP_FRAMES" \
      --ukuran penuh --jendela "$WINDOWS" --ke "$OUT/warmup") 2>&1 | tee "$OUT/warmup.log"
  WARMUP_MS=$(( $(now_ms) - T0 ))
  echo "Warmup selesai: ${WARMUP_MS} ms"
  echo
fi

# --- Render murni 20 frame ---
echo "== Render benchmark =="
T0=$(now_ms)
set +e
(cd "$PROJECT" && KISALORA_GPU_MODE=swiftshader node render.mjs --cek "$FRAMES" \
    --ukuran penuh --jendela "$WINDOWS" --ke "$OUT/frames") 2>&1 | tee "$OUT/render.log"
RENDER_RC=${PIPESTATUS[0]}
set -e
RENDER_MS=$(( $(now_ms) - T0 ))

FRAME_COUNT=$(find "$OUT/frames" -maxdepth 1 -name '*.jpg' | wc -l)
EXPECTED=$(echo "$FRAMES" | awk -F, '{print NF}')
RENDERER=$(grep -E '^GPU[[:space:]]*:' "$OUT/render.log" | head -1 | sed 's/^GPU[[:space:]]*:[[:space:]]*//' || true)

# Verifikasi dimensi frame pertama dengan ffprobe bila tersedia.
DIMS="tidak dicek (ffprobe tidak ada)"
FIRST_FRAME=$(find "$OUT/frames" -maxdepth 1 -name '*.jpg' | sort | head -1 || true)
if [ -n "$FIRST_FRAME" ] && command -v ffprobe >/dev/null 2>&1; then
  DIMS=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height \
           -of csv=p=0 "$FIRST_FRAME" || echo "ffprobe gagal")
fi

python3 - "$OUT/report.json" "$OUT/report.md" <<PYEOF
import json, sys
render_ms = $RENDER_MS
warmup_ms = $WARMUP_MS
frames = $FRAME_COUNT
expected = $EXPECTED
report = {
    "film": "Kendi Ibu",
    "total_frames_film": 2003,
    "benchmark_frames": "$FRAMES".split(","),
    "frames_rendered": frames,
    "frames_expected": expected,
    "chrome_windows": $WINDOWS,
    "renderer": "$RENDERER",
    "frame_dimensions": "$DIMS",
    "warmup_ms": warmup_ms,
    "render_ms": render_ms,
    "seconds_per_frame_wall": round(render_ms / 1000 / frames, 2) if frames else None,
    "estimated_full_render_wall_hours_single_runner": round(render_ms / 1000 / frames * 2003 / 3600, 2) if frames else None,
    "render_exit_code": $RENDER_RC,
}
with open(sys.argv[1], "w") as f:
    json.dump(report, f, indent=2)
lines = [
    "# Laporan benchmark render Kendi Ibu (GitHub Actions)",
    "",
    f"- Frame benchmark: {frames}/{expected} frame penuh, dimensi {report['frame_dimensions']}",
    f"- Renderer WebGL: {report['renderer'] or 'tidak terbaca'}",
    f"- Chrome bersamaan: {report['chrome_windows']}",
    f"- Warmup: {warmup_ms/1000:.1f} detik (tidak dihitung ke render murni)",
    f"- Render murni: {render_ms/1000:.1f} detik",
]
if frames:
    lines += [
        f"- Rata-rata: {report['seconds_per_frame_wall']} detik/frame (waktu dinding, {report['chrome_windows']} jendela)",
        f"- Perkiraan 2.003 frame di satu runner: {report['estimated_full_render_wall_hours_single_runner']} jam",
        "",
        "Perkiraan shard: bagi 2.003 frame ke N job paralel; waktu dinding kira-kira",
        "perkiraan satu runner dibagi N, ditambah waktu setup tiap job. Menit Actions",
        "yang terpakai adalah jumlah menit semua job, bukan waktu dinding.",
    ]
with open(sys.argv[2], "w") as f:
    f.write("\n".join(lines) + "\n")
print(json.dumps(report, indent=2))
PYEOF

if [ "$RENDER_RC" -ne 0 ]; then
  echo "Render gagal dengan kode $RENDER_RC" >&2
  exit "$RENDER_RC"
fi
if [ "$FRAME_COUNT" -ne "$EXPECTED" ]; then
  echo "Frame tidak lengkap: $FRAME_COUNT dari $EXPECTED" >&2
  exit 1
fi
echo "Benchmark selesai: $FRAME_COUNT frame dalam ${RENDER_MS} ms"
