import json
from pathlib import Path

import numpy as np
import pandas as pd

SRC = Path(r"D:\Web Portofolio\public\Project\dataset\cs-training.csv")
OUT = Path(r"D:\Web Portofolio\src\lib\kredit-bi")
OUT.mkdir(parents=True, exist_ok=True)


def r(v, nd=2):
    if isinstance(v, (float, np.floating)):
        return round(float(v), nd)
    if isinstance(v, (np.integer,)):
        return int(v)
    return v


def pct(x):
    return round(float(x) * 100, 2)


df = pd.read_csv(SRC)
df = df.drop(columns=["Unnamed: 0"])
df.columns = [c.strip() for c in df.columns]

TARGET = "SeriousDlqin2yrs"
df[TARGET] = pd.to_numeric(df[TARGET], errors="coerce")

for c in ["MonthlyIncome", "NumberOfDependents"]:
    df[c] = df[c].fillna(df[c].median())

df["RevolvingUtilizationOfUnsecuredLines"] = df[
    "RevolvingUtilizationOfUnsecuredLines"
].clip(upper=1.0)
df["age"] = df["age"].clip(lower=18, upper=110)
df["MonthlyIncome"] = df["MonthlyIncome"].clip(upper=df["MonthlyIncome"].quantile(0.99))

total = int(len(df))
dist = df[TARGET].value_counts()
default_rate = float(dist.get(1, 0) / total)

summary = {
    "total": total,
    "kelas": 2,
    "baik": int(dist.get(0, 0)),
    "buruk": int(dist.get(1, 0)),
    "defaultRate": pct(default_rate),
    "sumber": "Kaggle — Give Me Some Credit (FICO). Data kredit anonim 150.000 nasabah",
    "tahun": "2025",
    "metode": "ETL CSV → MySQL → analisis BI: pembersihan, imputasi median, klasterisasi umur/pendapatan, lalu agregasi SQL-style untuk dashboard.",
}


def bucket_rate(series, bins, labels):
    cut = pd.cut(series, bins=bins, labels=labels, right=True, include_lowest=True)
    g = df.groupby(cut, observed=True)[TARGET]
    return [
        {
            "label": lab,
            "total": int(g.size().get(lab, 0)),
            "defaultRate": pct(g.mean().get(lab, 0)),
        }
        for lab in labels
    ]


distribusi = {}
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
distribusi["tanggungan"] = bucket_rate(
    df["NumberOfDependents"],
    bins=[-1, 0, 1, 2, 3, 4, np.inf],
    labels=["0", "1", "2", "3", "4", "5+"],
)
distribusi["pastDue30"] = bucket_rate(
    df["NumberOfTime30-59DaysPastDueNotWorse"],
    bins=[-1, 0, 1, 2, np.inf],
    labels=["0x", "1x", "2x", "3x+"],
)
distribusi["pastDue90"] = bucket_rate(
    df["NumberOfTimes90DaysLate"],
    bins=[-1, 0, 1, 2, np.inf],
    labels=["0x", "1x", "2x", "3x+"],
)
distribusi["debtRatio"] = bucket_rate(
    df["DebtRatio"],
    bins=[-1, 0.2, 0.4, 0.6, 0.8, np.inf],
    labels=["<0.2", "0.2–0.4", "0.4–0.6", "0.6–0.8", ">0.8"],
)

# ---------------------------------------------------------------------------
# Contoh SQL (ETL & analitik)
# ---------------------------------------------------------------------------
sql = {
    "etl": (
        "CREATE TABLE credit_data (\n"
        "  id INT PRIMARY KEY AUTO_INCREMENT,\n"
        "  serious_dlq_2yrs TINYINT,\n"
        "  revolving_utilization DECIMAL(10,4),\n"
        "  age INT,\n"
        "  num_time_30_59_past_due INT,\n"
        "  debt_ratio DECIMAL(12,6),\n"
        "  monthly_income DECIMAL(12,2),\n"
        "  num_open_credit_lines INT,\n"
        "  num_times_90_days_late INT,\n"
        "  num_real_estate_loans INT,\n"
        "  num_time_60_89_past_due INT,\n"
        "  num_dependents INT\n"
        ");\n\n"
        "LOAD DATA LOCAL INFILE 'cs-training.csv'\n"
        "INTO TABLE credit_data\n"
        "FIELDS TERMINATED BY ','\n"
        "IGNORE 1 ROWS;"
    ),
    "queries": [
        {
            "judul": "Default rate per kelompok umur",
            "sql": (
                "SELECT\n"
                "  CASE\n"
                "    WHEN age BETWEEN 18 AND 25 THEN '18-25'\n"
                "    WHEN age BETWEEN 26 AND 35 THEN '26-35'\n"
                "    WHEN age BETWEEN 36 AND 45 THEN '36-45'\n"
                "    WHEN age BETWEEN 46 AND 55 THEN '46-55'\n"
                "    WHEN age BETWEEN 56 AND 65 THEN '56-65'\n"
                "    ELSE '66+'\n"
                "  END AS group_umur,\n"
                "  COUNT(*) AS total,\n"
                "  ROUND(AVG(serious_dlq_2yrs) * 100, 2) AS default_rate_pct\n"
                "FROM credit_data\n"
                "GROUP BY group_umur\n"
                "ORDER BY default_rate_pct DESC;"
            ),
        },
        {
            "judul": "Default rate per rentang pendapatan",
            "sql": (
                "SELECT\n"
                "  CASE\n"
                "    WHEN monthly_income < 2000 THEN '< 2rb'\n"
                "    WHEN monthly_income < 4000 THEN '2-4rb'\n"
                "    WHEN monthly_income < 6000 THEN '4-6rb'\n"
                "    WHEN monthly_income < 8000 THEN '6-8rb'\n"
                "    WHEN monthly_income < 12000 THEN '8-12rb'\n"
                "    ELSE '> 12rb'\n"
                "  END AS grup_pendapatan,\n"
                "  COUNT(*) AS total,\n"
                "  ROUND(AVG(serious_dlq_2yrs) * 100, 2) AS default_rate_pct\n"
                "FROM credit_data\n"
                "GROUP BY grup_pendapatan\n"
                "ORDER BY default_rate_pct DESC;"
            ),
        },
        {
            "judul": "Nasabah berisiko tinggi (riwayat telat ≥90 hari)",
            "sql": (
                "SELECT age, monthly_income, num_times_90_days_late,\n"
                "       serious_dlq_2yrs\n"
                "FROM credit_data\n"
                "WHERE num_times_90_days_late >= 1\n"
                "  AND serious_dlq_2yrs = 1\n"
                "ORDER BY num_times_90_days_late DESC\n"
                "LIMIT 10;"
            ),
        },
    ],
}

(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")
(OUT / "distribusi.json").write_text(json.dumps(distribusi, ensure_ascii=False, indent=1), "utf-8")
(OUT / "sql.json").write_text(json.dumps(sql, ensure_ascii=False, indent=1), "utf-8")

print("OK: total =", total, "| default =", dist.to_dict())
print("OK: default rate =", summary["defaultRate"], "%")
print("OK: umur =", [(b["label"], b["defaultRate"]) for b in distribusi["umur"]])
print("OK: JSON tersimpan ke", OUT)