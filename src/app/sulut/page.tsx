"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import kabupatenData from "@/lib/sulut/kabupaten.json";
import summaryData from "@/lib/sulut/summary.json";
import { ChartCard } from "./ChartCard";
import { KLASTER_URUTAN, KLASTER_WARNA } from "@/lib/sulut/types";
import type { KabupatenSulut, SummarySulut } from "@/lib/sulut/types";

const kabupaten = kabupatenData as unknown as KabupatenSulut[];
const summary = summaryData as unknown as SummarySulut;

const AKSEN = {
  utama: "#0ea5e9",
  hijau: "#10b981",
  amber: "#f59e0b",
  merah: "#ef4444",
  toska: "#0d9488",
  teks: "#0d3b66",
  grid: "rgba(13, 59, 102, 0.08)",
};

const fmt = (n: number, digit = 1) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

const SQL_QUERIES = [
  {
    judul: "Indeks kesehatan per kabupaten/kota",
    sql: `SELECT kabupaten,
  ROUND(AVG(skor_tb), 1)      AS skor_tb,
  ROUND(AVG(skor_penyakit),1) AS skor_penyakit,
  ROUND(AVG(skor_lingkungan),1) AS skor_lingkungan,
  ROUND(AVG(skor_sdmk),1)     AS skor_sdmk,
  ROUND((AVG(skor_tb) + AVG(skor_penyakit) + AVG(skor_lingkungan) + AVG(skor_sdmk)) / 4, 1) AS indeks
FROM profil_kesehatan
WHERE provinsi = 'Sulawesi Utara'
GROUP BY kabupaten
ORDER BY indeks DESC;`,
  },
  {
    judul: "Distribusi klaster status kesehatan",
    sql: `SELECT klaster, COUNT(*) AS jumlah_kabupaten
FROM profil_kesehatan
WHERE provinsi = 'Sulawesi Utara'
GROUP BY klaster
ORDER BY jumlah_kabupaten DESC;`,
  },
  {
    judul: "Kepadatan tenaga kesehatan (per 100.000 penduduk)",
    sql: `SELECT kabupaten,
  ROUND(dokter / penduduk * 100000, 1)  AS dokter_per_100k,
  ROUND(perawat / penduduk * 100000, 1) AS perawat_per_100k,
  ROUND(bidan / penduduk * 100000, 1)   AS bidan_per_100k
FROM profil_kesehatan
WHERE provinsi = 'Sulawesi Utara'
ORDER BY dokter_per_100k DESC;`,
  },
];

export default function SulutPage() {
  const [klasterFilter, setKlasterFilter] = useState("");
  const [cari, setCari] = useState("");
  const [sqlIdx, setSqlIdx] = useState(0);

  const filtered = useMemo(
    () =>
      kabupaten.filter(
        (d) =>
          (!klasterFilter || d.klaster === klasterFilter) &&
          (!cari || d.kabupaten.toLowerCase().includes(cari.toLowerCase()))
      ),
    [klasterFilter, cari]
  );

  const ranking = useMemo(() => {
    const arr = [...filtered].sort((a, b) => b.indeks - a.indeks);
    return { top: arr.slice(0, 8), bottom: arr.slice(-8).reverse() };
  }, [filtered]);

  const indeksData = useMemo(
    () => ({
      labels: [...filtered]
        .sort((a, b) => b.indeks - a.indeks)
        .map((d) => d.kabupaten.replace("Kabupaten ", "").replace("Kota ", "")),
      datasets: [
        {
          label: "Indeks Kesehatan",
          data: [...filtered]
            .sort((a, b) => b.indeks - a.indeks)
            .map((d) => d.indeks),
          backgroundColor: [...filtered]
            .sort((a, b) => b.indeks - a.indeks)
            .map((d) => KLASTER_WARNA[d.klaster] ?? "#94a3b8"),
          borderRadius: 6,
          barThickness: 22,
        },
      ],
    }),
    [filtered]
  );

  const klasterData = useMemo(
    () => ({
      labels: KLASTER_URUTAN.filter((k) => summary.distribusiKlaster[k]),
      datasets: [
        {
          data: KLASTER_URUTAN.filter((k) => summary.distribusiKlaster[k]).map(
            (k) => summary.distribusiKlaster[k]
          ),
          backgroundColor: KLASTER_URUTAN.filter((k) => summary.distribusiKlaster[k]).map(
            (k) => KLASTER_WARNA[k]
          ),
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    }),
    []
  );

  const sdmkData = useMemo(
    () => ({
      labels: [...filtered].sort((a, b) => b.dokter - a.dokter).map((d) =>
        d.kabupaten.replace("Kabupaten ", "").replace("Kota ", "")
      ),
      datasets: [
        {
          label: "Dokter",
          data: [...filtered].sort((a, b) => b.dokter - a.dokter).map((d) => d.dokter),
          backgroundColor: AKSEN.utama,
          borderRadius: 4,
          barThickness: 14,
        },
        {
          label: "Perawat",
          data: [...filtered].sort((a, b) => b.dokter - a.dokter).map((d) => d.perawat),
          backgroundColor: AKSEN.hijau,
          borderRadius: 4,
          barThickness: 14,
        },
        {
          label: "Bidan",
          data: [...filtered].sort((a, b) => b.dokter - a.dokter).map((d) => d.bidan),
          backgroundColor: AKSEN.amber,
          borderRadius: 4,
          barThickness: 14,
        },
      ],
    }),
    [filtered]
  );

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="slt-nav">
        <div className="slt-nav-inner">
          <div className="slt-brand">
            <i className="fas fa-heart-pulse" />
            <div>
              <strong>Dashboard Profil Kesehatan Sulawesi Utara</strong>
              <span>MySQL · Power BI · Data Analyst</span>
            </div>
          </div>
          <div className="slt-nav-links">
            <a href="#kpi">Ringkasan</a>
            <a href="#data">Data</a>
            <a href="#ranking">Ranking</a>
            <a href="#sql">SQL</a>
            <Link href="/" className="slt-btn-ghost">
              <i className="fas fa-arrow-left" /> Portfolio
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="slt-hero">
        <div className="slt-hero-inner">
          <span className="slt-chip">
            <i className="fas fa-map-location-dot" /> Provinsi {summary.provinsi} · {summary.tahun}
          </span>
          <h1>
            Dashboard Profil Kesehatan <span>Sulawesi Utara</span>
          </h1>
          <p>
            Analisis data Profil Kesehatan Kabupaten/Kota {summary.tahun} (Kemenkes RI) untuk{" "}
            {summary.jumlahKab} kabupaten/kota di Sulawesi Utara. Indeks kesehatan gabungan dari
            TB, malaria, sanitasi &amp; lingkungan, dan tenaga kesehatan — divisualisasikan
            ala Power BI dengan dukungan query MySQL.
          </p>
          <div className="slt-hero-meta">
            <span>
              <i className="fas fa-building" /> {summary.jumlahKab} kabupaten/kota
            </span>
            <span>
              <i className="fas fa-gauge-high" /> Indeks median {fmt(summary.medianIndeks)}
            </span>
            <span>
              <i className="fas fa-trophy" /> Terbaik: {summary.indeksTertinggi.kabupaten}
            </span>
            <span>
              <i className="fas fa-database" /> Data Kemenkes RI {summary.tahun}
            </span>
          </div>
        </div>
      </header>

      <main className="slt-main">
        {/* ===== KPI ===== */}
        <section id="kpi" className="slt-section">
          <div className="slt-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Ringkasan Provinsi
            </h2>
            <p>
              Indeks kesehatan (0–100) dihitung dari skor TB, pengendalian penyakit, sanitasi
              &amp; lingkungan, dan tenaga kesehatan. Semakin tinggi, semakin sehat.
            </p>
          </div>
          <div className="slt-kpi-grid">
            <div className="slt-kpi">
              <div className="slt-kpi-icon biru">
                <i className="fas fa-building" />
              </div>
              <div>
                <span className="slt-kpi-label">Kabupaten/Kota</span>
                <strong>{summary.jumlahKab}</strong>
                <small>seluruh Sulawesi Utara</small>
              </div>
            </div>
            <div className="slt-kpi">
              <div className="slt-kpi-icon toska">
                <i className="fas fa-gauge-high" />
              </div>
              <div>
                <span className="slt-kpi-label">Indeks Median</span>
                <strong>{fmt(summary.medianIndeks)}</strong>
                <small>nilai tengah indeks kesehatan</small>
              </div>
            </div>
            <div className="slt-kpi">
              <div className="slt-kpi-icon hijau">
                <i className="fas fa-trophy" />
              </div>
              <div>
                <span className="slt-kpi-label">Indeks Tertinggi</span>
                <strong>{summary.indeksTertinggi.kabupaten}</strong>
                <small>skor {fmt(summary.indeksTertinggi.indeks)}</small>
              </div>
            </div>
            <div className="slt-kpi">
              <div className="slt-kpi-icon merah">
                <i className="fas fa-triangle-exclamation" />
              </div>
              <div>
                <span className="slt-kpi-label">Indeks Terendah</span>
                <strong>{summary.indeksTerendah.kabupaten}</strong>
                <small>perlu perhatian intervensi</small>
              </div>
            </div>
          </div>
        </section>

        {/* ===== DATA ===== */}
        <section id="data" className="slt-section">
          <div className="slt-section-head">
            <h2>
              <i className="fas fa-chart-column" /> Eksplorasi Data
            </h2>
            <p>
              Distribusi klaster status kesehatan dan perbandingan indeks per kabupaten/kota.
            </p>
          </div>
          <div className="slt-grid-2">
            <ChartCard
              title="Distribusi Klaster Kesehatan"
              subtitle="Kategori berdasarkan indeks (kuartil)"
              icon="fa-chart-pie"
              type="doughnut"
              height={300}
              data={klasterData}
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
              title="Indeks Kesehatan per Kabupaten/Kota"
              subtitle="Diurutkan dari skor tertinggi"
              icon="fa-chart-column"
              type="bar"
              height={300}
              data={indeksData}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <ChartCard
              title="Tenaga Kesehatan per 100.000 Penduduk"
              subtitle="Dokter, perawat, dan bidan per kabupaten/kota"
              icon="fa-user-doctor"
              type="bar"
              height={300}
              data={sdmkData}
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
                  x: { ...axis, stacked: true },
                  y: { ...axis, stacked: true },
                },
              }}
            />
            <div className="slt-card">
              <div className="slt-card-head">
                <h3>
                  <i className="fas fa-list" /> Peringkat Kabupaten/Kota
                </h3>
                <p>Indeks kesehatan terbaik dan yang perlu intervensi.</p>
              </div>
              <div className="slt-table-wrap" style={{ marginTop: 12 }}>
                <table className="slt-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Kabupaten/Kota</th>
                      <th>Klaster</th>
                      <th>Indeks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ranking.top.map((d, i) => (
                      <tr key={d.kode}>
                        <td className="slt-strong">{i + 1}</td>
                        <td>{d.kabupaten}</td>
                        <td>
                          <span
                            className="slt-dot"
                            style={{ background: KLASTER_WARNA[d.klaster] ?? "#94a3b8" }}
                          />
                          {d.klaster}
                        </td>
                        <td className="slt-strong">{fmt(d.indeks, 1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ===== RANKING ===== */}
        <section id="ranking" className="slt-section">
          <div className="slt-section-head">
            <h2>
              <i className="fas fa-ranking-star" /> Eksplorasi Interaktif
            </h2>
            <p>Filter klaster atau cari kabupaten/kota untuk menyaring data di atas.</p>
          </div>
          <div className="slt-filters">
            <select
              value={klasterFilter}
              onChange={(e) => setKlasterFilter(e.target.value)}
            >
              <option value="">Semua Klaster</option>
              {KLASTER_URUTAN.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Cari kabupaten/kota…"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
            />
            <span className="slt-filter-count">
              {filtered.length} kabupaten/kota
            </span>
          </div>
          <div className="slt-table-wrap">
            <table className="slt-table">
              <thead>
                <tr>
                  <th>Kabupaten/Kota</th>
                  <th>TB</th>
                  <th>Penyakit</th>
                  <th>Lingkungan</th>
                  <th>SDMK</th>
                  <th>Indeks</th>
                  <th>Klaster</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.kode}>
                    <td className="slt-strong">{d.kabupaten}</td>
                    <td>{fmt(d.skorTb, 1)}</td>
                    <td>{fmt(d.skorPenyakit, 1)}</td>
                    <td>{fmt(d.skorLingkungan, 1)}</td>
                    <td>{fmt(d.skorSdmk, 1)}</td>
                    <td className="slt-strong">{fmt(d.indeks, 1)}</td>
                    <td>
                      <span
                        className="slt-dot"
                        style={{ background: KLASTER_WARNA[d.klaster] ?? "#94a3b8" }}
                      />
                      {d.klaster}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===== SQL ===== */}
        <section id="sql" className="slt-section">
          <div className="slt-section-head">
            <h2>
              <i className="fas fa-database" /> SQL &amp; Proses BI
            </h2>
            <p>
              Query MySQL yang digunakan untuk membangun dashboard — memuat data dari tabel{" "}
              <code>profil_kesehatan</code>, agregasi per kabupaten/kota.
            </p>
          </div>
          <div className="slt-sql">
            <div className="slt-sql-tabs">
              {SQL_QUERIES.map((q, i) => (
                <button
                  key={q.judul}
                  className={i === sqlIdx ? "is-active" : ""}
                  onClick={() => setSqlIdx(i)}
                >
                  {q.judul}
                </button>
              ))}
            </div>
            <pre className="slt-sql-block">
              <code>{SQL_QUERIES[sqlIdx].sql}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="slt-footer">
        <div>
          <i className="fas fa-heart-pulse" /> Dashboard Profil Kesehatan Sulawesi Utara — {summary.sumber}.
        </div>
      </footer>
    </>
  );
}