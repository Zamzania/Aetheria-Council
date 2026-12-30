#!/usr/bin/env python3
"""Periksa berkas GLB atau glTF terhadap anggaran mesin game tujuan.

    python cek_glb.py aset.glb --target hp|web|vr|konsol|pc|roblox [--jenis prop|karakter]
                      [--segitiga 10000] [--ukuran 0.8,0.5,0.5] [--pivot dasar] [--json hasil.json]

Hanya pustaka bawaan Python. Berkasnya dibaca saja, tidak diubah dan tidak dikirim ke mana pun.
Kode keluar: 0 lolos, 1 ada kegagalan, 2 berkas tidak bisa dibaca.

Yang tidak bisa dilihat dari sini: indah atau tidaknya, dan apakah mesin game menerimanya. Coba impor di sana.
"""
from __future__ import annotations

import argparse
import base64
import json
import math
import re
import struct
import sys
import urllib.parse
from pathlib import Path
from statistics import mean, pstdev

TARGET = {  # prop, karakter, material per aset, tepi tekstur, pengaruh tulang
    "hp": (3_000, 15_000, 2, 1024, 4), "web": (10_000, 30_000, 2, 2048, 4), "vr": (10_000, 40_000, 3, 2048, 4),
    "konsol": (30_000, 80_000, 4, 4096, 4), "pc": (50_000, 150_000, 6, 4096, 4),
    "roblox": (20_000, 20_000, None, 4096, 4),
}
TIPE = {5120: ("b", 1), 5121: ("B", 1), 5122: ("h", 2), 5123: ("H", 2), 5125: ("I", 4), 5126: ("f", 4)}
LEBAR = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT2": 4, "MAT3": 9, "MAT4": 16}
BUKAN_TAMPIL = re.compile(r"^(UCX|UBX|USP|UCP|COL|REF|CUT)_|-(colonly|convcolonly|navmesh)$", re.I)
LOD_JAUH = re.compile(r"[_.]LOD[1-9]", re.I)


class Rusak(Exception):
    pass


def muat(jalur: Path):
    data = jalur.read_bytes()
    if data[:4] == b"glTF":
        if len(data) < 20:
            raise Rusak("GLB terpotong")
        _, versi, panjang = struct.unpack_from("<4sII", data)
        if versi != 2:
            raise Rusak(f"glTF versi {versi} tidak didukung, hanya 2")
        if panjang > len(data):
            raise Rusak("GLB terpotong: panjangnya tidak cocok")
        teks, bin_, p = None, b"", 12
        while p + 8 <= panjang:
            n, jenis = struct.unpack_from("<I4s", data, p)
            isi = data[p + 8:p + 8 + n]
            if len(isi) < n:
                raise Rusak("bagian GLB terpotong")
            if jenis == b"JSON":
                teks = isi
            elif jenis == b"BIN\0":
                bin_ = isi
            p += 8 + n
        if teks is None:
            raise Rusak("GLB tidak punya bagian JSON")
        return json.loads(teks), bin_
    return json.loads(data.decode("utf-8-sig")), b""


class Gltf:
    def __init__(self, jalur: Path):
        self.jalur = jalur
        try:
            self.g, self.bin = muat(jalur)
        except (ValueError, struct.error) as e:
            raise Rusak(f"isi berkas tidak terbaca: {e}") from e
        if not isinstance(self.g, dict) or "asset" not in self.g:
            raise Rusak("ini bukan berkas glTF")
        self._buf: dict[int, bytes] = {}

    def daftar(self, kunci):
        return self.g.get(kunci) or []

    def buffer(self, i):
        if i not in self._buf:
            uri = self.daftar("buffers")[i].get("uri")
            self._buf[i] = self.bin if uri is None else self.uri(uri)
        return self._buf[i]

    def uri(self, uri):
        if uri.startswith("data:"):
            return base64.b64decode(uri.split(",", 1)[1])
        nama = urllib.parse.unquote(uri)
        if re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", nama) or nama.startswith(("/", "\\")):
            raise Rusak(f"alamat di luar folder aset tidak dibuka: {uri[:60]}")
        berkas = (self.jalur.parent / nama).resolve()
        if self.jalur.parent.resolve() not in berkas.parents:
            raise Rusak(f"alamat di luar folder aset tidak dibuka: {uri[:60]}")
        if not berkas.is_file():
            raise Rusak(f"berkas pendukung tidak ada: {nama}")
        return berkas.read_bytes()

    def pandangan(self, i):
        v = self.daftar("bufferViews")[i]
        a = v.get("byteOffset", 0)
        return self.buffer(v["buffer"])[a:a + v["byteLength"]], v.get("byteStride")

    def baca(self, i):
        """Isi accessor sebagai daftar tuple."""
        a = self.daftar("accessors")[i]
        if "sparse" in a:
            raise Rusak("accessor jarang (sparse) tidak didukung")
        kode, besar = TIPE[a["componentType"]]
        n = LEBAR[a["type"]]
        if "bufferView" not in a:
            return [(0,) * n] * a["count"]
        isi, langkah = self.pandangan(a["bufferView"])
        langkah = langkah or besar * n
        awal = a.get("byteOffset", 0)
        if awal + langkah * (a["count"] - 1) + besar * n > len(isi):
            raise Rusak("data titik lebih pendek dari yang dijanjikan")
        rapi = struct.Struct("<" + kode * n)
        hasil = [rapi.unpack_from(isi, awal + k * langkah) for k in range(a["count"])]
        if a.get("normalized"):
            bagi = {5120: 127, 5121: 255, 5122: 32767, 5123: 65535}[a["componentType"]]
            hasil = [tuple(max(-1.0, x / bagi) for x in b) for b in hasil]
        return hasil


def kali(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(4)) for j in range(4)] for i in range(4)]


def matriks(n):
    if "matrix" in n:
        m = n["matrix"]
        return [[m[c * 4 + r] for c in range(4)] for r in range(4)]
    x, y, z, w = n.get("rotation", (0, 0, 0, 1))
    s, t = n.get("scale", (1, 1, 1)), n.get("translation", (0, 0, 0))
    r = [[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
         [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
         [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]
    return [[r[i][j] * s[j] for j in range(3)] + [t[i]] for i in range(3)] + [[0, 0, 0, 1]]


def det3(m):
    return (m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]))


def ukuran_gambar(b):
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", b[16:24])
    if b[:2] == b"\xff\xd8":
        p = 2
        while p + 9 < len(b):
            if b[p] != 0xFF:
                p += 1
                continue
            tanda = b[p + 1]
            if 0xC0 <= tanda <= 0xCF and tanda not in (0xC4, 0xC8, 0xCC):
                t, l = struct.unpack(">HH", b[p + 5:p + 9])
                return l, t
            if tanda in (0xFF, 0x01) or 0xD0 <= tanda <= 0xD9:
                p += 1 if tanda == 0xFF else 2
                continue
            p += 2 + struct.unpack(">H", b[p + 2:p + 4])[0]
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        if b[12:16] == b"VP8X":
            return 1 + int.from_bytes(b[24:27], "little"), 1 + int.from_bytes(b[27:30], "little")
        if b[12:16] == b"VP8L":
            n = int.from_bytes(b[21:25], "little")
            return (n & 0x3FFF) + 1, ((n >> 14) & 0x3FFF) + 1
        if b[12:16] == b"VP8 ":
            return tuple(x & 0x3FFF for x in struct.unpack("<HH", b[26:30]))
    if b[:12] == b"\xabKTX 20\xbb\r\n\x1a\n":
        return struct.unpack("<II", b[20:28])
    return None


def segitiga(mode, n):
    return n // 3 if mode == 4 else max(0, n - 2) if mode in (5, 6) else 0


def periksa(jalur: Path, target="pc", jenis="prop", batas=None, ukuran=None, pivot=None):
    f = Gltf(jalur)
    G, W = [], []  # gagal, waspada
    maks_prop, maks_kar, maks_mat, maks_tek, maks_pengaruh = TARGET[target]
    maks = batas or (maks_kar if jenis == "karakter" else maks_prop)
    for e in f.daftar("extensionsRequired"):
        if e in ("KHR_draco_mesh_compression", "EXT_meshopt_compression", "KHR_meshopt_compression"):
            raise Rusak(f"mesh dikompresi dengan {e}. Periksa versi sebelum kompresi.")
    simpul = f.daftar("nodes")
    adegan = f.daftar("scenes")
    akar = adegan[f.g.get("scene", 0)].get("nodes", []) if adegan else range(len(simpul))
    dunia, antre, lihat = {}, [(i, [[float(a == b) for b in range(4)] for a in range(4)]) for i in akar], set()
    while antre:
        i, induk = antre.pop()
        if i in lihat:
            raise Rusak("susunan simpul berputar")
        lihat.add(i)
        m = kali(induk, matriks(simpul[i]))
        dunia[i] = m
        antre += [(a, m) for a in simpul[i].get("children", [])]
    baris, mat_pakai, kotak = [], set(), [[math.inf] * 3, [-math.inf] * 3]
    total = {"tampil": 0, "lod": 0, "tabrakan": 0}
    panggilan = 0
    for i, m in sorted(dunia.items()):
        n = simpul[i]
        nama = n.get("name") or f"simpul {i}"
        if any(abs(abs(s) - 1) > 1e-3 for s in n.get("scale", (1, 1, 1))) and "mesh" in n:
            W.append(f"{nama}: skala {[round(s, 3) for s in n['scale']]} belum diterapkan")
        if "mesh" not in n:
            continue
        if det3(m) < 0:
            G.append(f"{nama}: skala negatif atau tercermin, arah permukaan akan terbalik di sebagian mesin")
        mesh = f.daftar("meshes")[n["mesh"]]
        kelas = "tabrakan" if BUKAN_TAMPIL.search(nama) else "lod" if LOD_JAUH.search(nama) else "tampil"
        jml, titik, tanpa_uv, sudut_uv, rusak_uv = 0, 0, False, 0, 0
        for p in mesh.get("primitives", []):
            at = p.get("attributes", {})
            if "POSITION" not in at:
                G.append(f"{nama}: ada bagian tanpa posisi titik")
                continue
            pos = f.baca(at["POSITION"])
            idx = [x[0] for x in f.baca(p["indices"])] if "indices" in p else list(range(len(pos)))
            if idx and max(idx) >= len(pos):
                raise Rusak(f"{nama}: indeks menunjuk titik yang tidak ada")
            mode = p.get("mode", 4)
            t = segitiga(mode, len(idx))
            jml += t
            titik += len(pos)
            if any(not all(math.isfinite(v) for v in q) for q in pos):
                G.append(f"{nama}: ada titik NaN atau tak hingga")
                continue
            if kelas == "tampil":
                panggilan += 1
                if "material" in p:
                    mat_pakai.add(p["material"])
                else:
                    W.append(f"{nama}: ada bagian tanpa material")
                for q in {pos[k] for k in idx}:
                    d = [sum(m[r][c] * q[c] for c in range(3)) + m[r][3] for r in range(3)]
                    kotak[0] = [min(a, b) for a, b in zip(kotak[0], d)]
                    kotak[1] = [max(a, b) for a, b in zip(kotak[1], d)]
                if mode == 4:
                    kosong, tepi = 0, {}
                    las = {}
                    urut = [las.setdefault(tuple(round(v, 5) for v in q), len(las)) for q in pos]
                    for k in range(0, len(idx) - 2, 3):
                        a, b, c = (urut[idx[k + j]] for j in range(3))
                        if a == b or b == c or a == c:
                            kosong += 1
                            continue
                        for u, v in ((a, b), (b, c), (c, a)):
                            tepi[(u, v)] = tepi.get((u, v), 0) + 1
                    letak = list(las)
                    panjang = [math.dist(letak[u], letak[v]) for u, v in tepi]
                    if len(panjang) > 6_000 and pstdev(panjang) < 0.35 * mean(panjang):
                        W.append(f"{nama}: segitiganya hampir sama besar di mana-mana, khas hasil remesh atau generator. "
                                 "Rapatkan di siluet dan sendi, kosongkan bidang datar")
                    if kosong:
                        W.append(f"{nama}: {kosong} segitiga runtuh (tepinya di bawah 0,01 mm)")
                    buka = sum(1 for (u, v), k in tepi.items() if tepi.get((v, u), 0) != k)
                    if buka:
                        (G if target == "roblox" else W).append(
                            f"{nama}: {buka} tepi terbuka atau tidak konsisten" + (", padahal Roblox minta mesh tertutup rapat" if target == "roblox" else ""))
                if "NORMAL" not in at:
                    W.append(f"{nama}: tidak membawa normal")
                if "TEXCOORD_0" not in at:
                    tanpa_uv = True
                else:
                    for u in f.baca(at["TEXCOORD_0"]):
                        sudut_uv += 1
                        rusak_uv += not (-1e-4 <= u[0] <= 1.0001 and -1e-4 <= u[1] <= 1.0001)
                if target == "roblox" and "TEXCOORD_1" in at:
                    W.append(f"{nama}: punya lebih dari satu set UV, Roblox hanya memakai satu")
            if "JOINTS_0" in at:
                if "JOINTS_1" in at:
                    G.append(f"{nama}: lebih dari {maks_pengaruh} pengaruh tulang per titik")
                if "WEIGHTS_0" not in at:
                    G.append(f"{nama}: punya tulang tapi tidak punya bobot")
                else:
                    jumlah = [sum(b) for b in f.baca(at["WEIGHTS_0"])]
                    nol = sum(1 for s in jumlah if s < 1e-4)
                    miring = sum(1 for s in jumlah if s >= 1e-4 and abs(s - 1) > 0.02)
                    if nol:
                        G.append(f"{nama}: {nol} titik tanpa bobot tulang")
                    if miring and "JOINTS_1" not in at:
                        G.append(f"{nama}: {miring} titik bobotnya tidak berjumlah 1")
        if kelas == "tampil" and tanpa_uv:
            W.append(f"{nama}: tidak punya UV")
        if rusak_uv:
            (G if target == "roblox" else W).append(f"{nama}: {rusak_uv} dari {sudut_uv} UV di luar 0 sampai 1")
        if re.search(r"\.\d{3}$", nama):
            W.append(f"{nama}: nama masih berakhiran angka Blender")
        total[kelas] += jml
        baris.append({"nama": nama, "kelas": kelas, "segitiga": jml, "titik": titik})
        if target == "roblox" and jml > maks:
            G.append(f"{nama}: {jml:,} segitiga, batasnya {maks:,} per mesh")
    if not baris:
        raise Rusak("tidak ada mesh di adegan ini")
    if target != "roblox" and total["tampil"] > maks:
        G.append(f"total {total['tampil']:,} segitiga, anggaran {target} untuk {jenis} {maks:,}")
    if maks_mat and len(mat_pakai) > maks_mat:
        W.append(f"{len(mat_pakai)} material, anggaran {target} {maks_mat}")
    tekstur, memori = [], 0
    for i, g in enumerate(f.daftar("images")):
        nama = g.get("name") or g.get("uri", "")[:40] or f"gambar {i}"
        isi = f.pandangan(g["bufferView"])[0] if "bufferView" in g else f.uri(g["uri"])
        u = ukuran_gambar(isi)
        if not u:
            W.append(f"tekstur {nama}: format tidak dikenali")
            continue
        tekstur.append({"nama": nama, "piksel": list(u), "kb": round(len(isi) / 1024)})
        memori += u[0] * u[1] * 4 * 4 / 3
        if max(u) > maks_tek:
            G.append(f"tekstur {nama}: {u[0]}x{u[1]}, batas {target} {maks_tek}")
        elif target == "roblox" and max(u) > 1024:
            W.append(f"tekstur {nama}: {u[0]}x{u[1]}, 1024 biasanya cukup di Roblox")
        if any(x & (x - 1) for x in u):
            W.append(f"tekstur {nama}: {u[0]}x{u[1]} bukan pangkat dua")
    dimensi = [round(b - a, 4) for a, b in zip(*kotak)] if math.isfinite(kotak[0][0]) else None
    if dimensi:
        if max(dimensi) > 500 or max(dimensi) < 0.005:
            W.append(f"ukuran {dimensi} meter janggal, cek skala ekspornya")
        if ukuran:
            for sumbu, ada, mau in zip("XYZ", dimensi, ukuran):
                if mau and abs(ada - mau) / mau > 0.02:
                    G.append(f"ukuran {sumbu} {ada} m, diminta {mau} m (selisih {abs(ada - mau) / mau:.0%})")
        if pivot == "dasar" and abs(kotak[0][1]) > max(0.005, 0.01 * dimensi[1]):
            G.append(f"pivot tidak di dasar: titik terendah di Y = {kotak[0][1]:.3f} m")
    kulit = f.daftar("skins")
    return {"berkas": jalur.name, "target": target, "jenis": jenis, "lolos": not G, "ukuran_m": dimensi,
            "segitiga": total, "anggaran_segitiga": maks, "mesh": baris, "panggilan_gambar_kira": panggilan,
            "material": len(mat_pakai), "tekstur": tekstur, "memori_tekstur_mb": round(memori / 1e6, 1),
            "tulang": max((len(k.get("joints", [])) for k in kulit), default=0),
            "animasi": [a.get("name") or f"klip {i}" for i, a in enumerate(f.daftar("animations"))],
            "gagal": G, "waspada": W}


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("berkas", type=Path)
    ap.add_argument("--target", choices=TARGET, default="pc")
    ap.add_argument("--jenis", choices=("prop", "karakter"), default="prop")
    ap.add_argument("--segitiga", type=int, help="batas segitiga proyek, menggantikan anggaran target")
    ap.add_argument("--ukuran", help="ukuran yang diminta dalam meter: X,Y,Z. Isi 0 untuk sumbu yang bebas")
    ap.add_argument("--pivot", choices=("dasar",), help="pastikan titik terendahnya di Y = 0")
    ap.add_argument("--json", type=Path)
    a = ap.parse_args(argv)
    try:
        ukuran = [float(x) for x in a.ukuran.split(",")] if a.ukuran else None
        if ukuran and len(ukuran) != 3:
            raise ValueError("--ukuran butuh tiga angka: X,Y,Z")
        h = periksa(a.berkas, a.target, a.jenis, a.segitiga, ukuran, a.pivot)
    except (Rusak, OSError, ValueError, KeyError, IndexError, struct.error) as e:
        print(f"Tidak bisa diperiksa: {type(e).__name__ if isinstance(e, (KeyError, IndexError)) else ''} {e}".replace(":  ", ": "),
              file=sys.stderr)
        return 2
    print(f"{h['berkas']} untuk {h['target']} ({h['jenis']}): {'LOLOS' if h['lolos'] else 'GAGAL'}")
    print(f"  ukuran {h['ukuran_m']} m, segitiga {h['segitiga']['tampil']:,} dari {h['anggaran_segitiga']:,}"
          + (f" (LOD jauh {h['segitiga']['lod']:,}, tabrakan {h['segitiga']['tabrakan']:,})" if h['segitiga']['lod'] or h['segitiga']['tabrakan'] else ""))
    print(f"  material {h['material']}, panggilan gambar kira-kira {h['panggilan_gambar_kira']}, "
          f"tekstur {len(h['tekstur'])} (sekitar {h['memori_tekstur_mb']} MB tanpa kompresi), tulang {h['tulang']}, animasi {len(h['animasi'])}")
    for judul, isi in (("Gagal", h["gagal"]), ("Waspada", h["waspada"])):
        for x in isi:
            print(f"  {judul}: {x}")
    if a.json:
        a.json.write_text(json.dumps(h, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0 if h["lolos"] else 1


if __name__ == "__main__":
    sys.exit(main())
