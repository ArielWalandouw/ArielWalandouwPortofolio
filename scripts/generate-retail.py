import json
from pathlib import Path

import numpy as np
import pandas as pd

OUT = Path(r"D:\Web Portofolio\src\lib\retail")
OUT.mkdir(parents=True, exist_ok=True)

RNG = 42
N_TRX = 40000

rng = np.random.default_rng(RNG)

# ---------------------------------------------------------------------------
# Dimensi
# ---------------------------------------------------------------------------
categories = [
    {"name": "Elektronik", "margin": 0.28},
    {"name": "Fashion", "margin": 0.22},
    {"name": "Makanan & Minuman", "margin": 0.18},
    {"name": "Kesehatan & Kecantikan", "margin": 0.30},
    {"name": "Peralatan Rumah", "margin": 0.24},
]

regions = [
    {"name": "Jakarta", "pop": 0.30},
    {"name": "Jawa Barat", "pop": 0.20},
    {"name": "Jawa Timur", "pop": 0.15},
    {"name": "Sulawesi Utara", "pop": 0.10},
    {"name": "Sumatera Utara", "pop": 0.12},
    {"name": "Kalimantan Timur", "pop": 0.08},
    {"name": "Bali", "pop": 0.05},
]

# sesuaikan proporsi
probs = [r["pop"] for r in regions]
probs = [p / sum(probs) for p in probs]

N_PRODUCT = 60
product_names = {
    "Elektronik": ["Smartphone", "Laptop", "TV LED", "Headphone", "Smartwatch", "Speaker Bluetooth", "Power Bank", "Kamera", "Printer", "Kulkas", "AC", "Kipas Angin"],
    "Fashion": ["Kaos", "Kemeja", "Celana Jeans", "Jaket", "Sepatu", "Tas", "Topi", "Hoodie", "Dress", "Gamis", "Dompet", "Kacamata"],
    "Makanan & Minuman": ["Kopi", "Teh", "Beras 5kg", "Minyak Goreng", "Gula", "Mie Instan", "Susu", "Biskuit", "Cokelat", "Keripik", "Madu", "Kecap"],
    "Kesehatan & Kecantikan": ["Vitamin C", "Sabun", "Shampo", "Pasta Gigi", "Parfum", "Skin Care", "Suplemen", "Masker", "Hand Sanitizer", "Mineral Water", "Krim", "Lipstick"],
    "Peralatan Rumah": ["Panci", "Wajan", "Piring Set", "Gelas", "Sapu", "Lampu", "Bantal", "Selimut", "Rak", "Meja", "Kursi", "Ember"],
}

product_rows = []
for cat in categories:
    names = product_names[cat["name"]]
    n = len(names)
    base = rng.uniform(2, 500, n)
    for i, nm in enumerate(names):
        product_rows.append(
            {
                "id": len(product_rows) + 1,
                "nama": nm,
                "kategori": cat["name"],
                "harga": round(float(base[i]), 2),
                "margin": cat["margin"],
            }
        )

products = pd.DataFrame(product_rows)
cat_id = {c["name"]: i for i, c in enumerate(categories)}
reg_id = {r["name"]: i for i, r in enumerate(regions)}

N_CUSTOMER = 3000
customers = pd.DataFrame(
    {
        "id": np.arange(1, N_CUSTOMER + 1),
        "nama": [f"Pelanggan {i}" for i in range(1, N_CUSTOMER + 1)],
        "kota": rng.choice([r["name"] for r in regions], size=N_CUSTOMER, p=probs),
        "usia": rng.integers(18, 70, N_CUSTOMER),
        "jenisKelamin": rng.choice(["Laki-laki", "Perempuan"], size=N_CUSTOMER),
        "segment": rng.choice(["Bronze", "Silver", "Gold", "Platinum"], size=N_CUSTOMER, p=[0.4, 0.3, 0.2, 0.1]),
    }
)

# ---------------------------------------------------------------------------
# Fakta transaksi
# ---------------------------------------------------------------------------
months = pd.date_range("2024-01-01", "2025-12-31", freq="D")
month_weights = 1 + 0.4 * np.sin(np.linspace(0, 4 * np.pi, len(months)))
month_weights += np.linspace(0, 0.2, len(months))  # tren naik
month_weights = month_weights / month_weights.sum()

trx_dates = rng.choice(months, size=N_TRX, p=month_weights)
cust_ids = rng.integers(1, N_CUSTOMER + 1, N_TRX)
prod_ids = rng.integers(1, N_PRODUCT + 1, N_TRX)
qty = rng.integers(1, 6, N_TRX)

trx = pd.DataFrame(
    {
        "id": np.arange(1, N_TRX + 1),
        "tanggal": trx_dates,
        "customerId": cust_ids,
        "produkId": prod_ids,
        "qty": qty,
    }
)
trx = trx.sort_values("tanggal").reset_index(drop=True)

merged = trx.merge(products, left_on="produkId", right_on="id", how="left")
merged = merged.rename(columns={"nama": "namaProduk"})
merged = merged.merge(customers, left_on="customerId", right_on="id", how="left")
merged["subtotal"] = merged["harga"] * merged["qty"]
merged["diskon"] = 0.0
merged.loc[merged["qty"] >= 3, "diskon"] = merged["subtotal"] * 0.05
merged.loc[merged["qty"] >= 5, "diskon"] = merged["subtotal"] * 0.10
merged["total"] = merged["subtotal"] - merged["diskon"]

# ---------------------------------------------------------------------------
# Agregat
# ---------------------------------------------------------------------------
total_revenue = float(merged["total"].sum())
total_trx = int(len(merged))
total_qty = int(merged["qty"].sum())
avg_order = float(merged["total"].mean())
unique_cust = int(merged["customerId"].nunique())

summary = {
    "totalTrx": total_trx,
    "totalRevenue": round(total_revenue, 2),
    "totalQty": total_qty,
    "avgOrder": round(avg_order, 2),
    "uniqueCustomer": unique_cust,
    "jumlahProduk": N_PRODUCT,
    "jumlahCustomer": N_CUSTOMER,
    "periode": "Jan 2024 — Des 2025",
    "sumber": "Data transaksi sintetis (demo BI) — skema bintang fact_sales",
    "metode": "Data dibangkitkan dengan generator Python (numpy) meniru pola ritel: tren musiman, diskon kuantitas, segmen pelanggan.",
}

# penjualan per bulan
sales_by_month = []
for label, g in merged.groupby(merged["tanggal"].dt.to_period("M")):
    sales_by_month.append(
        {
            "bulan": str(label),
            "label": label.strftime("%b %Y"),
            "total": round(float(g["total"].sum()), 2),
            "trx": int(len(g)),
        }
    )

# per kategori
sales_by_category = []
for name, g in merged.groupby("kategori"):
    sales_by_category.append(
        {
            "kategori": name,
            "total": round(float(g["total"].sum()), 2),
            "trx": int(len(g)),
            "qty": int(g["qty"].sum()),
            "pctRevenue": round(float(g["total"].sum() / total_revenue * 100), 2),
        }
    )
sales_by_category.sort(key=lambda x: x["total"], reverse=True)

# per region
sales_by_region = []
for name, g in merged.groupby("kota"):
    sales_by_region.append(
        {
            "region": name,
            "total": round(float(g["total"].sum()), 2),
            "trx": int(len(g)),
            "avgOrder": round(float(g["total"].mean()), 2),
            "pctRevenue": round(float(g["total"].sum() / total_revenue * 100), 2),
        }
    )
sales_by_region.sort(key=lambda x: x["total"], reverse=True)

# top produk
top_products = []
for _, g in merged.groupby("nama"):
    top_products.append(
        {
            "produk": _,
            "kategori": g["kategori"].iloc[0],
            "qty": int(g["qty"].sum()),
            "total": round(float(g["total"].sum()), 2),
            "avgUnit": round(float(g["total"].sum() / g["qty"].sum()), 2),
        }
    )
top_products.sort(key=lambda x: x["total"], reverse=True)
top_products = top_products[:10]

# segmen pelanggan
sales_by_segment = []
for name, g in merged.groupby("segment"):
    sales_by_segment.append(
        {
            "segment": name,
            "total": round(float(g["total"].sum()), 2),
            "trx": int(len(g)),
            "customer": int(g["customerId"].nunique()),
        }
    )
sales_by_segment.sort(key=lambda x: x["total"], reverse=True)

# ---------------------------------------------------------------------------
# Skema bintang + contoh SQL
# ---------------------------------------------------------------------------
schema = {
    "tables": [
        {
            "nama": "fact_sales",
            "tipe": "fact",
            "kolom": [
                {"nama": "sales_id", "tipe": "INT PK"},
                {"nama": "tanggal", "tipe": "DATE"},
                {"nama": "customer_id", "tipe": "INT FK"},
                {"nama": "product_id", "tipe": "INT FK"},
                {"nama": "region_id", "tipe": "INT FK"},
                {"nama": "qty", "tipe": "INT"},
                {"nama": "subtotal", "tipe": "DECIMAL(10,2)"},
                {"nama": "diskon", "tipe": "DECIMAL(10,2)"},
                {"nama": "total", "tipe": "DECIMAL(10,2)"},
            ],
        },
        {
            "nama": "dim_customer",
            "tipe": "dimension",
            "kolom": [
                {"nama": "customer_id", "tipe": "INT PK"},
                {"nama": "nama", "tipe": "VARCHAR(100)"},
                {"nama": "kota", "tipe": "VARCHAR(50)"},
                {"nama": "usia", "tipe": "INT"},
                {"nama": "jenis_kelamin", "tipe": "ENUM"},
                {"nama": "segment", "tipe": "VARCHAR(20)"},
            ],
        },
        {
            "nama": "dim_product",
            "tipe": "dimension",
            "kolom": [
                {"nama": "product_id", "tipe": "INT PK"},
                {"nama": "nama", "tipe": "VARCHAR(100)"},
                {"nama": "kategori", "tipe": "VARCHAR(50)"},
                {"nama": "harga", "tipe": "DECIMAL(10,2)"},
            ],
        },
        {
            "nama": "dim_region",
            "tipe": "dimension",
            "kolom": [
                {"nama": "region_id", "tipe": "INT PK"},
                {"nama": "nama", "tipe": "VARCHAR(50)"},
            ],
        },
        {
            "nama": "dim_time",
            "tipe": "dimension",
            "kolom": [
                {"nama": "time_id", "tipe": "INT PK"},
                {"nama": "tanggal", "tipe": "DATE"},
                {"nama": "bulan", "tipe": "VARCHAR(20)"},
                {"nama": "kuartal", "tipe": "INT"},
                {"nama": "tahun", "tipe": "INT"},
            ],
        },
    ],
    "queries": [
        {
            "judul": "Revenue per Bulan",
            "sql": (
                "SELECT t.bulan, ROUND(SUM(f.total), 2) AS revenue,\n"
                "       COUNT(*) AS jumlah_transaksi\n"
                "FROM fact_sales f\n"
                "JOIN dim_time t ON f.time_id = t.time_id\n"
                "GROUP BY t.bulan\n"
                "ORDER BY t.tanggal;"
            ),
        },
        {
            "judul": "Penjualan per Kategori",
            "sql": (
                "SELECT p.kategori,\n"
                "       SUM(f.qty) AS qty,\n"
                "       ROUND(SUM(f.total), 2) AS revenue\n"
                "FROM fact_sales f\n"
                "JOIN dim_product p ON f.product_id = p.product_id\n"
                "GROUP BY p.kategori\n"
                "ORDER BY revenue DESC;"
            ),
        },
        {
            "judul": "Revenue per Region & Segmen",
            "sql": (
                "SELECT r.nama AS region, c.segment,\n"
                "       ROUND(SUM(f.total), 2) AS revenue,\n"
                "       COUNT(DISTINCT c.customer_id) AS pelanggan\n"
                "FROM fact_sales f\n"
                "JOIN dim_region r ON f.region_id = r.region_id\n"
                "JOIN dim_customer c ON f.customer_id = c.customer_id\n"
                "GROUP BY r.nama, c.segment\n"
                "ORDER BY revenue DESC;"
            ),
        },
        {
            "judul": "Top 10 Produk",
            "sql": (
                "SELECT p.nama, p.kategori, SUM(f.qty) AS qty,\n"
                "       ROUND(SUM(f.total), 2) AS revenue\n"
                "FROM fact_sales f\n"
                "JOIN dim_product p ON f.product_id = p.product_id\n"
                "GROUP BY p.nama, p.kategori\n"
                "ORDER BY revenue DESC\n"
                "LIMIT 10;"
            ),
        },
        {
            "judul": "Rata-rata Nilai Transaksi per Region",
            "sql": (
                "SELECT r.nama AS region,\n"
                "       ROUND(AVG(f.total), 2) AS avg_order\n"
                "FROM fact_sales f\n"
                "JOIN dim_region r ON f.region_id = r.region_id\n"
                "GROUP BY r.nama\n"
                "ORDER BY avg_order DESC;"
            ),
        },
    ],
}

# ---------------------------------------------------------------------------
# Simpan
# ---------------------------------------------------------------------------
(OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1), "utf-8")
(OUT / "sales_by_month.json").write_text(json.dumps(sales_by_month, ensure_ascii=False, indent=1), "utf-8")
(OUT / "sales_by_category.json").write_text(json.dumps(sales_by_category, ensure_ascii=False, indent=1), "utf-8")
(OUT / "sales_by_region.json").write_text(json.dumps(sales_by_region, ensure_ascii=False, indent=1), "utf-8")
(OUT / "sales_by_segment.json").write_text(json.dumps(sales_by_segment, ensure_ascii=False, indent=1), "utf-8")
(OUT / "top_products.json").write_text(json.dumps(top_products, ensure_ascii=False, indent=1), "utf-8")
(OUT / "schema.json").write_text(json.dumps(schema, ensure_ascii=False, indent=1), "utf-8")

print("OK: transaksi =", total_trx, "| revenue =", round(total_revenue, 2))
print("OK: kategori =", len(sales_by_category), "| region =", len(sales_by_region))
print("OK: bulan =", len(sales_by_month))
print("OK: JSON tersimpan ke", OUT)