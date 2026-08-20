"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import kabupatenData from "@/lib/kesehatan/kabupaten.json";
import provinsiData from "@/lib/kesehatan/provinsi.json";
import klasterData from "@/lib/kesehatan/klaster.json";
import summaryData from "@/lib/kesehatan/summary.json";
import { ChartCard } from "./ChartCard";
import { KLASTER_WARNA, KLASTER_URUTAN } from "@/lib/kesehatan/types";
import type { Kabupaten, KlasterProfil, Provinsi, Summary } from "@/lib/kesehatan/types";

const kabupaten = kabupatenData as unknown as Kabupaten[];
const provinsi = provinsiData as unknown as Provinsi[];
const klaster = klasterData as unknown as KlasterProfil[];
const summary = summaryData as unknown as Summary;

const AKSEN = {
  utama: "#0ea5e9",
  hijau: "#10b981",
  amber: "#f59e0b",
  merah: "#ef4444",
  toska: "#0d9488",
  ungu: "#7c3aed",
  teks: "#0d3b66",
  grid: "rgba(13, 59, 102, 0.08)",
};

const fmt = (n: number, digit = 1) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });
const pct = (n: number) => `${Math.round(n * 100)}%`;
const short = (s: string, n = 18) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

export default function KesehatanPage() {
  const [prov, setProv] = useState("");
  const [klasterFilter, setKlasterFilter] = useState("");
  const [cari, setCari] = useState("");
  const [limit, setLimit] = useState(15);

  const filtered = useMemo(
    () =>
      kabupaten.filter(
        (d) =>
          (!prov || d.provinsi === prov) &&
          (!klasterFilter || d.klaster === klasterFilter)
      ),
    [prov, klasterFilter]
  );

  const daftarProvinsi = useMemo(
    () => provinsi.map((p) => p.provinsi).sort((a, b) => a.localeCompare(b, "id")),
    []
  );

  const ranking = useMemo(() => {
    const arr = [...filtered].sort((a, b) => b.indeks - a.indeks);
    return { top: arr.slice(0, 10), bottom: arr.slice(-10).reverse() };
  }, [filtered]);

  const provDims = useMemo(() => {
    const map = new Map<string, number[][]>();
    for (const d of filtered) {
      const cur = map.get(d.provinsi) || [];
      cur.push([d.skorTb, d.skorPenyakit, d.skorLingkungan, d.skorSdmk]);
      map.set(d.provinsi, cur);
    }
    const rows = [...map.entries()].map(([p, arr]) => {
      const avg = (i: number) => arr.reduce((s, v) => s + v[i], 0) / arr.length;
      return { p, tb: avg(0), penyakit: avg(1), lingkungan: avg(2), sdmk: avg(3) };
    });
    const sortBy = (key: "tb" | "penyakit" | "lingkungan" | "sdmk") =>
      [...rows].sort((a, b) => b[key] - a[key]).slice(0, 10);
    return {
      tb: sortBy("tb"),
      penyakit: sortBy("penyakit"),
      lingkungan: sortBy("lingkungan"),
      sdmk: sortBy("sdmk"),
    };
  }, [filtered]);

  const scatterData = useMemo(
    () => ({
      datasets: KLASTER_URUTAN.map((c) => {
        const pts = filtered
          .filter((d) => d.klaster === c)
          .map((d) => ({ x: d.pcaX, y: d.pcaY }));
        return {
          label: c,
          data: pts,
          backgroundColor: KLASTER_WARNA[c],
          pointRadius: 4,
          pointHoverRadius: 6,
        };
      }).filter((ds) => ds.data.length > 0),
    }),
    [filtered]
  );

  const klasterBar = useMemo(
    () => ({
      labels: ["TB", "Penyakit Menular", "Lingkungan", "Tenaga Kesehatan"],
      datasets: [...klaster]
        .sort((a, b) => b.meanIndeks - a.meanIndeks)
        .map((c) => ({
          label: c.nama,
          data: [c.profil.tb, c.profil.penyakit, c.profil.lingkungan, c.profil.sdmk],
          backgroundColor: KLASTER_WARNA[c.nama] || AKSEN.utama,
          borderRadius: 5,
        })),
    }),
    []
  );

  const dimChart = (rows: { p: string; v: number }[], color: string) => ({
    labels: rows.map((r) => short(r.p, 14)),
    datasets: [
      {
        data: rows.map((r) => Math.round(r.v * 10) / 10),
        backgroundColor: color,
        borderRadius: 5,
        barThickness: 16,
      },
    ],
  });

  const tabel = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return filtered
      .filter(
        (d) =>
          !q ||
          d.kabupaten.toLowerCase().includes(q) ||
          d.provinsi.toLowerCase().includes(q)
      )
      .sort((a, b) => b.indeks - a.indeks);
  }, [filtered, cari]);

  const nilaiKlaster = (d: Kabupaten) => KLASTER_WARNA[d.klaster] || "#94a3b8";

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="ksh-nav">
        <div className="ksh-nav-inner">
          <div className="ksh-brand">
            <i className="fas fa-heart-pulse" />
            <div>
              <strong>Profil Kesehatan Indonesia</strong>
              <span>Data Kabupaten/Kota 2023</span>
            </div>
          </div>
          <div className="ksh-nav-links">
            <a href="#kpi">Ringkasan</a>
            <a href="#peringkat">Peringkat</a>
            <a href="#dimensi">Dimensi</a>
            <a href="#klaster">Klaster</a>
            <a href="#tabel">Data</a>
            <Link href="/" className="ksh-btn-ghost">
              <i className="fas fa-arrow-left" /> Kembali ke Portfolio
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="ksh-hero">
        <div className="ksh-hero-inner">
          <span className="ksh-chip">
            <i className="fas fa-database" /> {summary.sumber}
          </span>
          <h1>
            Dashboard Profil Kesehatan <span>Kabupaten/Kota Indonesia</span>
          </h1>
          <p>
            Analisis data kesehatan 514 kabupaten/kota dari 38 provinsi: beban penyakit,
            sanitasi &amp; lingkungan, serta kepadatan tenaga kesehatan — dirangkum dalam
            satu indeks kesehatan dan dikelompokkan lewat <em>unsupervised clustering</em>.
          </p>
          <div className="ksh-hero-meta">
            <span>
              <i className="fas fa-map-marker-alt" /> {fmt(summary.jumlahKab)} kabupaten/kota
            </span>
            <span>
              <i className="fas fa-flag" /> {fmt(summary.jumlahProv)} provinsi
            </span>
            <span>
              <i className="fas fa-shapes" /> {summary.kKlaster} klaster risiko
            </span>
            <span>
              <i className="fas fa-calendar" /> Tahun {summary.tahun}
            </span>
          </div>
        </div>
      </header>

      <main className="ksh-main">
        {/* ===== KPI ===== */}
        <section id="kpi" className="ksh-section">
          <div className="ksh-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Ringkasan Nasional
            </h2>
            <p>Indeks Kesehatan gabungan dari 4 dimensi (0–100, makin tinggi makin sehat).</p>
          </div>
          <div className="ksh-kpi-grid">
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon hijau">
                <i className="fas fa-arrow-trend-up" />
              </div>
              <div>
                <span className="ksh-kpi-label">Indeks Tertinggi</span>
                <strong>{summary.indeksTertinggi.kabupaten}</strong>
                <small>
                  {fmt(summary.indeksTertinggi.indeks)} · {summary.indeksTertinggi.provinsi}
                </small>
              </div>
            </div>
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon merah">
                <i className="fas fa-arrow-trend-down" />
              </div>
              <div>
                <span className="ksh-kpi-label">Indeks Terendah</span>
                <strong>{summary.indeksTerendah.kabupaten}</strong>
                <small>
                  {fmt(summary.indeksTerendah.indeks)} · {summary.indeksTerendah.provinsi}
                </small>
              </div>
            </div>
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon biru">
                <i className="fas fa-circle-half-stroke" />
              </div>
              <div>
                <span className="ksh-kpi-label">Median Indeks Nasional</span>
                <strong>{fmt(summary.medianIndeks)}</strong>
                <small>setengah daerah di bawah angka ini</small>
              </div>
            </div>
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon toska">
                <i className="fas fa-user-doctor" />
              </div>
              <div>
                <span className="ksh-kpi-label">Median Dokter / 100rb</span>
                <strong>{fmt(summary.medianDokter)}</strong>
                <small>rasio dokter umum + spesialis</small>
              </div>
            </div>
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon ungu">
                <i className="fas fa-lungs" />
              </div>
              <div>
                <span className="ksh-kpi-label">Median CNR TB / 100rb</span>
                <strong>{fmt(summary.medianCnrTb)}</strong>
                <small>notifikasi kasus tuberkulosis</small>
              </div>
            </div>
            <div className="ksh-kpi">
              <div className="ksh-kpi-icon emas">
                <i className="fas fa-shapes" />
              </div>
              <div>
                <span className="ksh-kpi-label">Validasi Model</span>
                <strong>{fmt(summary.silhouette, 2)}</strong>
                <small>skor silhouette klaster (k={summary.kKlaster})</small>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FILTER ===== */}
        <section className="ksh-section ksh-filter">
          <div className="ksh-filter-row">
            <div className="ksh-field">
              <label htmlFor="prov">Provinsi</label>
              <select
                id="prov"
                value={prov}
                onChange={(e) => setProv(e.target.value)}
              >
                <option value="">Semua Provinsi ({fmt(summary.jumlahProv)})</option>
                {daftarProvinsi.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="ksh-field ksh-field-chips">
              <label>Klaster Risiko</label>
              <div className="ksh-chips">
                <button
                  className={!klasterFilter ? "is-active" : ""}
                  onClick={() => setKlasterFilter("")}
                >
                  Semua
                </button>
                {KLASTER_URUTAN.filter((c) => kabupaten.some((d) => d.klaster === c)).map(
                  (c) => (
                    <button
                      key={c}
                      className={klasterFilter === c ? "is-active" : ""}
                      style={
                        klasterFilter === c
                          ? { background: KLASTER_WARNA[c], borderColor: KLASTER_WARNA[c] }
                          : {}
                      }
                      onClick={() => setKlasterFilter(c)}
                    >
                      <i className="fas fa-circle" style={{ color: KLASTER_WARNA[c] }} /> {c}
                    </button>
                  )
                )}
              </div>
            </div>
            <div className="ksh-filter-info">
              <i className="fas fa-filter" />
              Menampilkan <strong>{fmt(filtered.length)}</strong> kabupaten/kota
              {(prov || klasterFilter) && (
                <button className="ksh-link" onClick={() => { setProv(""); setKlasterFilter(""); }}>
                  reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ===== PERINGKAT ===== */}
        <section id="peringkat" className="ksh-section">
          <div className="ksh-section-head">
            <h2>
              <i className="fas fa-ranking-star" /> Peringkat Indeks Kesehatan
            </h2>
            <p>
              Sepuluh kabupaten/kota terbaik dan terendah berdasarkan skor indeks dalam
              cakupan filter saat ini.
            </p>
          </div>
          <div className="ksh-grid-2">
            <ChartCard
              title="Top 10 — Indeks Tertinggi"
              subtitle="Skor 0–100, makin tinggi makin sehat"
              icon="fa-medal"
              type="bar"
              height={360}
              data={{
                labels: ranking.top.map((d) => short(d.kabupaten, 16)),
                datasets: [
                  {
                    label: "Indeks",
                    data: ranking.top.map((d) => Math.round(d.indeks * 10) / 10),
                    backgroundColor: AKSEN.hijau,
                    borderRadius: 6,
                    barThickness: 15,
                  },
                ],
              }}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <ChartCard
              title="Bottom 10 — Indeks Terendah"
              subtitle="Prioritas utama intervensi kesehatan"
              icon="fa-triangle-exclamation"
              type="bar"
              height={360}
              data={{
                labels: ranking.bottom.map((d) => short(d.kabupaten, 16)),
                datasets: [
                  {
                    label: "Indeks",
                    data: ranking.bottom.map((d) => Math.round(d.indeks * 10) / 10),
                    backgroundColor: AKSEN.merah,
                    borderRadius: 6,
                    barThickness: 15,
                  },
                ],
              }}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
          </div>
        </section>

        {/* ===== DIMENSI ===== */}
        <section id="dimensi" className="ksh-section">
          <div className="ksh-section-head">
            <h2>
              <i className="fas fa-table-cells-large" /> Empat Dimensi Kesehatan
            </h2>
            <p>
              Skor rata-rata dimensi per provinsi (Top 10) berdasarkan data kabupaten/kota
              dalam cakupan filter.
            </p>
          </div>
          <div className="ksh-grid-4">
            <ChartCard
              title="Beban & Penanganan TB"
              subtitle="Skor TB (CNR, treatment coverage, kasus anak)"
              icon="fa-lungs"
              type="bar"
              height={280}
              data={dimChart(provDims.tb.map((r) => ({ p: r.p, v: r.tb })), AKSEN.utama)}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <ChartCard
              title="Pengendalian Malaria"
              subtitle="Skor malaria (API per 1.000 penduduk)"
              icon="fa-bug"
              type="bar"
              height={280}
              data={dimChart(provDims.penyakit.map((r) => ({ p: r.p, v: r.penyakit })), AKSEN.hijau)}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <ChartCard
              title="Sanitasi & Lingkungan"
              subtitle="Skor air minum, sanitasi, STBM, pengawasan pangan"
              icon="fa-droplet"
              type="bar"
              height={280}
              data={dimChart(provDims.lingkungan.map((r) => ({ p: r.p, v: r.lingkungan })), AKSEN.toska)}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <ChartCard
              title="Tenaga Kesehatan"
              subtitle="Skor dokter, perawat, bidan per 100.000 penduduk"
              icon="fa-user-doctor"
              type="bar"
              height={280}
              data={dimChart(provDims.sdmk.map((r) => ({ p: r.p, v: r.sdmk })), AKSEN.ungu)}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
          </div>
        </section>

        {/* ===== KLASTER ===== */}
        <section id="klaster" className="ksh-section">
          <div className="ksh-section-head">
            <h2>
              <i className="fas fa-layer-group" /> Segmentasi Daerah dengan Clustering
            </h2>
            <p>
              Kabupaten/kota dikelompokkan dengan <strong>KMeans</strong> (k={summary.kKlaster}{" "}
              klaster, silhouette {fmt(summary.silhouette, 2)}) berdasarkan 11 indikator yang
              telah distandarisasi. Titik di bawah diproyeksikan ke ruang 2D dengan PCA.
            </p>
          </div>

          <ChartCard
            title="Sebaran Klaster Risiko (Proyeksi PCA)"
            subtitle="Setiap titik = satu kabupaten/kota"
            icon="fa-chart-scatter"
            type="scatter"
            height={420}
            data={scatterData}
            options={{
              plugins: {
                legend: {
                  labels: {
                    color: AKSEN.teks,
                    usePointStyle: true,
                    padding: 16,
                    font: { family: "'Segoe UI', sans-serif", size: 12 },
                  },
                },
              },
              scales: {
                x: { ...axis, title: { display: true, text: "Komponen Utama 1", color: AKSEN.teks } },
                y: { ...axis, title: { display: true, text: "Komponen Utama 2", color: AKSEN.teks } },
              },
            }}
          />

          <div className="ksh-grid-2" style={{ marginTop: 24 }}>
            <ChartCard
              title="Profil Dimensi per Klaster"
              subtitle="Skor rata-rata dimensi (0–100) tiap klaster risiko"
              icon="fa-chart-column"
              type="bar"
              height={340}
              data={klasterBar}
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
                  x: { ...axis },
                  y: { ...axis, max: 100 },
                },
              }}
            />
            <div className="ksh-klaster-list">
              {[...klaster]
                .sort((a, b) => b.meanIndeks - a.meanIndeks)
                .map((c) => (
                  <div key={c.nama} className="ksh-klaster-item">
                    <span
                      className="ksh-dot"
                      style={{ background: KLASTER_WARNA[c.nama] || "#94a3b8" }}
                    />
                    <div className="ksh-klaster-body">
                      <div className="ksh-klaster-head">
                        <strong>{c.nama}</strong>
                        <span>
                          {fmt(c.jumlah)} daerah · indeks {fmt(c.meanIndeks)}
                        </span>
                      </div>
                      <p>{c.rekomendasi}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* ===== TABEL ===== */}
        <section id="tabel" className="ksh-section">
          <div className="ksh-section-head ksh-section-head-row">
            <div>
              <h2>
                <i className="fas fa-table-list" /> Data Kabupaten/Kota
              </h2>
              <p>
                Klik header untuk membandingkan indikator kunci. Gunakan filter di atas untuk
                mempersempit cakupan.
              </p>
            </div>
            <div className="ksh-field ksh-field-inline">
              <input
                type="search"
                placeholder="Cari kabupaten/kota atau provinsi…"
                value={cari}
                onChange={(e) => setCari(e.target.value)}
              />
            </div>
          </div>

          <div className="ksh-table-wrap">
            <table className="ksh-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Kabupaten/Kota</th>
                  <th>Provinsi</th>
                  <th>Indeks</th>
                  <th>Klaster</th>
                  <th>CNR TB <small>/100rb</small></th>
                  <th>Dokter <small>/100rb</small></th>
                  <th>Sanitasi</th>
                  <th>API Malaria</th>
                </tr>
              </thead>
              <tbody>
                {tabel.slice(0, limit).map((d, i) => (
                  <tr key={d.kode}>
                    <td>{i + 1}</td>
                    <td className="ksh-strong">{d.kabupaten}</td>
                    <td>{d.provinsi}</td>
                    <td>
                      <span className="ksh-badge" style={{ background: nilaiKlaster(d) }}>
                        {fmt(d.indeks)}
                      </span>
                    </td>
                    <td>
                      <span className="ksh-dot-text">
                        <i className="fas fa-circle" style={{ color: nilaiKlaster(d) }} />{" "}
                        {d.klaster}
                      </span>
                    </td>
                    <td>{fmt(d.cnrTb)}</td>
                    <td>{fmt(d.dokter)}</td>
                    <td>{pct(d.sanitasi)}</td>
                    <td>{fmt(d.apiMalaria)}</td>
                  </tr>
                ))}
                {tabel.length === 0 && (
                  <tr>
                    <td colSpan={9} className="ksh-empty">
                      Tidak ada data yang cocok dengan filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {tabel.length > limit && (
            <button className="ksh-btn-more" onClick={() => setLimit((v) => v + 20)}>
              <i className="fas fa-plus" /> Tampilkan lebih banyak ({fmt(tabel.length - limit)} tersisa)
            </button>
          )}
        </section>

        {/* ===== METODOLOGI ===== */}
        <section className="ksh-section">
          <div className="ksh-note">
            <h3>
              <i className="fas fa-flask" /> Metodologi Singkat
            </h3>
            <ul>
              <li>
                <strong>Data:</strong> {summary.sumber}. Empat sheet digunakan: TB, PTVZ
                (malaria), Kesehatan Lingkungan, dan SDMK.
              </li>
              <li>
                <strong>Pembersihan:</strong> baris agregat & baris indeks kolom dibuang;
                kolom kosong diimputasi dengan median; indikator dihitung ulang sebagai rasio.
              </li>
              <li>
                <strong>Indeks (0–100):</strong> tiap indikator dinormalisasi min-max dengan
                arah yang benar (lebih tinggi = lebih sehat), dirata-ratakan per dimensi, lalu
                ke empat dimensi.
              </li>
              <li>
                <strong>Klaster:</strong> KMeans pada 11 indikator terstandarisasi (k={summary.kKlaster}
                , silhouette {fmt(summary.silhouette, 2)}); proyeksi 2D menggunakan PCA.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="ksh-footer">
        <div>
          <i className="fas fa-heart-pulse" /> Dashboard Profil Kesehatan Kabupaten/Kota
          Indonesia {summary.tahun} — {summary.sumber}.
        </div>
        </footer>
    </>
  );
}
