# Render "Telepon Jam Sebelas Malam" — GitHub Actions 25 shard

1.304 frame 1080x1920 30 fps dibagi 25 shard paralel (4 shard 53 frame,
21 shard 52 frame, cakupan 0-1303 tanpa celah), 3 Chrome per shard,
setelan benchmark Kendi Ibu (7,5 detik/frame). Perkiraan kasar waktu
dinding: 53 frame x 7,5 detik = sekitar 7 menit render per shard,
ditambah setup tiap job dan job rakit. Bukan janji.

Voice/audio final tidak ikut repo publik ini. Artifact
`telepon-jam-sebelas-render` berisi MP4 bisu + contact sheet + qc.txt;
mux audio lokal, QC MP4 penuh, persetujuan Tuan sebelum upload.
