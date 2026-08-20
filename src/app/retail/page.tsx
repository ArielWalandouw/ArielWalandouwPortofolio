"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import summaryData from "@/lib/retail/summary.json";
import salesByMonthData from "@/lib/retail/sales_by_month.json";
import salesByCategoryData from "@/lib/retail/sales_by_category.json";
import salesByRegionData from "@/lib/retail/sales_by_region.json";
import salesBySegmentData from "@/lib/retail/sales_by_segment.json";
import topProductsData from "@/lib/retail/top_products.json";
import schemaData from "@/lib/retail/schema.json";
import { ChartCard } from "./ChartCard";
import { KATEGORI_WARNA, SEGMEN_WARNA } from "@/lib/retail/types";
import type {
  SalesByCategory,
  SalesByMonth,
  SalesByRegion,
  SalesBySegment,
  SchemaRetail,
  SummaryRetail,
  TopProduct,
} from "@/lib/retail/types";

const summary = summaryData as unknown as SummaryRetail;
const salesByMonth = salesByMonthData as unknown as SalesByMonth[];
const salesByCategory = salesByCategoryData as unknown as SalesByCategory[];
const salesByRegion = salesByRegionData as unknown as SalesByRegion[];
const salesBySegment = salesBySegmentData as unknown as SalesBySegment[];
const topProducts = topProductsData as unknown as TopProduct[];
const schema = schemaData as unknown as SchemaRetail;

const AKSEN = {
  biru: "#2563eb",
  ungu: "#7c3aed",
  emas: "#f59e0b",
  toska: "#0d9488",
  teks: "#1e293b",
  grid: "rgba(30, 41, 59, 0.08)",
};

const fmt = (n: number, digit = 0) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });
const rupiah = (n: number) =>
  `Rp ${n.toLocaleString("id-ID", { maximumFractionDigits: 0 })}`;

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

export default function RetailPage() {
  const [sqlIdx, setSqlIdx] = useState(0);

  const monthData = useMemo(
    () => ({
      labels: salesByMonth.map((m) => m.label),
      datasets: [
        {
          label: "Revenue",
          data: salesByMonth.map((m) => m.total),
          borderColor: AKSEN.biru,
          backgroundColor: "rgba(37, 99, 235, 0.12)",
          tension: 0.3,
          pointRadius: 2,
          fill: true,
          borderWidth: 2,
        },
        {
          label: "Jumlah Transaksi",
          data: salesByMonth.map((m) => m.trx),
          borderColor: AKSEN.emas,
          backgroundColor: "rgba(245, 158, 11, 0.1)",
          tension: 0.3,
          pointRadius: 2,
          fill: true,
          yAxisID: "y2",
          borderWidth: 2,
        },
      ],
    }),
    []
  );

  const categoryData = useMemo(
    () => ({
      labels: salesByCategory.map((c) => c.kategori),
      datasets: [
        {
          label: "Revenue",
          data: salesByCategory.map((c) => c.total),
          backgroundColor: salesByCategory.map((c) => KATEGORI_WARNA[c.kategori] ?? AKSEN.ungu),
          borderRadius: 6,
          barThickness: 34,
        },
      ],
    }),
    []
  );

  const regionData = useMemo(
    () => ({
      labels: salesByRegion.map((r) => r.region),
      datasets: [
        {
          label: "Revenue",
          data: salesByRegion.map((r) => r.total),
          backgroundColor: AKSEN.toska,
          borderRadius: 6,
          barThickness: 26,
        },
        {
          label: "Avg Order",
          data: salesByRegion.map((r) => r.avgOrder),
          backgroundColor: AKSEN.emas,
          borderRadius: 6,
          barThickness: 26,
          yAxisID: "y2",
        },
      ],
    }),
    []
  );

  const segmentData = useMemo(
    () => ({
      labels: salesBySegment.map((s) => s.segment),
      datasets: [
        {
          data: salesBySegment.map((s) => s.total),
          backgroundColor: salesBySegment.map((s) => SEGMEN_WARNA[s.segment] ?? AKSEN.ungu),
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    }),
    []
  );

  const topProdData = useMemo(
    () => ({
      labels: topProducts.map((p) => p.produk),
      datasets: [
        {
          label: "Revenue",
          data: topProducts.map((p) => p.total),
          backgroundColor: topProducts.map((p) => KATEGORI_WARNA[p.kategori] ?? AKSEN.ungu),
          borderRadius: 6,
        },
      ],
    }),
    []
  );

  return (
    <>
      <nav className="rtl-nav">
        <div className="rtl-nav-inner">
          <div className="rtl-brand">
            <i className="fas fa-warehouse" />
            <div>
              <strong>Data Warehouse Retail BI</strong>
              <span>Star Schema · MySQL · Power BI</span>
            </div>
          </div>
          <div className="rtl-nav-links">
            <a href="#kpi">Ringkasan</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#schema">Skema</a>
            <a href="#sql">SQL</a>
            <Link href="/" className="rtl-btn-ghost">
              <i className="fas fa-arrow-left" /> Portfolio
            </Link>
          </div>
        </div>
      </nav>

      <header className="rtl-hero">
        <div className="rtl-hero-inner">
          <span className="rtl-chip">
            <i className="fas fa-database" /> {summary.periode}
          </span>
          <h1>
            Data Warehouse Retail: <span>Star Schema &amp; BI Dashboard</span>
          </h1>
          <p>
            Data warehouse ritel dengan skema bintang — <strong>fact_sales</strong> terhubung ke
            dimensi customer, product, region, dan time. Proses ETL, query SQL MySQL, lalu
            visualisasi business intelligence interaktif ({fmt(summary.totalTrx)} transaksi,
            total {rupiah(summary.totalRevenue)}).
          </p>
          <div className="rtl-hero-meta">
            <span>
              <i className="fas fa-receipt" /> {fmt(summary.totalTrx)} transaksi
            </span>
            <span>
              <i className="fas fa-money-bill-trend-up" /> {rupiah(summary.totalRevenue)}
            </span>
            <span>
              <i className="fas fa-users" /> {fmt(summary.uniqueCustomer)} pelanggan
            </span>
            <span>
              <i className="fas fa-box" /> {summary.jumlahProduk} produk
            </span>
          </div>
        </div>
      </header>

      <main className="rtl-main">
        <section id="kpi" className="rtl-section">
          <div className="rtl-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Key Performance Indicators
            </h2>
            <p>Ringkasan kinerja penjualan periode {summary.periode} dari data transaksi sintetis.</p>
          </div>
          <div className="rtl-kpi-grid">
            <div className="rtl-kpi">
              <div className="rtl-kpi-icon biru">
                <i className="fas fa-money-bill-trend-up" />
              </div>
              <div>
                <span className="rtl-kpi-label">Total Revenue</span>
                <strong>{rupiah(summary.totalRevenue)}</strong>
                <small>periode {summary.periode}</small>
              </div>
            </div>
            <div className="rtl-kpi">
              <div className="rtl-kpi-icon toska">
                <i className="fas fa-receipt" />
              </div>
              <div>
                <span className="rtl-kpi-label">Transaksi</span>
                <strong>{fmt(summary.totalTrx)}</strong>
                <small>{fmt(summary.totalQty)} item terjual</small>
              </div>
            </div>
            <div className="rtl-kpi">
              <div className="rtl-kpi-icon emas">
                <i className="fas fa-cart-shopping" />
              </div>
              <div>
                <span className="rtl-kpi-label">Rata-rata Order</span>
                <strong>{rupiah(summary.avgOrder)}</strong>
                <small>nilai rata-rata per transaksi</small>
              </div>
            </div>
            <div className="rtl-kpi">
              <div className="rtl-kpi-icon ungu">
                <i className="fas fa-users" />
              </div>
              <div>
                <span className="rtl-kpi-label">Pelanggan Aktif</span>
                <strong>{fmt(summary.uniqueCustomer)}</strong>
                <small>dari {fmt(summary.jumlahCustomer)} total</small>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboard" className="rtl-section">
          <div className="rtl-section-head">
            <h2>
              <i className="fas fa-chart-line" /> BI Dashboard
            </h2>
            <p>
              Tren penjualan bulanan, kontribusi per kategori, region, segmen pelanggan, dan top
              produk — setara dashboard Power BI.
            </p>
          </div>
          <div className="rtl-grid-2">
            <ChartCard
              title="Tren Revenue & Transaksi per Bulan"
              subtitle="Revenue (kiri) dan jumlah transaksi (kanan)"
              icon="fa-chart-line"
              type="line"
              height={300}
              data={monthData}
              options={{
                plugins: {
                  legend: {
                    labels: {
                      color: AKSEN.teks,
                      usePointStyle: true,
                      font: { family: "'Segoe UI', sans-serif", size: 12 },
                    },
                  },
                },
                scales: {
                  x: axis,
                  y: axis,
                  y2: { ...axis, position: "right", grid: { display: false } },
                },
              }}
            />
            <ChartCard
              title="Revenue per Segmen Pelanggan"
              subtitle="Bronze, Silver, Gold, Platinum"
              icon="fa-user-tag"
              type="doughnut"
              height={300}
              data={segmentData}
              options={{
                plugins: {
                  legend: {
                    position: "bottom",
                    labels: {
                      color: AKSEN.teks,
                      usePointStyle: true,
                      padding: 14,
                      font: { family: "'Segoe UI', sans-serif", size: 12 },
                    },
                  },
                },
              }}
            />
            <ChartCard
              title="Revenue per Kategori"
              subtitle="Total penjualan per kategori"
              icon="fa-chart-column"
              type="bar"
              height={300}
              data={categoryData}
              options={{
                plugins: { legend: { display: false } },
                scales: { x: axis, y: { ...axis, beginAtZero: true } },
              }}
            />
            <ChartCard
              title="Revenue & Rata-rata Order per Region"
              subtitle="Kontribusi 7 region"
              icon="fa-map-location-dot"
              type="bar"
              height={300}
              data={regionData}
              options={{
                plugins: {
                  legend: {
                    labels: {
                      color: AKSEN.teks,
                      usePointStyle: true,
                      font: { family: "'Segoe UI', sans-serif", size: 12 },
                    },
                  },
                },
                scales: {
                  x: axis,
                  y: { ...axis, beginAtZero: true },
                  y2: { ...axis, position: "right", grid: { display: false } },
                },
              }}
            />
          </div>
          <div className="rtl-grid-2" style={{ marginTop: 20 }}>
            <ChartCard
              title="Top 10 Produk"
              subtitle="Produk dengan revenue tertinggi"
              icon="fa-trophy"
              type="bar"
              height={300}
              data={topProdData}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, beginAtZero: true }, y: axis },
              }}
            />
            <div className="rtl-card">
              <div className="rtl-card-head">
                <h3>
                  <i className="fas fa-list" /> Kinerja per Region
                </h3>
                <p>Revenue, transaksi, dan rata-rata order per region.</p>
              </div>
              <div className="rtl-table-wrap" style={{ marginTop: 12 }}>
                <table className="rtl-table">
                  <thead>
                    <tr>
                      <th>Region</th>
                      <th>Revenue</th>
                      <th>Transaksi</th>
                      <th>Avg Order</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesByRegion.map((r) => (
                      <tr key={r.region}>
                        <td className="rtl-strong">{r.region}</td>
                        <td>{rupiah(r.total)}</td>
                        <td>{fmt(r.trx)}</td>
                        <td>{rupiah(r.avgOrder)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section id="schema" className="rtl-section">
          <div className="rtl-section-head">
            <h2>
              <i className="fas fa-sitemap" /> Star Schema
            </h2>
            <p>
              Tabel fakta <strong>fact_sales</strong> dikelilingi 4 tabel dimensi — desain standar
              data warehouse untuk analisis multi-dimensi.
            </p>
          </div>
          <div className="rtl-schema">
            {schema.tables.map((t) => (
              <div
                key={t.nama}
                className={`rtl-schema-box ${t.tipe === "fact" ? "is-fact" : ""}`}
              >
                <h4>
                  <i className={`fas ${t.tipe === "fact" ? "fa-table" : "fa-cube"}`} />
                  {t.nama}
                </h4>
                <span className="rtl-schema-type">{t.tipe}</span>
                <ul>
                  {t.kolom.map((k) => (
                    <li key={k.nama}>
                      <code>{k.nama}</code> <em>{k.tipe}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="sql" className="rtl-section">
          <div className="rtl-section-head">
            <h2>
              <i className="fas fa-code" /> Query SQL MySQL
            </h2>
            <p>Contoh query analitik yang dijalankan di MySQL untuk menghasilkan dashboard di atas.</p>
          </div>
          <div className="rtl-sql">
            <div className="rtl-sql-tabs">
              {schema.queries.map((q, i) => (
                <button
                  key={q.judul}
                  className={i === sqlIdx ? "is-active" : ""}
                  onClick={() => setSqlIdx(i)}
                >
                  {q.judul}
                </button>
              ))}
            </div>
            <pre className="rtl-sql-block">
              <code>{schema.queries[sqlIdx].sql}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="rtl-footer">
        <div>
          <i className="fas fa-warehouse" /> Data Warehouse Retail BI — {summary.sumber}.
        </div>
      </footer>
    </>
  );
}