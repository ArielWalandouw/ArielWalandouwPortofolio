"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import summaryData from "@/lib/kredit-bi/summary.json";
import distribusiData from "@/lib/kredit-bi/distribusi.json";
import sqlData from "@/lib/kredit-bi/sql.json";
import { ChartCard } from "./ChartCard";
import { KATEGORI_WARNA } from "@/lib/kredit-bi/types";
import type {
  DistribusiKreditBi,
  SqlKreditBi,
  SummaryKreditBi,
} from "@/lib/kredit-bi/types";

const summary = summaryData as unknown as SummaryKreditBi;
const distribusi = distribusiData as unknown as DistribusiKreditBi;
const sql = sqlData as unknown as SqlKreditBi;

const AKSEN = {
  biru: "#2563eb",
  toska: "#0d9488",
  emas: "#f59e0b",
  ungu: "#7c3aed",
  merah: "#ef4444",
  hijau: "#059669",
  teks: "#12343b",
  grid: "rgba(18, 52, 59, 0.08)",
};

const fmt = (n: number, digit = 0) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });
const pct = (n: number) => `${fmt(n, 2)}%`;

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

export default function KreditBiPage() {
  const [sqlIdx, setSqlIdx] = useState(0);

  const defaultRateData = useMemo(
    () => ({
      labels: distribusi.umur.map((d) => d.label),
      datasets: [
        {
          label: "Default rate (%)",
          data: distribusi.umur.map((d) => d.defaultRate),
          backgroundColor: AKSEN.merah,
          borderRadius: 6,
          barThickness: 34,
        },
        {
          label: "Jumlah nasabah (ribu)",
          data: distribusi.umur.map((d) => d.total / 1000),
          backgroundColor: "rgba(37, 99, 235, 0.35)",
          borderRadius: 6,
          barThickness: 34,
          yAxisID: "y2",
        },
      ],
    }),
    []
  );

  const chartData = (rows: { label: string; defaultRate: number }[]) => ({
    labels: rows.map((r) => r.label),
    datasets: [
      {
        label: "Default rate (%)",
        data: rows.map((r) => r.defaultRate),
        backgroundColor: AKSEN.ungu,
        borderRadius: 6,
        barThickness: 34,
      },
    ],
  });

  const pastDueData = useMemo(
    () => ({
      labels: distribusi.pastDue30.map((d) => d.label),
      datasets: [
        {
          label: "Telat 30–59 hari",
          data: distribusi.pastDue30.map((d) => d.defaultRate),
          backgroundColor: AKSEN.toska,
          borderRadius: 6,
          barThickness: 22,
        },
        {
          label: "Telat ≥90 hari",
          data: distribusi.pastDue90.map((d) => d.defaultRate),
          backgroundColor: AKSEN.merah,
          borderRadius: 6,
          barThickness: 22,
        },
      ],
    }),
    []
  );

  const pieData = useMemo(
    () => ({
      labels: ["Lancar", "Default"],
      datasets: [
        {
          data: [summary.baik, summary.buruk],
          backgroundColor: [AKSEN.hijau, AKSEN.merah],
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    }),
    []
  );

  const segments = [
    {
      key: "revolving" as const,
      title: "Utilisasi Revolving",
      icon: "fa-credit-card",
      desc: "Rasio penggunaan limit kartu kredit",
    },
    {
      key: "pendapatan" as const,
      title: "Pendapatan Bulanan",
      icon: "fa-money-bill-trend-up",
      desc: "Rentang pendapatan bulanan nasabah",
    },
    {
      key: "tanggungan" as const,
      title: "Jumlah Tanggungan",
      icon: "fa-people-group",
      desc: "Jumlah tanggungan keluarga",
    },
  ];

  return (
    <>
      <nav className="kbi-nav">
        <div className="kbi-nav-inner">
          <div className="kbi-brand">
            <i className="fas fa-chart-pie" />
            <div>
              <strong>Credit Risk Analytics BI</strong>
              <span>ETL MySQL · SQL · Power BI</span>
            </div>
          </div>
          <div className="kbi-nav-links">
            <a href="#kpi">Ringkasan</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#segregasi">Segregasi</a>
            <a href="#sql">SQL</a>
            <Link href="/" className="kbi-btn-ghost">
              <i className="fas fa-arrow-left" /> Portfolio
            </Link>
          </div>
        </div>
      </nav>

      <header className="kbi-hero">
        <div className="kbi-hero-inner">
          <span className="kbi-chip">
            <i className="fas fa-database" /> {summary.sumber}
          </span>
          <h1>
            Credit Risk <span>Analytics BI</span>
          </h1>
          <p>
            Analisis risiko kredit {fmt(summary.total)} nasabah dari sudut pandang{" "}
            <strong>Business Intelligence</strong>: proses ETL CSV → MySQL, query SQL analitik,
            dan dashboard default rate per segmen demografi &amp; perilaku pembayaran.
          </p>
          <div className="kbi-hero-meta">
            <span>
              <i className="fas fa-users" /> {fmt(summary.total)} nasabah
            </span>
            <span>
              <i className="fas fa-triangle-exclamation" /> Default rate {pct(summary.defaultRate)}
            </span>
            <span>
              <i className="fas fa-database" /> MySQL &amp; Power BI
            </span>
            <span>
              <i className="fas fa-calendar" /> {summary.tahun}
            </span>
          </div>
        </div>
      </header>

      <main className="kbi-main">
        <section id="kpi" className="kbi-section">
          <div className="kbi-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Ringkasan Portfolio Kredit
            </h2>
            <p>Distribusi nasabah lancar vs default dari dataset Give Me Some Credit (FICO).</p>
          </div>
          <div className="kbi-kpi-grid">
            <div className="kbi-kpi">
              <div className="kbi-kpi-icon biru">
                <i className="fas fa-users" />
              </div>
              <div>
                <span className="kbi-kpi-label">Total Nasabah</span>
                <strong>{fmt(summary.total)}</strong>
                <small>portfolio kredit anonim</small>
              </div>
            </div>
            <div className="kbi-kpi">
              <div className="kbi-kpi-icon hijau">
                <i className="fas fa-check-circle" />
              </div>
              <div>
                <span className="kbi-kpi-label">Lancar</span>
                <strong>{fmt(summary.baik)}</strong>
                <small>{pct((summary.baik / summary.total) * 100)} dari total</small>
              </div>
            </div>
            <div className="kbi-kpi">
              <div className="kbi-kpi-icon merah">
                <i className="fas fa-circle-exclamation" />
              </div>
              <div>
                <span className="kbi-kpi-label">Default</span>
                <strong>{fmt(summary.buruk)}</strong>
                <small>tunggakan ≥ 90 hari dalam 2 tahun</small>
              </div>
            </div>
            <div className="kbi-kpi">
              <div className="kbi-kpi-icon emas">
                <i className="fas fa-percent" />
              </div>
              <div>
                <span className="kbi-kpi-label">Default Rate</span>
                <strong>{pct(summary.defaultRate)}</strong>
                <small>rasio gagal bayar keseluruhan</small>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboard" className="kbi-section">
          <div className="kbi-section-head">
            <h2>
              <i className="fas fa-chart-line" /> BI Dashboard
            </h2>
            <p>
              Proporsi default dan default rate per kelompok umur serta riwayat keterlambatan
              pembayaran.
            </p>
          </div>
          <div className="kbi-grid-2">
            <ChartCard
              title="Proporsi Nasabah Lancar vs Default"
              subtitle="Keseluruhan portfolio"
              icon="fa-chart-pie"
              type="doughnut"
              height={300}
              data={pieData}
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
              title="Default Rate per Kelompok Umur"
              subtitle="Biru = jumlah nasabah (ribu)"
              icon="fa-chart-column"
              type="bar"
              height={300}
              data={defaultRateData}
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
                  y: { ...axis, title: { display: true, text: "Default rate (%)", color: AKSEN.teks } },
                  y2: { ...axis, position: "right", grid: { display: false } },
                },
              }}
            />
            <ChartCard
              title="Default Rate per Riwayat Keterlambatan"
              subtitle="Semakin sering telat, semakin tinggi risiko"
              icon="fa-calendar-xmark"
              type="bar"
              height={300}
              data={pastDueData}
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
                scales: { x: axis, y: { ...axis, max: 70 } },
              }}
            />
            <div className="kbi-card">
              <div className="kbi-card-head">
                <h3>
                  <i className="fas fa-table-list" /> Default Rate per Kelompok Umur
                </h3>
                <p>Data detail dengan jumlah nasabah per kelompok.</p>
              </div>
              <div className="kbi-table-wrap" style={{ marginTop: 12 }}>
                <table className="kbi-table">
                  <thead>
                    <tr>
                      <th>Kelompok</th>
                      <th>Nasabah</th>
                      <th>Default Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {distribusi.umur.map((d) => (
                      <tr key={d.label}>
                        <td className="kbi-strong">{d.label}</td>
                        <td>{fmt(d.total)}</td>
                        <td>
                          <span className="kbi-badge">{pct(d.defaultRate)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section id="segregasi" className="kbi-section">
          <div className="kbi-section-head">
            <h2>
              <i className="fas fa-shapes" /> Segregasi Risiko
            </h2>
            <p>
              Default rate per segmen — utilisasi kartu kredit, pendapatan, dan jumlah tanggungan.
            </p>
          </div>
          <div className="kbi-grid-3">
            {segments.map((s) => (
              <ChartCard
                key={s.key}
                title={s.title}
                subtitle={s.desc}
                icon={s.icon}
                type="bar"
                height={280}
                data={chartData(distribusi[s.key])}
                options={{
                  plugins: { legend: { display: false } },
                  scales: { x: axis, y: { ...axis, max: Math.max(...distribusi[s.key].map((d) => d.defaultRate)) + 5 } },
                }}
              />
            ))}
          </div>
          <div className="kbi-grid-2" style={{ marginTop: 20 }}>
            <ChartCard
              title="Default Rate per Rasio Hutang"
              subtitle="Debt ratio (hutang / pendapatan)"
              icon="fa-scale-balanced"
              type="bar"
              height={280}
              data={chartData(distribusi.debtRatio)}
              options={{
                plugins: { legend: { display: false } },
                scales: { x: axis, y: { ...axis, max: 15 } },
              }}
            />
            <div className="kbi-card">
              <div className="kbi-card-head">
                <h3>
                  <i className="fas fa-list" /> Rangkuman Segregasi
                </h3>
                <p>Segmen berisiko tinggi yang perlu perhatian.</p>
              </div>
              <div className="kbi-table-wrap" style={{ marginTop: 12 }}>
                <table className="kbi-table">
                  <thead>
                    <tr>
                      <th>Segmen</th>
                      <th>Default Rate</th>
                      <th>Kategori</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="kbi-strong">Utilisasi 60–100%</td>
                      <td>{pct(distribusi.revolving[3].defaultRate)}</td>
                      <td>Risiko Tinggi</td>
                    </tr>
                    <tr>
                      <td className="kbi-strong">Telat ≥90 hari 3x+</td>
                      <td>{pct(distribusi.pastDue90[3].defaultRate)}</td>
                      <td>Risiko Sangat Tinggi</td>
                    </tr>
                    <tr>
                      <td className="kbi-strong">Telat 30–59 hari 3x+</td>
                      <td>{pct(distribusi.pastDue30[3].defaultRate)}</td>
                      <td>Risiko Tinggi</td>
                    </tr>
                    <tr>
                      <td className="kbi-strong">Umur 18–25</td>
                      <td>{pct(distribusi.umur[0].defaultRate)}</td>
                      <td>Perlu Pemantauan</td>
                    </tr>
                    <tr>
                      <td className="kbi-strong">Tanggungan 4 orang</td>
                      <td>{pct(distribusi.tanggungan[4].defaultRate)}</td>
                      <td>Risiko Sedang-Tinggi</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section id="sql" className="kbi-section">
          <div className="kbi-section-head">
            <h2>
              <i className="fas fa-code" /> ETL &amp; Query SQL MySQL
            </h2>
            <p>
              Proses pemuatan data CSV ke tabel MySQL, lalu query analitik untuk dashboard di atas.
            </p>
          </div>
          <div className="kbi-sql">
            <div className="kbi-sql-block">
              <h4>
                <i className="fas fa-download" /> ETL — Load CSV ke MySQL
              </h4>
              <pre>
                <code>{sql.etl}</code>
              </pre>
            </div>
          </div>
          <div className="kbi-sql" style={{ marginTop: 16 }}>
            <div className="kbi-sql-tabs">
              {sql.queries.map((q, i) => (
                <button
                  key={q.judul}
                  className={i === sqlIdx ? "is-active" : ""}
                  onClick={() => setSqlIdx(i)}
                >
                  {q.judul}
                </button>
              ))}
            </div>
            <pre className="kbi-sql-block-code">
              <code>{sql.queries[sqlIdx].sql}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="kbi-footer">
        <div>
          <i className="fas fa-chart-pie" /> Credit Risk Analytics BI — {summary.sumber}.
        </div>
      </footer>
    </>
  );
}