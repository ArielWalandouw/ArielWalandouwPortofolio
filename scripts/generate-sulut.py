import json
from pathlib import Path

import numpy as np
import pandas as pd

SRC = Path(r"D:\Web Portofolio\public\Project\dataset\data kabkota profil 2023.xlsx")
OUT = Path(r"D:\Web Portofolio\src\lib\sulut")
OUT.mkdir(parents=True, exist_ok=True)

PROV = "Sulawesi Utara"
KODE_PROV = 71
TAHUN = "2023"

KLASTER_NAMES = {
    0: "Rentan",
    1: "Menengah",
    2: "Sehat",
    3: "Sehat Tinggi",
    4: "Sangat Sehat",
}


def r(v, nd=3):
    if isinstance(v, (float, np.floating)):
        return round(float(v), nd)
    if isinstance(v, (np.integer,)):
        return int(v)
    return v


def load(sheet: str) -> pd.DataFrame:
    df = pd.read_excel(SRC, sheet_name=sheet)
    df = df.iloc[1:].copy()
    df = df[df["Kabupaten/Kota"].notna() & (df["Kabupaten/Kota"].astype(str).str.strip() != "")]
    df = df[df["Kabupaten/Kota"].astype(str).str.strip().str.upper() != "INDONESIA"]
    return df.reset_index(drop=True)


def num(df: pd.DataFrame, col: str) -> pd.Series:
    return pd.to_numeric(df[col], errors="coerce")


tb = load("TB")
ptvz = load("PTVZ")
kesling = load("kesling")
sdmk = load("SDMK")

kode = pd.to_numeric(tb["Kode Kako"], errors="coerce")
mask = (pd.to_numeric(tb["Kode Prov"], errors="coerce") == KODE_PROV) | (
    tb["Prov"].astype(str).str.strip().str.upper().str.contains("SULAWESI UTARA")
)

tb = tb[mask].reset_index(drop=True)
ptvz = ptvz[mask].reset_index(drop=True)
kesling = kesling[mask].reset_index(drop=True)
sdmk = sdmk[mask].reset_index(drop=True)

frame = pd.DataFrame(
    {
        "kode": pd.to_numeric(tb["Kode Kako"], errors="coerce"),
        "kabupaten": tb["Kabupaten/Kota"].astype(str).str.strip(),
    }
)

pop = num(tb, "Jumlah Penduduk (Sasaran Tuberkulosis)")

frame["cnrTb"] = num(tb, "Case Notification Rate (CNR) Semua Kasus Tuberkulosis Per 100.000 Penduduk")
frame["tcTb"] = num(tb, "Treatment Coverage (TC%)")
frame["tbAnak"] = num(tb, "Cakupan Penemuan Kasus Tuberkulosis Anak (%)")

api = num(ptvz, "Annual Paracite Incidence (API) Malaria per 1.000 Penduduk")
api22 = num(ptvz, "API Malaria per 1.000 Penduduk 2022")
frame["apiMalaria"] = api.fillna(api22)

jml_kk = num(kesling, "Jumlah KK")
jamban = num(kesling, "Jumlah KK Pengguna Sarana Jamban Sehat Semi Permanen (JSSP)") + num(
    kesling, "Jumlah KK Pengguna Sarana Sharing/Komunal Jamban Sehat Permanen (JSP)"
)
jml_desa = num(kesling, "Jumlah Desa/Kelurahan")
desa_stbm = num(kesling, "Jumlah Desa Melaksanakan STBM")
sarana_air = num(kesling, "Jumlah Sarana Air Minum")
sarana_air_ikl = num(kesling, "Jumlah Sarana Air Minum di IKL")
tfu_total = num(kesling, "Jumlah TFU Terdaftar")
tfu_pengawasan = num(kesling, "Jumlah Total TFU Yang Dilakukan Pengawasan Sesuai Standarisasi")


def ratio(a, b):
    return a / b.where(b != 0)


frame["sanitasi"] = ratio(jamban, jml_kk)
frame["stbm"] = ratio(desa_stbm, jml_desa)
frame["airMinum"] = ratio(sarana_air_ikl, sarana_air)
frame["tfu"] = ratio(tfu_pengawasan, tfu_total)

dokter = num(sdmk, "Jumlah Dokter Umum di Fasilitas Kesehatan_Laki-Laki") + num(
    sdmk, "Jumlah Dokter Umum di Fasilitas Kesehatan_Perempuan"
) + num(sdmk, "Jumlah Dokter Spesialis di Fasilitas Kesehatan_Laki-Laki") + num(
    sdmk, "Jumlah Dokter Spesialis di Fasilitas Kesehatan_Perempuan"
)
perawat = num(sdmk, "Jumlah Perawat di Puskesmas_Laki-laki") + num(
    sdmk, "Jumlah Perawat di Puskesmas_Perempuan"
) + num(sdmk, "Jumlah Perawat di Rumah Sakit_Laki-laki") + num(
    sdmk, "Jumlah Perawat di Rumah Sakit_Perempuan"
)
bidan = num(sdmk, "Jumlah Bidan di Puskesmas") + num(sdmk, "Jumlah Bidan di Rumah Sakit")

per100k = lambda s: s / pop * 100_000
frame["dokter"] = per100k(dokter)
frame["perawat"] = per100k(perawat)
frame["bidan"] = per100k(bidan)

feat_cols = [
    "cnrTb", "tcTb", "tbAnak", "apiMalaria", "sanitasi", "stbm",
    "airMinum", "tfu", "dokter", "perawat", "bidan",
]

frame["apiMalaria"] = frame["apiMalaria"].fillna(frame["apiMalaria"].median())
frame[feat_cols] = frame[feat_cols].apply(lambda c: c.fillna(c.median()))

LOWER_BETTER = {"cnrTb", "apiMalaria"}


def normalize(s: pd.Series) -> pd.Series:
    mn, mx = s.min(), s.max()
    if mx == mn:
        return pd.Series(50.0, index=s.index)
    return (s - mn) / (mx - mn) * 100


def score(s: pd.Series) -> pd.Series:
    if s.name in LOWER_BETTER:
        return normalize(s).apply(lambda v: 100 - v)
    return normalize(s)


for c in feat_cols:
    frame[f"skor_{c}"] = score(frame[c])

frame["skorTb"] = frame[["skor_cnrTb", "skor_tcTb", "skor_tbAnak"]].mean(axis=1)
frame["skorPenyakit"] = frame["skor_apiMalaria"]
frame["skorLingkungan"] = frame[["skor_sanitasi", "skor_stbm", "skor_airMinum", "skor_tfu"]].mean(axis=1)
frame["skorSdmk"] = frame[["skor_dokter", "skor_perawat", "skor_bidan"]].mean(axis=1)
frame["indeks"] = frame[["skorTb", "skorPenyakit", "skorLingkungan", "skorSdmk"]].mean(axis=1)

# klaster sederhana berbasis kuartil indeks (dataset kecil, tanpa KMeans)
q = frame["indeks"].quantile([0.25, 0.5, 0.75]).tolist()
labels = ["Rentan", "Menengah", "Sehat", "Sehat Tinggi"]


def bucket(v):
    if v <= q[0]:
        return "Rentan"
    if v <= q[1]:
        return "Menengah"
    if v <= q[2]:
        return "Sehat"
    return "Sehat Tinggi"


frame["klaster"] = frame["indeks"].map(bucket)

frame["kabupaten"] = (
    frame["kabupaten"].str.replace(r"\s+", " ", regex=True).str.title()
)
frame = frame.sort_values("indeks", ascending=False).reset_index(drop=True)

out_cols = [
    "kode", "kabupaten", "cnrTb", "tcTb", "tbAnak", "apiMalaria",
    "sanitasi", "stbm", "airMinum", "tfu", "dokter", "perawat", "bidan",
    "skorTb", "skorPenyakit", "skorLingkungan", "skorSdmk", "indeks", "klaster",
]
kab = frame[out_cols].copy()
kab["kode"] = kab["kode"].fillna(0).astype(int)

records = [{c: r(kab.iloc[i][c]) for c in out_cols} for i in range(len(kab))]

distribusi_klaster = kab["klaster"].value_counts().to_dict()

summary = {
    "tahun": TAHUN,
    "provinsi": PROV,
    "sumber": "Profil Kesehatan Kabupaten/Kota 2023 — Kementerian Kesehatan RI",
    "jumlahKab": int(len(kab)),
    "jumlahPenduduk": int(pop.sum()) if pop.notna().any() else None,
    "medianIndeks": r(kab["indeks"].median(), 1),
    "indeksTertinggi": {
        "kabupaten": kab.iloc[0]["kabupaten"],
        "indeks": r(kab.iloc[0]["indeks"], 1),
    },
    "indeksTerendah": {
        "kabupaten": kab.iloc[-1]["kabupaten"],
        "indeks": r(kab.iloc[-1]["indeks"], 1),
    },
    "distribusiKlaster": {k: int(distribusi_klaster.get(k, 0)) for k in KLASTER_NAMES.values()},
    "klaster": list(KLASTER_NAMES.values()),
    "fitur": feat_cols,
}

(OUT / "kabupaten.json").write_text(json.dumps(records, ensure_ascii=False, indent=1), "utf-8")
(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")

print("OK: kabupaten =", len(records))
print("OK: klaster =", distribusi_klaster)
print("OK: median indeks =", summary["medianIndeks"])
print("OK: top =", kab.iloc[0]["kabupaten"], kab.iloc[0]["indeks"].round(1))
print("OK: bottom =", kab.iloc[-1]["kabupaten"], kab.iloc[-1]["indeks"].round(1))