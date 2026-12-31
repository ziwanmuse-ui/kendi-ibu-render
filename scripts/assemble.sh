#!/usr/bin/env bash
# Rakit frame hasil shard jadi MP4 bisu + contact sheet buat QC.
# Audio terkunci TIDAK ikut ke repo publik; mux audio dilakukan lokal
# sesudah artifact diunduh, lalu QC penuh sebelum upload.
#
# Variabel lingkungan:
#   FRAME_DIR  folder frame %04d.jpg (bawaan: project/frame)
#   OUT_DIR    folder keluaran     (bawaan: render-out)
#   EXPECTED   jumlah frame wajib  (bawaan: 1304)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FRAME_DIR="${FRAME_DIR:-$ROOT/project/frame}"
OUT_DIR="${OUT_DIR:-$ROOT/render-out}"
EXPECTED="${EXPECTED:-3298}"
mkdir -p "$OUT_DIR"

python3 - "$FRAME_DIR" "$EXPECTED" <<'PYEOF'
import os, sys
frame_dir, expected = sys.argv[1], int(sys.argv[2])
missing = [f for f in range(expected)
           if not os.path.isfile(os.path.join(frame_dir, f"{f:04d}.jpg"))]
extra = sorted(n for n in os.listdir(frame_dir)
               if n.endswith(".jpg") and n[:-4].isdigit()
               and int(n[:-4]) >= expected)
if missing:
    print(f"Frame hilang {len(missing)}: {missing[:20]}", file=sys.stderr)
    sys.exit(1)
if extra:
    print(f"Frame di luar rentang: {extra[:20]}", file=sys.stderr)
    sys.exit(1)
print(f"Frame lengkap: {expected}/{expected}")
PYEOF

ffmpeg -y -v error -framerate 30 -i "$FRAME_DIR/%04d.jpg" \
  -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 18 \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -movflags +faststart "$OUT_DIR/rumah-terakhir-ibu-ep1-bisu.mp4"

# Contact sheet: satu frame tiap 90 frame (3 detik), tile 6x4.
ffmpeg -y -v error -framerate 30 -i "$FRAME_DIR/%04d.jpg" \
  -vf "select='eq(mod(n\,90)\,0)',scale=270:480,tile=6x7" \
  -frames:v 1 "$OUT_DIR/contact-sheet.jpg"

ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,avg_frame_rate,nb_frames \
  -show_entries format=duration,size \
  -of default=nw=1 "$OUT_DIR/rumah-terakhir-ibu-ep1-bisu.mp4" | tee "$OUT_DIR/qc.txt"
cp "$OUT_DIR/rumah-terakhir-ibu-ep1-bisu.mp4" "$OUT_DIR/telepon-jam-sebelas-bisu.mp4"
ls -lh "$OUT_DIR"
