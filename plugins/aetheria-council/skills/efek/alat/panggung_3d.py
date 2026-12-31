#!/usr/bin/env python3
"""Panggung 3D untuk menyusun jurus: badan, kain, kamera, cahaya, dan efek dalam satu adegan.

Pemakaian:
    python panggung_3d.py siapkan <folder> [--tanpa-model]
    python panggung_3d.py buka <folder> [--adegan ultimate]
    python panggung_3d.py lembar <folder> --adegan ultimate --waktu "0.4,1.7,5.2" --out lembar.jpg
        [--acuan klip.mp4 --waktu-acuan "10.2,11.0,14.4"]
    python panggung_3d.py rekam <folder> --adegan ultimate --out jurus.mp4 [--suara campur.wav]

`siapkan` menyalin panggungnya ke folder kerja dan mengunduh dua tokoh VRoid (CC0, sekitar
36 MB) dari GitHub, lalu mencocokkan sidik jarinya. `buka` menjalankannya di peramban.
`lembar` menggambar detik yang disebut, dan dengan `--acuan` menyandingkannya dengan klipmu.
`rekam` membuat videonya gambar demi gambar, jadi hasilnya sama di laptop pelan maupun cepat.

Pustaka three.js dan three-vrm diambil peramban dari jsDelivr. Tanpa internet, taruh keduanya
di folder node_modules dan sebut dengan `--pustaka <folder node_modules>`.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SUMBER = Path(__file__).resolve().parent.parent / "panggung"
MODEL = {  # contoh VRoid Studio, CC0
    "Sakurada_Fumiriya.vrm": "d8fb05f33e377df028cb6b9d58c441ce68326c41fa23f6c735d40c65ae3dc710",
    "HairSample_Male.vrm": "7aeca142dabbc26ba0f5b9c998c8f3cb6df341287d67788427ac837223785a3f",
}
ASAL_MODEL = "https://raw.githubusercontent.com/madjin/vrm-samples/e16eb187100149a315ad92c3c9968f1d5baa6c7d/vroid/beta/"
JENIS = {".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json",
         ".vrm": "model/gltf-binary", ".glb": "model/gltf-binary", ".jpg": "image/jpeg", ".png": "image/png"}
BATAS_GAMBAR = 40 * 1024 * 1024
CDN = {"three": "https://cdn.jsdelivr.net/npm/three@0.188.0/",
       "@pixiv/three-vrm": "https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@3.7.0/"}


def sidik(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def siapkan(folder: Path, tanpa_model: bool) -> list[str]:
    """Salin panggung. Berkas yang sudah ada di folder kerja tidak ditimpa."""
    catatan = []
    for p in sorted(SUMBER.rglob("*")):
        if not p.is_file():
            continue
        ke = folder / p.relative_to(SUMBER)
        if ke.exists():
            if ke.read_bytes() != p.read_bytes():
                catatan.append(f"dibiarkan, isinya sudah kamu ubah: {ke.relative_to(folder)}")
            continue
        ke.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, ke)
    if tanpa_model:
        return catatan
    (folder / "model").mkdir(exist_ok=True)
    for nama, cap in MODEL.items():
        ke = folder / "model" / nama
        if ke.exists() and sidik(ke) == cap:
            continue
        sementara = ke.with_suffix(".unduh")
        with urllib.request.urlopen(ASAL_MODEL + nama, timeout=120) as r, sementara.open("wb") as f:
            shutil.copyfileobj(r, f)
        if sidik(sementara) != cap:
            sementara.unlink()
            raise SystemExit(f"{nama}: sidik jarinya tidak cocok, berkasnya dibuang")
        sementara.replace(ke)
        catatan.append(f"terunduh: model/{nama}")
    return catatan


def jalur_aman(akar: Path, minta: str) -> Path | None:
    """Letak berkas di dalam akar, atau None kalau keluar dari folder itu."""
    p = (akar / minta.lstrip("/")).resolve()
    return p if p.is_file() and p.is_relative_to(akar.resolve()) else None


class Pelayan(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, folder: Path, pustaka: Path | None = None, waktu=(), simpan: Path | None = None):
        super().__init__(("127.0.0.1", 0), Penjawab)
        self.folder, self.pustaka, self.waktu, self.simpan = folder, pustaka, list(waktu), simpan
        self.usai, self.galat, self.masuk = threading.Event(), "", set()


class Penjawab(BaseHTTPRequestHandler):
    server: Pelayan

    def log_message(self, *a):
        pass

    def balas(self, kode, isi=b"", jenis="text/plain"):
        self.send_response(kode)
        self.send_header("Content-Type", jenis)
        self.send_header("Content-Length", str(len(isi)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(isi)

    def do_GET(self):
        s = self.server
        minta = urllib.request.unquote(self.path.split("?")[0]) or "/"
        minta = "/index.html" if minta == "/" else minta
        if minta == "/kerja.json":
            return self.balas(200, json.dumps({"waktu": s.waktu}).encode(), JENIS[".json"])
        akar = s.folder
        if s.pustaka and minta.startswith("/pustaka/"):
            akar, minta = s.pustaka, minta[len("/pustaka/"):]
        p = jalur_aman(akar, minta)
        if not p:
            return self.balas(404)
        isi = p.read_bytes()
        if s.pustaka and p.name == "index.html":
            for nama, jauh in CDN.items():
                isi = isi.replace(jauh.encode(), f"/pustaka/{nama}/".encode())
        self.balas(200, isi, JENIS.get(p.suffix, "application/octet-stream"))

    def do_POST(self):
        s = self.server
        n = int(self.headers.get("Content-Length") or 0)
        if not s.simpan or n > BATAS_GAMBAR:
            return self.balas(403)
        isi = self.rfile.read(n)
        m = re.fullmatch(r"/gambar/(\d+)", self.path)
        if m and int(m[1]) < len(s.waktu):
            (s.simpan / f"{int(m[1]):05d}.jpg").write_bytes(isi)
            s.masuk.add(int(m[1]))
        elif self.path == "/selesai":
            s.usai.set()
        elif self.path == "/galat":
            s.galat = isi.decode("utf-8", "replace")
            s.usai.set()
        else:
            return self.balas(404)
        self.balas(200)


def cari_peramban(pilihan: str | None) -> str:
    calon = [pilihan] if pilihan else [
        *map(shutil.which, ("google-chrome", "chromium", "chromium-browser", "chrome", "msedge", "microsoft-edge")),
        *(str(Path(os.environ.get(v, "")) / x) for v in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA") if os.environ.get(v)
          for x in ("Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe")),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"]
    for c in calon:
        if c and Path(c).is_file():
            return c
    raise SystemExit("Chrome atau Edge tidak ketemu. Sebut letaknya dengan --peramban")


def gambar(folder: Path, adegan: str, waktu, lebar: int, simpan: Path, peramban: str | None, pustaka: Path | None,
           sabar: float = 180) -> None:
    """Gambar semua detik di `waktu` ke `simpan`. Berhenti kalau `sabar` detik tidak ada gambar baru."""
    if not re.fullmatch(r"[\w-]+", adegan) or not (folder / "adegan" / f"{adegan}.js").is_file():
        raise SystemExit(f"Adegan '{adegan}' tidak ada di {folder / 'adegan'}")
    exe = cari_peramban(peramban)
    srv = Pelayan(folder, pustaka, waktu, simpan)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profil:
        perintah = [exe, "--headless=new", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--hide-scrollbars",
                    "--no-first-run", "--disable-background-timer-throttling", f"--user-data-dir={profil}",
                    f"--window-size={lebar},{lebar * 9 // 16}"]
        if hasattr(os, "geteuid") and os.geteuid() == 0:
            perintah.append("--no-sandbox")
        proses = subprocess.Popen([*perintah, f"http://127.0.0.1:{srv.server_port}/?a={adegan}&w={lebar}&rekam=1"],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            jumlah, akhir = 0, time.monotonic()
            while not srv.usai.wait(1):
                if len(srv.masuk) != jumlah:
                    jumlah, akhir = len(srv.masuk), time.monotonic()
                    print(f"\r{jumlah}/{len(srv.waktu)} gambar", end="", file=sys.stderr, flush=True)
                if proses.poll() is not None:
                    raise SystemExit("Perambannya tertutup sebelum selesai")
                if time.monotonic() - akhir > sabar:
                    raise SystemExit(f"Tidak ada gambar baru selama {sabar:.0f} detik")
        finally:
            proses.terminate()
            try:
                proses.wait(20)
            except subprocess.TimeoutExpired:
                proses.kill()
            srv.shutdown()
            srv.server_close()
    if srv.galat:
        raise SystemExit("Adegannya gagal: " + srv.galat)
    if len(srv.masuk) != len(srv.waktu):
        raise SystemExit(f"Hanya {len(srv.masuk)} dari {len(srv.waktu)} gambar yang jadi")


def angka(teks: str) -> list[float]:
    try:
        n = [float(x) for x in teks.replace(" ", "").split(",") if x]
    except ValueError:
        raise SystemExit(f"Waktunya harus angka dipisah koma, titik untuk pecahan: {teks}") from None
    if not n or min(n) < 0:
        raise SystemExit("Waktunya kosong atau kurang dari nol")
    return n


def lembar(gambar_saya, waktu, out: Path, acuan=(), waktu_acuan=(), kolom: int = 4, lebar: int = 480) -> None:
    """Susun gambar jadi satu lembar. Dengan acuan: baris atas klip acuan, baris bawah buatan sendiri."""
    from PIL import Image, ImageDraw

    def siap(p, t, tanda):
        im = Image.open(p).convert("RGB")
        tinggi = lebar * 9 // 16
        s = max(lebar / im.width, tinggi / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        x, y = (im.width - lebar) // 2, (im.height - tinggi) // 2
        im = im.crop((x, y, x + lebar, y + tinggi))
        d = ImageDraw.Draw(im)
        d.text((8, 6), f"{tanda} {t:.2f}".strip(), fill="white", stroke_width=2, stroke_fill="black")
        return im

    A = [siap(p, t, "acuan") for p, t in zip(acuan, waktu_acuan)]
    B = [siap(p, t, "buatan" if A else "") for p, t in zip(gambar_saya, waktu)]
    baris = [L[i:i + kolom] for i in range(0, len(B), kolom) for L in ((A, B) if A else (B,))]
    H = lebar * 9 // 16
    kanvas = Image.new("RGB", (lebar * min(kolom, len(B)), (H + 6) * len(baris)), (40, 44, 60))
    for j, L in enumerate(baris):
        for i, im in enumerate(L):
            kanvas.paste(im, (i * lebar, j * (H + 6)))
    out.parent.mkdir(parents=True, exist_ok=True)
    kanvas.save(out, quality=88)


def akhir(folder: Path, adegan: str) -> float:
    p = jalur_aman(folder / "adegan", f"{adegan}.js")
    m = p and re.search(r"\bAKHIR = ([\d.]+)", p.read_text(encoding="utf-8"))
    if not m:
        raise SystemExit(f"Adegan '{adegan}' tidak ada, atau AKHIR-nya belum ditulis")
    return float(m[1])


def ffmpeg(*a) -> None:
    if not shutil.which("ffmpeg"):
        raise SystemExit("Langkah ini butuh ffmpeg")
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *map(str, a)], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("ffmpeg gagal: " + r.stderr.strip()[-600:])


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="kerja", required=True)
    p = sub.add_parser("siapkan")
    p.add_argument("folder", type=Path)
    p.add_argument("--tanpa-model", action="store_true", help="hanya adegan studio yang jalan tanpa model")
    for nama in ("buka", "lembar", "rekam"):
        p = sub.add_parser(nama)
        p.add_argument("folder", type=Path)
        p.add_argument("--adegan", default="ultimate")
        p.add_argument("--pustaka", type=Path, help="folder node_modules untuk dipakai tanpa internet")
        if nama != "buka":
            p.add_argument("--out", type=Path, required=True)
            p.add_argument("--peramban", help="letak Chrome atau Edge kalau tidak ketemu sendiri")
        if nama == "lembar":
            p.add_argument("--waktu", type=angka, required=True)
            p.add_argument("--acuan", type=Path, help="klip yang mau disandingkan")
            p.add_argument("--waktu-acuan", type=angka, help="detik di klip acuan, sama banyaknya dengan --waktu")
            p.add_argument("--kolom", type=int, default=4)
        if nama == "rekam":
            p.add_argument("--lebar", type=int, default=1280)
            p.add_argument("--fps", type=int, default=30)
            p.add_argument("--dari", type=float, default=0)
            p.add_argument("--sampai", type=float, help="bawaan: AKHIR di berkas adegannya")
            p.add_argument("--suara", type=Path)
    a = ap.parse_args(argv)
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if a.kerja == "siapkan":
        for c in siapkan(a.folder, a.tanpa_model):
            print(c)
        print(f"Siap: {a.folder}. Lihat dengan: python panggung_3d.py buka \"{a.folder}\"")
        return 0
    if not (a.folder / "index.html").is_file():
        raise SystemExit("Folder ini belum disiapkan. Jalankan `siapkan` dulu")
    if a.kerja == "buka":
        srv = Pelayan(a.folder, a.pustaka)
        alamat = f"http://127.0.0.1:{srv.server_port}/?a={a.adegan}"
        print(f"{alamat}  (Ctrl+C untuk berhenti)", flush=True)
        webbrowser.open(alamat)
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass
        return 0
    # diperiksa di depan, supaya rekaman yang lama tidak hilang di langkah terakhir
    for f in (getattr(a, "suara", None), getattr(a, "acuan", None)):
        if f and not f.is_file():
            raise SystemExit(f"Tidak ada berkas: {f}")
    if a.kerja == "rekam" and not shutil.which("ffmpeg"):
        raise SystemExit("Langkah ini butuh ffmpeg")
    a.out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        tmp = Path(tmp)
        if a.kerja == "lembar":
            if a.acuan and len(a.waktu_acuan or []) != len(a.waktu):
                raise SystemExit("--waktu-acuan harus sama banyaknya dengan --waktu")
            urut = sorted(set(a.waktu))
            gambar(a.folder, a.adegan, urut, 960, tmp, a.peramban, a.pustaka)
            saya = [tmp / f"{urut.index(t):05d}.jpg" for t in a.waktu]
            acuan = []
            for i, t in enumerate(a.waktu_acuan or [] if a.acuan else []):
                ffmpeg("-ss", t, "-i", a.acuan, "-frames:v", 1, tmp / f"acuan{i}.png")
                acuan.append(tmp / f"acuan{i}.png")
            lembar(saya, a.waktu, a.out, acuan, a.waktu_acuan or (), a.kolom)
        else:
            if a.sampai is None:
                a.sampai = akhir(a.folder, a.adegan)
            if a.sampai <= a.dari or a.fps < 1 or a.lebar < 160:
                raise SystemExit("Periksa --dari, --sampai, --fps, dan --lebar")
            waktu = [a.dari + i / a.fps for i in range(round((a.sampai - a.dari) * a.fps))]
            lebar = a.lebar // 32 * 32  # tinggi 16:9 ikut genap, syarat h264
            gambar(a.folder, a.adegan, waktu, lebar, tmp, a.peramban, a.pustaka)
            suara = ["-ss", a.dari, "-i", a.suara, "-af", "apad", "-c:a", "aac", "-b:a", "192k", "-shortest"] if a.suara else []
            ffmpeg("-framerate", a.fps, "-i", tmp / "%05d.jpg", *suara, "-c:v", "libx264", "-crf", 18,
                   "-pix_fmt", "yuv420p", "-movflags", "+faststart", a.out)
            sys.path.insert(0, str(Path(__file__).resolve().parent))
            import redam_kilat

            aman = tmp / "aman.mp4"  # kilat di atas 3 per detik diredam langsung, tanpa perlu diingat
            if redam_kilat.perlu(a.out) and redam_kilat.main([str(a.out), str(aman)]) == 0:
                shutil.move(aman, a.out)
    print(f"Jadi: {a.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
