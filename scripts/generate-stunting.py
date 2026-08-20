import json
from pathlib import Path

import numpy as np
import pandas as pd

SRC = Path(r"D:\Web Portofolio\public\Project\dataset\data_balita.csv")
OUT = Path(r"D:\Web Portofolio\src\lib\stunting")
OUT.mkdir(parents=True, exist_ok=True)

GIZI_ORDER = ["severely stunted", "stunted", "normal", "tinggi"]
GIZI_LABEL = {
    "severely stunted": "Sangat Pendek",
    "stunted": "Pendek",
    "normal": "Normal",
    "tinggi": "Tinggi",
}


def r(v, nd=3):
    if isinstance(v, (float, np.floating)):
        return round(float(v), nd)
    return v


df = pd.read_csv(SRC)
df.columns = [c.strip() for c in df.columns]
df["Umur (bulan)"] = pd.to_numeric(df["Umur (bulan)"], errors="coerce")
df["Tinggi Badan (cm)"] = pd.to_numeric(df["Tinggi Badan (cm)"], errors="coerce")
df["Jenis Kelamin"] = df["Jenis Kelamin"].astype(str).str.strip().str.lower()
df["Status Gizi"] = df["Status Gizi"].astype(str).str.strip().str.lower()
df = df.dropna(subset=["Umur (bulan)", "Tinggi Badan (cm)"])
df = df[df["Umur (bulan)"].between(0, 60)]
df = df[df["Status Gizi"].isin(GIZI_ORDER)]

total = len(df)
jenkel = df["Jenis Kelamin"].value_counts()
dist_gizi = df["Status Gizi"].value_counts()

summary = {
    "total": int(total),
    "kelas": 4,
    "laki": int(jenkel.get("laki-laki", 0)),
    "perempuan": int(jenkel.get("perempuan", 0)),
    "umurMin": int(df["Umur (bulan)"].min()),
    "umurMax": int(df["Umur (bulan)"].max()),
    "tinggiMin": r(df["Tinggi Badan (cm)"].min(), 1),
    "tinggiMax": r(df["Tinggi Badan (cm)"].max(), 1),
    "sumber": "Dataset 120.999 balita (Kaggle) — divalidasi dengan Permenkes No. 2 Tahun 2020",
    "tahun": "2025",
    "distribusiGizi": {k: int(dist_gizi.get(k, 0)) for k in GIZI_ORDER},
}

# ---------------------------------------------------------------------------
# per bulan: jumlah, mean tinggi, prevalensi stunting
# ---------------------------------------------------------------------------
rows = []
for m in range(0, 61):
    sub = df[df["Umur (bulan)"] == m]
    jika = sub[sub["Status Gizi"].isin(["severely stunted", "stunted"])]

    def mean_tinggi(sex):
        vals = sub.loc[sub["Jenis Kelamin"] == sex, "Tinggi Badan (cm)"]
        if len(vals) == 0:
            return None
        v = float(vals.mean())
        return None if v != v else r(v, 2)

    rows.append(
        {
            "bulan": m,
            "total": int(len(sub)),
            "stunting": int(len(jika)),
            "pctStunting": r(len(jika) / len(sub) * 100, 2) if len(sub) else 0,
            "meanTinggiLaki": mean_tinggi("laki-laki"),
            "meanTinggiPerempuan": mean_tinggi("perempuan"),
        }
    )

# kelompok umur 0-11, 12-23, 24-35, 36-47, 48-60
GROUPS = [(0, 11), (12, 23), (24, 35), (36, 47), (48, 60)]
gizi_umur = []
for a, b in GROUPS:
    sub = df[df["Umur (bulan)"].between(a, b)]
    gizi_umur.append(
        {
            "label": f"{a}-{b} bulan",
            "total": int(len(sub)),
            "counts": {k: int((sub["Status Gizi"] == k).sum()) for k in GIZI_ORDER},
        }
    )

# histogram tinggi per status gizi (bins 5 cm)
bins = list(range(35, 131, 5))
bin_labels = [f"{bins[i]}-{bins[i+1]-1}" for i in range(len(bins) - 1)]
histogram_tinggi = []
for i in range(len(bins) - 1):
    lo, hi = bins[i], bins[i + 1] - 1
    sub = df[df["Tinggi Badan (cm)"].between(lo, hi)]
    histogram_tinggi.append(
        {
            "label": bin_labels[i],
            "counts": {k: int((sub["Status Gizi"] == k).sum()) for k in GIZI_ORDER},
        }
    )

# ---------------------------------------------------------------------------
# hasil evaluasi model — dari laporan skripsi (data uji 24.200 balita)
# ---------------------------------------------------------------------------
model_hasil = {
    "uji": 24200,
    "metode": "GridSearchCV + cross-validation, 80:20 split",
    "label": GIZI_LABEL,
    "models": [
        {
            "nama": "Random Forest",
            "accuracy": 99.90,
            "precision": 1.00,
            "recall": 1.00,
            "f1": 1.00,
            "auc": 1.00,
        },
        {
            "nama": "Gradient Boosting",
            "accuracy": 96.10,
            "precision": 0.96,
            "recall": 0.93,
            "f1": 0.94,
            "auc": 1.00,
        },
        {
            "nama": "AdaBoost",
            "accuracy": 63.34,
            "precision": 0.67,
            "recall": 0.41,
            "f1": 0.40,
            "auc": 0.85,
        },
        {
            "nama": "Bagging (KNN)",
            "accuracy": 99.73,
            "precision": 1.00,
            "recall": 1.00,
            "f1": 1.00,
            "auc": 1.00,
        },
        {
            "nama": "Stacking",
            "accuracy": 99.92,
            "precision": 1.00,
            "recall": 1.00,
            "f1": 1.00,
            "auc": 1.00,
        },
    ],
}

# ---------------------------------------------------------------------------
# simpan
# ---------------------------------------------------------------------------
(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")
(OUT / "per_bulan.json").write_text(json.dumps(rows, ensure_ascii=False, indent=1), "utf-8")
(OUT / "gizi_umur.json").write_text(json.dumps(gizi_umur, ensure_ascii=False, indent=1), "utf-8")
(OUT / "histogram_tinggi.json").write_text(json.dumps(histogram_tinggi, ensure_ascii=False, indent=1), "utf-8")
(OUT / "model_hasil.json").write_text(json.dumps(model_hasil, ensure_ascii=False, indent=1), "utf-8")

print("OK: total balita =", total)
print("OK: distribusi gizi =", summary["distribusiGizi"])
print("OK: per_bulan =", len(rows), "baris")
print("OK: gizi_umur =", len(gizi_umur), "kelompok")
print("OK: histogram_tinggi =", len(histogram_tinggi), "bin")
print("OK: model_hasil =", len(model_hasil["models"]), "model")