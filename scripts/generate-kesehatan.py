import json
import math
import os
from pathlib import Path

import numpy as np
import pandas as pd
from scipy import stats
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler

SRC = Path(r"D:\Web Portofolio\public\Project\dataset\data kabkota profil 2023.xlsx")
OUT = Path(r"D:\Web Portofolio\src\lib\kesehatan")
OUT.mkdir(parents=True, exist_ok=True)

RNG = 42


def load(sheet: str) -> pd.DataFrame:
    """Baca sheet, buang baris indeks kolom (baris data pertama) & baris kosong."""
    df = pd.read_excel(SRC, sheet_name=sheet)
    df = df.iloc[1:].copy()
    df = df[df["Kabupaten/Kota"].notna() & (df["Kabupaten/Kota"].astype(str).str.strip() != "")]
    df = df[df["Kabupaten/Kota"].astype(str).str.strip().str.upper() != "INDONESIA"]
    return df.reset_index(drop=True)


def num(df: pd.DataFrame, col: str) -> pd.Series:
    return pd.to_numeric(df[col], errors="coerce")


def safe_ratio(num_col: pd.Series, den_col: pd.Series) -> pd.Series:
    ratio = num_col / den_col.where(den_col != 0)
    return ratio


# ---------------------------------------------------------------------------
# 1. Muat 4 sheet
# ---------------------------------------------------------------------------
tb = load("TB")
ptvz = load("PTVZ")
kesling = load("kesling")
sdmk = load("SDMK")

frame = pd.DataFrame(
    {
        "kodeProv": pd.to_numeric(tb["Kode Prov"], errors="coerce"),
        "provinsi": tb["Prov"].astype(str).str.strip(),
        "kode": pd.to_numeric(tb["Kode Kako"], errors="coerce"),
        "kabupaten": tb["Kabupaten/Kota"].astype(str).str.strip(),
    }
)

pop = num(tb, "Jumlah Penduduk (Sasaran Tuberkulosis)")

# ---------------------------------------------------------------------------
# 2. Indikator TB
# ---------------------------------------------------------------------------
frame["cnrTb"] = num(tb, "Case Notification Rate (CNR) Semua Kasus Tuberkulosis Per 100.000 Penduduk")
frame["tcTb"] = num(tb, "Treatment Coverage (TC%)")
frame["tbAnak"] = num(tb, "Cakupan Penemuan Kasus Tuberkulosis Anak (%)")

# ---------------------------------------------------------------------------
# 3. Indikator Penyakit Menular (Malaria — DBD kosong di dataset ini)
# ---------------------------------------------------------------------------
api = num(ptvz, "API Malaria per 1.000 Penduduk 2022")
api23 = num(ptvz, "Annual Paracite Incidence (API) Malaria per 1.000 Penduduk")
# gabungkan: utamakan 2023 bila ada, fallback 2022
api = api23.fillna(api)

# ---------------------------------------------------------------------------
# 4. Indikator Lingkungan (rasio turunan dari kolom jumlah)
# ---------------------------------------------------------------------------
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

frame["sanitasi"] = safe_ratio(jamban, jml_kk)
frame["stbm"] = safe_ratio(desa_stbm, jml_desa)
frame["airMinum"] = safe_ratio(sarana_air_ikl, sarana_air)
frame["tfu"] = safe_ratio(tfu_pengawasan, tfu_total)

# ---------------------------------------------------------------------------
# 5. Indikator SDMK (per 100.000 penduduk)
# ---------------------------------------------------------------------------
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

# ---------------------------------------------------------------------------
# 6. Imputasi missing dengan median
# ---------------------------------------------------------------------------
feat_cols = [
    "cnrTb", "tcTb", "tbAnak", "apiMalaria", "sanitasi", "stbm",
    "airMinum", "tfu", "dokter", "perawat", "bidan",
]
frame["apiMalaria"] = api

imp = SimpleImputer(strategy="median")
frame[feat_cols] = imp.fit_transform(frame[feat_cols])

# ---------------------------------------------------------------------------
# 7. Normalisasi 0-100 (arah: lebih tinggi = lebih sehat)
# ---------------------------------------------------------------------------
LOWER_BETTER = {"cnrTb", "apiMalaria"}


def normalize(series: pd.Series) -> pd.Series:
    mn, mx = series.min(), series.max()
    if mx == mn:
        return pd.Series(50.0, index=series.index)
    return (series - mn) / (mx - mn) * 100


def score(series: pd.Series) -> pd.Series:
    if series.name in LOWER_BETTER:
        return normalize(series).apply(lambda v: 100 - v)
    return normalize(series)


for c in feat_cols:
    frame[f"skor_{c}"] = score(frame[c])

frame["skorTb"] = frame[["skor_cnrTb", "skor_tcTb", "skor_tbAnak"]].mean(axis=1)
frame["skorPenyakit"] = frame["skor_apiMalaria"]
frame["skorLingkungan"] = frame[["skor_sanitasi", "skor_stbm", "skor_airMinum", "skor_tfu"]].mean(axis=1)
frame["skorSdmk"] = frame[["skor_dokter", "skor_perawat", "skor_bidan"]].mean(axis=1)
frame["indeks"] = frame[["skorTb", "skorPenyakit", "skorLingkungan", "skorSdmk"]].mean(axis=1)

# ---------------------------------------------------------------------------
# 8. Clustering KMeans (pilih k terbaik via silhouette, minimal 5% per klaster)
# ---------------------------------------------------------------------------
feat_z = StandardScaler().fit_transform(frame[feat_cols])

from sklearn.metrics import silhouette_score

best_k, best_score, best_labels = None, -1, None
for k in range(3, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=RNG)
    labels = km.fit_predict(feat_z)
    sizes = pd.Series(labels).value_counts()
    if (sizes / len(labels)).min() < 0.05:
        continue
    s = silhouette_score(feat_z, labels)
    if s > best_score:
        best_k, best_score, best_labels = k, s, labels

frame["klasterRaw"] = best_labels
centers = frame.groupby("klasterRaw")["indeks"].mean().sort_values()
order = {old: i for i, old in enumerate(centers.index)}  # 0 = paling rendah indeks
frame["klasterOrder"] = frame["klasterRaw"].map(order)

n_clusters = best_k
cluster_names = {
    0: "Rentan",
    1: "Menengah",
    2: "Sehat",
    3: "Sehat Tinggi",
    4: "Sangat Sehat",
}
frame["klaster"] = frame["klasterOrder"].map(cluster_names).astype(str)

pca = PCA(n_components=2, random_state=RNG).fit_transform(feat_z)
frame["pcaX"] = pca[:, 0]
frame["pcaY"] = pca[:, 1]

# ---------------------------------------------------------------------------
# 9. Rapi & simpan
# ---------------------------------------------------------------------------
frame["kabupaten"] = frame["kabupaten"].str.replace(r"\s+", " ", regex=True).str.title()


def prov_title(p: str) -> str:
    return " ".join(w.capitalize() if w not in ("DI", "DKI") else w for w in p.split())


frame["provinsi"] = frame["provinsi"].map(prov_title)

out_cols = [
    "kodeProv", "provinsi", "kode", "kabupaten",
    "cnrTb", "tcTb", "tbAnak", "apiMalaria", "sanitasi", "stbm",
    "airMinum", "tfu", "dokter", "perawat", "bidan",
    "skorTb", "skorPenyakit", "skorLingkungan", "skorSdmk",
    "indeks", "klaster", "pcaX", "pcaY",
]
kab = frame[out_cols].copy()
kab["kode"] = kab["kode"].fillna(0).astype(int)
kab["kodeProv"] = kab["kodeProv"].fillna(0).astype(int)
kab = kab.sort_values("indeks", ascending=False).reset_index(drop=True)

# agregat provinsi
prov = (
    kab.groupby("provinsi", as_index=False)
    .agg(
        kabCount=("kabupaten", "count"),
        meanIndeks=("indeks", "mean"),
        minIndeks=("indeks", "min"),
        maxIndeks=("indeks", "max"),
        meanDokter=("dokter", "mean"),
        meanCnrTb=("cnrTb", "mean"),
        meanApi=("apiMalaria", "mean"),
        meanSanitasi=("sanitasi", "mean"),
        meanStbm=("stbm", "mean"),
    )
    .sort_values("meanIndeks", ascending=False)
)

# profil klaster
klaster_profil = []
for c in sorted(kab["klaster"].unique()):
    sub = kab[kab["klaster"] == c]
    med = frame["indeks"].median()
    rendah = [d for d, s in {
        "Skrining TB": sub["skorTb"].mean(),
        "Pengendalian Malaria": sub["skorPenyakit"].mean(),
        "Sanitasi & Lingkungan": sub["skorLingkungan"].mean(),
        "Tenaga Kesehatan": sub["skorSdmk"].mean(),
    }.items() if s < med]
    rekomendasi = (
        f"Prioritaskan perbaikan {', '.join(rendah).lower() if rendah else 'seluruh dimensi sudah relatif baik'}. "
        f"Perkuat program intervensi berbasis data di {sub['provinsi'].nunique()} provinsi."
    )
    klaster_profil.append(
        {
            "nama": c,
            "jumlah": int(len(sub)),
            "meanIndeks": round(float(sub["indeks"].mean()), 1),
            "profil": {
                "tb": round(float(sub["skorTb"].mean()), 1),
                "penyakit": round(float(sub["skorPenyakit"].mean()), 1),
                "lingkungan": round(float(sub["skorLingkungan"].mean()), 1),
                "sdmk": round(float(sub["skorSdmk"].mean()), 1),
            },
            "rekomendasi": rekomendasi,
        }
    )
klaster_profil.sort(key=lambda x: x["meanIndeks"])

summary = {
    "tahun": "2023",
    "sumber": "Profil Kesehatan Kabupaten/Kota 2023 — Kementerian Kesehatan RI",
    "jumlahKab": int(len(kab)),
    "jumlahProv": int(kab["provinsi"].nunique()),
    "medianIndeks": round(float(kab["indeks"].median()), 1),
    "indeksTerendah": {
        "kabupaten": kab.iloc[-1]["kabupaten"],
        "provinsi": kab.iloc[-1]["provinsi"],
        "indeks": round(float(kab.iloc[-1]["indeks"]), 1),
    },
    "indeksTertinggi": {
        "kabupaten": kab.iloc[0]["kabupaten"],
        "provinsi": kab.iloc[0]["provinsi"],
        "indeks": round(float(kab.iloc[0]["indeks"]), 1),
    },
    "medianDokter": round(float(kab["dokter"].median()), 1),
    "medianCnrTb": round(float(kab["cnrTb"].median()), 1),
    "silhouette": round(float(best_score), 3),
    "kKlaster": n_clusters,
    "fitur": feat_cols,
    "direksi": {c: ("lebih tinggi lebih baik" if c not in LOWER_BETTER else "lebih rendah lebih baik") for c in feat_cols},
}

# round untuk JSON
def r(v, nd=3):
    if isinstance(v, (float, np.floating)):
        return round(float(v), nd)
    return v


kab_json = kab.astype(object).where(kab.notna(), None)
records = []
for _, row in kab_json.iterrows():
    records.append({c: r(row[c]) for c in out_cols})
prov_json = [
    {c: (r(row[c], 2) if c != "provinsi" else row[c]) for c in prov.columns}
    for _, row in prov.iterrows()
]

(OUT / "kabupaten.json").write_text(json.dumps(records, ensure_ascii=False, indent=1), "utf-8")
(OUT / "provinsi.json").write_text(json.dumps(prov_json, ensure_ascii=False, indent=1), "utf-8")
(OUT / "klaster.json").write_text(json.dumps(klaster_profil, ensure_ascii=False, indent=1), "utf-8")
(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")

print("OK: k kabupaten =", len(records))
print("OK: provinsi =", len(prov_json))
print("OK: klaster k =", best_k, "silhouette =", round(best_score, 3))
print("OK: distribusi klaster =", kab["klaster"].value_counts().to_dict())
print("OK: median indeks =", round(kab["indeks"].median(), 1))
print("OK: top1 =", kab.iloc[0]["kabupaten"], kab.iloc[0]["indeks"].round(1))
print("OK: bottom1 =", kab.iloc[-1]["kabupaten"], kab.iloc[-1]["indeks"].round(1))
