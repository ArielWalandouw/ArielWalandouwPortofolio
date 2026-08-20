import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    precision_score,
    recall_score,
    roc_auc_score,
    roc_curve,
)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

SRC = Path(r"D:\Web Portofolio\public\Project\dataset\cs-training.csv")
OUT = Path(r"D:\Web Portofolio\src\lib\kredit")
OUT.mkdir(parents=True, exist_ok=True)

RNG = 42


def r(v, nd=4):
    if isinstance(v, (float, np.floating)):
        return round(float(v), nd)
    if isinstance(v, (np.integer,)):
        return int(v)
    return v


def pct(x):
    return round(float(x) * 100, 2)


def sigmoid(x):
    return 1 / (1 + np.exp(-x))


# ---------------------------------------------------------------------------
# 1. Muat & bersihkan
# ---------------------------------------------------------------------------
df = pd.read_csv(SRC)
df = df.drop(columns=["Unnamed: 0"])
df.columns = [c.strip() for c in df.columns]

TARGET = "SeriousDlqin2yrs"
FEATURES = [
    "RevolvingUtilizationOfUnsecuredLines",
    "age",
    "NumberOfTime30-59DaysPastDueNotWorse",
    "DebtRatio",
    "MonthlyIncome",
    "NumberOfOpenCreditLinesAndLoans",
    "NumberOfTimes90DaysLate",
    "NumberRealEstateLoansOrLines",
    "NumberOfTime60-89DaysPastDueNotWorse",
    "NumberOfDependents",
]

# imputasi median
for c in ["MonthlyIncome", "NumberOfDependents"]:
    df[c] = df[c].fillna(df[c].median())

# outlier / data error
df["RevolvingUtilizationOfUnsecuredLines"] = df[
    "RevolvingUtilizationOfUnsecuredLines"
].clip(upper=1.0)
df["age"] = df["age"].clip(lower=18, upper=110)
df["MonthlyIncome"] = df["MonthlyIncome"].clip(upper=df["MonthlyIncome"].quantile(0.99))

X = df[FEATURES]
y = df[TARGET]

total = int(len(df))
dist = y.value_counts()
default_rate = float(dist.get(1, 0) / total)

# ---------------------------------------------------------------------------
# 2. Split 80/20 (stratified)
# ---------------------------------------------------------------------------
Xtr, Xte, ytr, yte = train_test_split(
    X, y, test_size=0.2, random_state=RNG, stratify=y
)

# ---------------------------------------------------------------------------
# 3. Training 3 model
# ---------------------------------------------------------------------------
scaler = StandardScaler().fit(Xtr)
Xtr_s = scaler.transform(Xtr)
Xte_s = scaler.transform(Xte)

models = {
    "Logistic Regression": LogisticRegression(
        class_weight="balanced", max_iter=3000, random_state=RNG
    ),
    "Random Forest": RandomForestClassifier(
        n_estimators=150, class_weight="balanced", random_state=RNG, n_jobs=-1
    ),
    "Gradient Boosting": GradientBoostingClassifier(
        n_estimators=120, max_depth=3, random_state=RNG
    ),
}

fit_x = {
    "Random Forest": Xtr,
    "Gradient Boosting": Xtr,
}

model_list = []
roc_list = []
cm_list = []
imp_rf = None
imp_gb = None

cal_a = None
cal_b = None

for nama, model in models.items():
    if nama == "Logistic Regression":
        # Fit pada 80% data latih, sisanya untuk Platt scaling (kalibrasi sigmoid)
        fit_idx, cal_idx = train_test_split(
            np.arange(len(Xtr_s)), test_size=0.25, random_state=RNG, stratify=ytr
        )
        model.fit(Xtr_s[fit_idx], ytr.iloc[fit_idx])
        logits_cal = Xtr_s[cal_idx] @ model.coef_[0] + model.intercept_[0]
        plat = LogisticRegression().fit(logits_cal.reshape(-1, 1), ytr.iloc[cal_idx])
        cal_a = plat.coef_[0][0]
        cal_b = plat.intercept_[0]
        logits_te = Xte_s @ model.coef_[0] + model.intercept_[0]
        proba = sigmoid(cal_a * logits_te + cal_b)
        pred = (proba >= 0.5).astype(int)
    else:
        model.fit(fit_x[nama], ytr)
        Xte_i = Xte_s if nama == "Logistic Regression" else Xte
        proba = model.predict_proba(Xte_i)[:, 1]
        pred = model.predict(Xte_i)

    fpr, tpr, _ = roc_curve(yte, proba)
    idx = np.linspace(0, len(fpr) - 1, 70).astype(int)
    fpr = fpr[idx]
    tpr = tpr[idx]

    model_list.append(
        {
            "nama": nama,
            "accuracy": r(accuracy_score(yte, pred), 4),
            "precision": r(precision_score(yte, pred), 4),
            "recall": r(recall_score(yte, pred), 4),
            "f1": r(
                round(2 * precision_score(yte, pred) * recall_score(yte, pred)
                      / max(precision_score(yte, pred) + recall_score(yte, pred), 1e-9), 4)
            ),
            "auc": r(roc_auc_score(yte, proba), 4),
        }
    )
    roc_list.append(
        {"nama": nama, "fpr": [r(v) for v in fpr], "tpr": [r(v) for v in tpr]}
    )
    cm = confusion_matrix(yte, pred)
    cm_list.append(
        {
            "nama": nama,
            "tn": int(cm[0][0]),
            "fp": int(cm[0][1]),
            "fn": int(cm[1][0]),
            "tp": int(cm[1][1]),
        }
    )
    if nama == "Random Forest":
        imp_rf = model.feature_importances_
    if nama == "Gradient Boosting":
        imp_gb = model.feature_importances_

best = max(model_list, key=lambda m: m["auc"])

# feature importance (RF & GB, %) + koefisien LR (abs, standar)
lr = models["Logistic Regression"]
lr_abs = np.abs(lr.coef_[0])
rf_pct = imp_rf / imp_rf.sum() * 100
gb_pct = imp_gb / imp_gb.sum() * 100
importance = [
    {
        "fitur": f,
        "label": None,  # diisi di TS
        "rf": r(rf_pct[i], 2),
        "gb": r(gb_pct[i], 2),
        "lrAbs": r(lr_abs[i] / lr_abs.max(), 4),
        "koef": r(lr.coef_[0][i], 5),
    }
    for i, f in enumerate(FEATURES)
]

# ---------------------------------------------------------------------------
# 4. Distribusi untuk chart EDA
# ---------------------------------------------------------------------------
distribusi = {}


def bucket_rate(series, bins, labels):
    cut = pd.cut(series, bins=bins, labels=labels, right=True, include_lowest=True)
    g = df.groupby(cut, observed=True)["SeriousDlqin2yrs"]
    return [
        {
            "label": lab,
            "total": int(g.size().get(lab, 0)),
            "defaultRate": pct(g.mean().get(lab, 0)),
        }
        for lab in labels
    ]


distribusi["umur"] = bucket_rate(
    df["age"],
    bins=[17, 25, 35, 45, 55, 65, 120],
    labels=["18–25", "26–35", "36–45", "46–55", "56–65", "66+"],
)
distribusi["revolving"] = bucket_rate(
    df["RevolvingUtilizationOfUnsecuredLines"],
    bins=[-0.001, 0.1, 0.3, 0.6, 1.0],
    labels=["0–10%", "10–30%", "30–60%", "60–100%"],
)
distribusi["pendapatan"] = bucket_rate(
    df["MonthlyIncome"],
    bins=[-1, 2000, 4000, 6000, 8000, 12000, np.inf],
    labels=["< $2rb", "$2–4rb", "$4–6rb", "$6–8rb", "$8–12rb", ">$12rb"],
)
distribusi["pastDue"] = [
    {
        "nama": "30–59 hari",
        "fitur": "NumberOfTime30-59DaysPastDueNotWorse",
        "buckets": bucket_rate(
            df["NumberOfTime30-59DaysPastDueNotWorse"],
            bins=[-1, 0, 1, 2, np.inf],
            labels=["0x", "1x", "2x", "3x+"],
        ),
    },
    {
        "nama": "60–89 hari",
        "fitur": "NumberOfTime60-89DaysPastDueNotWorse",
        "buckets": bucket_rate(
            df["NumberOfTime60-89DaysPastDueNotWorse"],
            bins=[-1, 0, 1, 2, np.inf],
            labels=["0x", "1x", "2x", "3x+"],
        ),
    },
    {
        "nama": "≥90 hari",
        "fitur": "NumberOfTimes90DaysLate",
        "buckets": bucket_rate(
            df["NumberOfTimes90DaysLate"],
            bins=[-1, 0, 1, 2, np.inf],
            labels=["0x", "1x", "2x", "3x+"],
        ),
    },
]

# ---------------------------------------------------------------------------
# 5. Data demo (koefisien LR + scaler)
# ---------------------------------------------------------------------------
DEMO_META = [
    ("RevolvingUtilizationOfUnsecuredLines", "Utilisasi Limit (Revolving)", "% dari limit", 0.05, 0.0, 1),
    ("age", "Usia", "tahun", 1, 18, 110),
    ("NumberOfTime30-59DaysPastDueNotWorse", "Telat 30–59 Hari (2 th)", "kali", 1, 0, 30),
    ("DebtRatio", "Rasio Hutang / Pendapatan", "kali", 0.05, 0, 2),
    ("MonthlyIncome", "Pendapatan Bulanan", "USD", 500, 500, 25000),
    ("NumberOfOpenCreditLinesAndLoans", "Kredit / Limit Aktif", "buah", 1, 0, 40),
    ("NumberOfTimes90DaysLate", "Telat ≥90 Hari (2 th)", "kali", 1, 0, 30),
    ("NumberRealEstateLoansOrLines", "Kredit Properti (KPR)", "buah", 1, 0, 15),
    ("NumberOfTime60-89DaysPastDueNotWorse", "Telat 60–89 Hari (2 th)", "kali", 1, 0, 30),
    ("NumberOfDependents", "Jumlah Tanggungan", "orang", 1, 0, 10),
]

demo = {
    "baseRate": pct(default_rate),
    "thresholdRendah": 0.05,
    "thresholdTinggi": 0.10,
    "intercept": r(lr.intercept_[0], 5),
    "calA": r(cal_a, 6),
    "calB": r(cal_b, 6),
    "features": [],
}
mean_ = scaler.mean_
scale_ = scaler.scale_
for key, label, unit, step, lo, hi in DEMO_META:
    i = FEATURES.index(key)
    med = float(Xtr[key].median())
    demo["features"].append(
        {
            "key": key,
            "label": label,
            "unit": unit,
            "min": lo,
            "max": hi,
            "step": step,
            "default": r(med, 2),
            "mean": r(mean_[i], 6),
            "scale": r(scale_[i], 6),
            "coef": r(lr.coef_[0][i], 6),
        }
    )

# ---------------------------------------------------------------------------
# 6. Summary
# ---------------------------------------------------------------------------
summary = {
    "total": total,
    "kelas": 2,
    "baik": int(dist.get(0, 0)),
    "buruk": int(dist.get(1, 0)),
    "defaultRate": pct(default_rate),
    "jumlahFitur": len(FEATURES),
    "sumber": "Kaggle — Give Me Some Credit (FICO). Data kredit anonim 150.000 nasabah",
    "tahun": "2025",
    "split": {"train": int(len(Xtr)), "test": int(len(Xte)), "metode": "80:20 stratified"},
    "modelTerbaik": best["nama"],
    "aucTerbaik": best["auc"],
    "thresholdRendah": 0.05,
    "thresholdTinggi": 0.10,
    "imputasi": ["MonthlyIncome", "NumberOfDependents"],
    "metode": "Logistic Regression (class_weight=balanced) + Random Forest + Gradient Boosting; "
    "fitur distandarisasi; probabilitas LR dikalibrasi Platt (sigmoid) pada 20% data latih; metrik utama ROC-AUC",
}

# ---------------------------------------------------------------------------
# 7. Simpan JSON
# ---------------------------------------------------------------------------
(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")
(OUT / "model_hasil.json").write_text(
    json.dumps(
        {
            "models": model_list,
            "roc": roc_list,
            "confusion": cm_list,
            "importance": importance,
        },
        ensure_ascii=False,
        indent=1,
    ),
    "utf-8",
)
(OUT / "demo.json").write_text(json.dumps(demo, ensure_ascii=False, indent=1), "utf-8")
(OUT / "distribusi.json").write_text(
    json.dumps(distribusi, ensure_ascii=False, indent=1), "utf-8"
)

print("OK: total nasabah =", total, "| default =", dist.to_dict())
print("OK: default rate =", summary["defaultRate"], "%")
print("OK: model metrics =", {m["nama"]: m["auc"] for m in model_list})
print("OK: best =", best["nama"], best["auc"])
print("OK: distribusi umur =", [(b["label"], b["defaultRate"]) for b in distribusi["umur"]])
print("OK: JSON tersimpan ke", OUT)