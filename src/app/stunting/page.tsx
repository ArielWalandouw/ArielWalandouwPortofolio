"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import summaryData from "@/lib/stunting/summary.json";
import perBulanData from "@/lib/stunting/per_bulan.json";
import giziUmurData from "@/lib/stunting/gizi_umur.json";
import histogramTinggiData from "@/lib/stunting/histogram_tinggi.json";
import modelHasilData from "@/lib/stunting/model_hasil.json";
import { ChartCard } from "./ChartCard";
import { GIZI_META, GIZI_ORDER } from "@/lib/stunting/types";
import { klasifikasiStunting, fmtZ } from "@/lib/stunting/zscore";
import type {
  GiziUmur,
  HistogramTinggi,
  ModelHasil,
  PerBulan,
  Summary,
} from "@/lib/stunting/types";
import type { HasilKlasifikasi } from "@/lib/stunting/zscore";

const summary = summaryData as unknown as Summary;
const perBulan = perBulanData as unknown as PerBulan[];
const giziUmur = giziUmurData as unknown as GiziUmur[];
const histogramTinggi = histogramTinggiData as unknown as HistogramTinggi[];
const modelHasil = modelHasilData as unknown as ModelHasil;

const PDF_SKRIPSI = "/Project/Model/Laporan_Skripsi_Ariel_Walandouw.pdf";

const AKSEN = {
  hijau: "#10b981",
  toska: "#0d9488",
  emerald: "#047857",
  emas: "#f59e0b",
  merah: "#ef4444",
  biru: "#0ea5e9",
  teks: "#064e3b",
  grid: "rgba(6, 78, 59, 0.08)",
};

const fmt = (n: number, digit = 0) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });

const IkonKategori: Record<string, string> = {
  "severely stunted": "fa-triangle-exclamation",
  stunted: "fa-circle-exclamation",
  normal: "fa-check",
  tinggi: "fa-arrow-trend-up",
};

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

const posZ = (z: number) => {
  const p = ((Math.max(-4, Math.min(4, z)) + 4) / 8) * 100;
  return Math.max(2, Math.min(98, p));
};

export default function StuntingPage() {
  const [umur, setUmur] = useState(24);
  const [jk, setJk] = useState<"laki-laki" | "perempuan">("laki-laki");
  const [tinggi, setTinggi] = useState("");
  const [hasil, setHasil] = useState<HasilKlasifikasi | null>(null);
  const [error, setError] = useState("");

  const stuntingCount =
    summary.distribusiGizi["severely stunted"] + summary.distribusiGizi.stunted;
  const stuntingPct = (stuntingCount / summary.total) * 100;

  const prediksi = () => {
    setError("");
    const t = parseFloat(tinggi.replace(",", "."));
    if (isNaN(t) || t <= 0 || t > 200) {
      setError("Masukkan tinggi badan yang valid (dalam cm).");
      setHasil(null);
      return;
    }
    setHasil(klasifikasiStunting(jk, umur, t));
  };

  const doughnutData = useMemo(
    () => ({
      labels: GIZI_ORDER.map((k) => GIZI_META[k].label.split(" (")[0]),
      datasets: [
        {
          data: GIZI_ORDER.map((k) => summary.distribusiGizi[k]),
          backgroundColor: GIZI_ORDER.map((k) => GIZI_META[k].warna),
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    }),
    []
  );

  const prevalensiData = useMemo(
    () => ({
      labels: giziUmur.map((g) => g.label),
      datasets: [
        {
          label: "Prevalensi stunting (%)",
          data: giziUmur.map((g) => {
            const st = g.counts["severely stunted"] + g.counts.stunted;
            return Math.round((st / g.total) * 1000) / 10;
          }),
          backgroundColor: AKSEN.emas,
          borderRadius: 6,
          barThickness: 42,
        },
      ],
    }),
    []
  );

  const garisTinggi = useMemo(
    () => ({
      labels: perBulan.map((p) => p.bulan),
      datasets: [
        {
          label: "Laki-laki",
          data: perBulan.map((p) => p.meanTinggiLaki),
          borderColor: AKSEN.biru,
          backgroundColor: AKSEN.biru,
          tension: 0.3,
          pointRadius: 1,
          borderWidth: 2,
        },
        {
          label: "Perempuan",
          data: perBulan.map((p) => p.meanTinggiPerempuan),
          borderColor: AKSEN.emas,
          backgroundColor: AKSEN.emas,
          tension: 0.3,
          pointRadius: 1,
          borderWidth: 2,
        },
      ],
    }),
    []
  );

  const histogramData = useMemo(
    () => ({
      labels: histogramTinggi.map((h) => h.label),
      datasets: GIZI_ORDER.map((k) => ({
        label: GIZI_META[k].label.split(" (")[0],
        data: histogramTinggi.map((h) => h.counts[k]),
        backgroundColor: GIZI_META[k].warna,
        borderRadius: 2,
      })),
    }),
    []
  );

  const modelAccData = useMemo(
    () => ({
      labels: modelHasil.models.map((m) => m.nama),
      datasets: [
        {
          label: "Akurasi (%)",
          data: modelHasil.models.map((m) => m.accuracy),
          backgroundColor: modelHasil.models.map((m) =>
            m.accuracy >= 99 ? AKSEN.hijau : m.accuracy > 95 ? AKSEN.toska : AKSEN.emas
          ),
          borderRadius: 6,
          barThickness: 42,
        },
      ],
    }),
    []
  );

  const modelTerbaik = [...modelHasil.models].sort((a, b) => b.accuracy - a.accuracy)[0];

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="stn-nav">
        <div className="stn-nav-inner">
          <div className="stn-brand">
            <i className="fas fa-child-reaching" />
            <div>
              <strong>Klasifikasi Resiko Stunting</strong>
              <span>Skripsi · Ensemble Learning · Unsrat 2025</span>
            </div>
          </div>
          <div className="stn-nav-links">
            <a href="#prediksi">Prediksi</a>
            <a href="#data">Data</a>
            <a href="#model">Model</a>
            <a href="#metodologi">Metodologi</a>
            <a href={PDF_SKRIPSI} target="_blank" rel="noopener noreferrer">
              <i className="fas fa-file-pdf" /> Laporan
            </a>
            <Link href="/" className="stn-btn-ghost">
              <i className="fas fa-arrow-left" /> Portfolio
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="stn-hero">
        <div className="stn-hero-inner">
          <span className="stn-chip">
            <i className="fas fa-graduation-cap" /> Penelitian Skripsi · Teknik Informatika Unsrat
          </span>
          <h1>
            Klasifikasi Resiko Stunting pada Anak di Indonesia{" "}
            <span>Menggunakan Ensemble Learning</span>
          </h1>
          <p>
            Prediksi status gizi balita (tinggi badan menurut umur) menggunakan <em>ensemble
            learning</em> — Random Forest, Gradient Boosting, AdaBoost, Bagging, dan Stacking —
            berbasis data antropometri 120.999 balita. Demo ini menerapkan metode
            <em> z-score</em> standar WHO/Permenkes untuk klasifikasi, dengan hasil evaluasi model
            dari laporan skripsi.
          </p>
          <div className="stn-hero-meta">
            <span>
              <i className="fas fa-baby" /> {fmt(summary.total)} balita
            </span>
            <span>
              <i className="fas fa-shapes" /> {summary.kelas} kelas status gizi
            </span>
            <span>
              <i className="fas fa-layer-group" /> 5 model ensemble
            </span>
            <span>
              <i className="fas fa-ruler" /> Umur {summary.umurMin}–{summary.umurMax} bulan
            </span>
            <span>
              <i className="fas fa-calendar" /> Tahun {summary.tahun}
            </span>
          </div>
        </div>
      </header>

      <main className="stn-main">
        {/* ===== KPI ===== */}
        <section className="stn-section">
          <div className="stn-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Ringkasan Dataset
            </h2>
            <p>
              {summary.sumber}. Mayoritas balita berstatus gizi normal, namun prevalensi stunting
              masih signifikan.
            </p>
          </div>
          <div className="stn-kpi-grid">
            <div className="stn-kpi">
              <div className="stn-kpi-icon toska">
                <i className="fas fa-baby" />
              </div>
              <div>
                <span className="stn-kpi-label">Total Balita</span>
                <strong>{fmt(summary.total)}</strong>
                <small>
                  laki-laki {fmt(summary.laki)} · perempuan {fmt(summary.perempuan)}
                </small>
              </div>
            </div>
            <div className="stn-kpi">
              <div className="stn-kpi-icon merah">
                <i className="fas fa-triangle-exclamation" />
              </div>
              <div>
                <span className="stn-kpi-label">Balita Stunting</span>
                <strong>{fmt(stuntingCount)}</strong>
                <small>{fmt(stuntingPct, 1)}% dari total (pendek + sangat pendek)</small>
              </div>
            </div>
            <div className="stn-kpi">
              <div className="stn-kpi-icon hijau">
                <i className="fas fa-heart-pulse" />
              </div>
              <div>
                <span className="stn-kpi-label">Status Normal</span>
                <strong>{fmt(summary.distribusiGizi.normal)}</strong>
                <small>balita dengan pertumbuhan sesuai standar</small>
              </div>
            </div>
            <div className="stn-kpi">
              <div className="stn-kpi-icon biru">
                <i className="fas fa-arrow-trend-up" />
              </div>
              <div>
                <span className="stn-kpi-label">Kategori Tinggi</span>
                <strong>{fmt(summary.distribusiGizi.tinggi)}</strong>
                <small>tinggi badan di atas +1 SD standar</small>
              </div>
            </div>
            <div className="stn-kpi">
              <div className="stn-kpi-icon emas">
                <i className="fas fa-trophy" />
              </div>
              <div>
                <span className="stn-kpi-label">Model Terbaik</span>
                <strong>{modelTerbaik.nama}</strong>
                <small>akurasi {fmt(modelTerbaik.accuracy, 2)}% pada data uji</small>
              </div>
            </div>
            <div className="stn-kpi">
              <div className="stn-kpi-icon hijau">
                <i className="fas fa-file-pdf" />
              </div>
              <div>
                <span className="stn-kpi-label">Laporan Lengkap</span>
                <strong>
                  <a href={PDF_SKRIPSI} target="_blank" rel="noopener noreferrer">
                    Unduh PDF
                  </a>
                </strong>
                <small>Laporan Skripsi Ariel Walandouw</small>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PREDIKSI ===== */}
        <section id="prediksi" className="stn-section">
          <div className="stn-section-head">
            <h2>
              <i className="fas fa-stethoscope" /> Cek Status Gizi Balita
            </h2>
            <p>
              Masukkan umur, jenis kelamin, dan tinggi badan. Sistem menghitung{" "}
              <strong>z-score TB/U</strong> terhadap standar WHO lalu mengklasifikasikan sesuai{" "}
              <strong>Permenkes No. 2 Tahun 2020</strong>.
            </p>
          </div>
          <div className="stn-grid-2">
            <div className="stn-card">
              <div className="stn-card-head">
                <h3>
                  <i className="fas fa-clipboard-list" /> Data Balita
                </h3>
                <p>Parameter yang sama dengan aplikasi prediksi pada skripsi.</p>
              </div>
              <div className="stn-form" style={{ marginTop: 16 }}>
                <div className="stn-field">
                  <label htmlFor="umur">Umur (bulan)</label>
                  <div className="stn-range-row">
                    <input
                      id="umur"
                      type="range"
                      min={0}
                      max={60}
                      value={umur}
                      onChange={(e) => setUmur(Number(e.target.value))}
                    />
                    <span className="stn-range-val">{umur} bln</span>
                  </div>
                </div>
                <div className="stn-field">
                  <label>Jenis Kelamin</label>
                  <div className="stn-seg">
                    {(["laki-laki", "perempuan"] as const).map((k) => (
                      <button
                        key={k}
                        className={jk === k ? "is-active" : ""}
                        onClick={() => setJk(k)}
                      >
                        {k === "laki-laki" ? "Laki-laki" : "Perempuan"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="stn-field">
                  <label htmlFor="tinggi">Tinggi Badan (cm)</label>
                  <input
                    id="tinggi"
                    type="number"
                    inputMode="decimal"
                    min={30}
                    max={200}
                    step={0.1}
                    placeholder="contoh: 87.5"
                    value={tinggi}
                    onChange={(e) => setTinggi(e.target.value)}
                  />
                </div>
                {error && (
                  <p style={{ color: AKSEN.merah, fontSize: "0.85rem", margin: "0 0 12px" }}>
                    <i className="fas fa-circle-exclamation" /> {error}
                  </p>
                )}
                <button className="stn-btn-primary" onClick={prediksi}>
                  <i className="fas fa-vial-virus" /> Prediksi Status Gizi
                </button>
              </div>
            </div>

            <div className="stn-card">
              <div className="stn-card-head">
                <h3>
                  <i className="fas fa-flask-vial" /> Hasil Klasifikasi
                </h3>
                <p>Z-score = (tinggi − median) / SD, dibandingkan dengan standar WHO.</p>
              </div>
              {hasil ? (
                <div className="stn-result">
                  <div
                    className="stn-result-head"
                    style={{ background: `${hasil.warna}14`, borderColor: `${hasil.warna}55` }}
                  >
                    <span
                      className="stn-result-icon"
                      style={{ background: hasil.warna }}
                    >
                      <i className={`fas ${IkonKategori[hasil.kategori]}`} />
                    </span>
                    <div>
                      <strong style={{ color: hasil.warna }}>{hasil.label}</strong>
                      <span>
                        Kategori berdasarkan rentang z-score {hasil.rentang}
                      </span>
                    </div>
                  </div>

                  <div className="stn-z-info">
                    <div className="stn-z-item">
                      <label>Z-Score TB/U</label>
                      <strong>{fmtZ(hasil.z)}</strong>
                    </div>
                    <div className="stn-z-item">
                      <label>Median Referensi</label>
                      <strong>{fmt(hasil.median, 1)} cm</strong>
                    </div>
                    <div className="stn-z-item">
                      <label>SD Referensi</label>
                      <strong>{fmt(hasil.sd, 2)}</strong>
                    </div>
                  </div>

                  <div>
                    <div
                      className="stn-zbar"
                      style={{
                        background: `linear-gradient(90deg, ${AKSEN.merah} 0%, ${AKSEN.merah} 12.5%, ${AKSEN.emas} 12.5%, ${AKSEN.emas} 25%, ${AKSEN.hijau} 25%, ${AKSEN.hijau} 87.5%, ${AKSEN.biru} 87.5%, ${AKSEN.biru} 100%)`,
                      }}
                    >
                      <span className="stn-zbar-pin" style={{ left: `${posZ(hasil.z)}%` }} />
                    </div>
                    <div className="stn-zbar-marks">
                      <span>−4 SD</span>
                      <span>−3 SD</span>
                      <span>−2 SD</span>
                      <span>0</span>
                      <span>+1 SD</span>
                      <span>+4 SD</span>
                    </div>
                  </div>

                  <p className="stn-saran">
                    <i className="fas fa-circle-info" /> {hasil.saran}
                  </p>
                </div>
              ) : (
                <div className="stn-result-empty">
                  <div>
                    <i className="fas fa-seedling" />
                    <p>Isi data balita lalu tekan tombol prediksi.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ===== DATA ===== */}
        <section id="data" className="stn-section">
          <div className="stn-section-head">
            <h2>
              <i className="fas fa-chart-pie" /> Eksplorasi Dataset
            </h2>
            <p>
              Distribusi status gizi, prevalensi stunting per kelompok umur, kurva pertumbuhan
              rata-rata, dan sebaran tinggi badan dari {fmt(summary.total)} balita.
            </p>
          </div>
          <div className="stn-grid-2">
            <ChartCard
              title="Distribusi Status Gizi"
              subtitle="Jumlah balita per kategori (sebelum pemetaan label)"
              icon="fa-chart-pie"
              type="doughnut"
              height={300}
              data={doughnutData}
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
              title="Prevalensi Stunting per Kelompok Umur"
              subtitle="Persentase balita pendek + sangat pendek per rentang umur"
              icon="fa-chart-column"
              type="bar"
              height={300}
              data={prevalensiData}
              options={{
                plugins: { legend: { display: false } },
                scales: { x: axis, y: { ...axis, max: 60, title: { display: true, text: "%", color: AKSEN.teks } } },
              }}
            />
            <ChartCard
              title="Kurva Rata-rata Tinggi Badan per Umur"
              subtitle="Mean tinggi badan per bulan, dibandingkan laki-laki & perempuan"
              icon="fa-chart-line"
              type="line"
              height={300}
              data={garisTinggi}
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
                  x: { ...axis, title: { display: true, text: "Umur (bulan)", color: AKSEN.teks } },
                  y: { ...axis, title: { display: true, text: "Tinggi (cm)", color: AKSEN.teks } },
                },
              }}
            />
            <ChartCard
              title="Sebaran Tinggi Badan per Status Gizi"
              subtitle="Histogram tinggi badan (bin 5 cm) diwarnai menurut kategori"
              icon="fa-chart-bar"
              type="bar"
              height={300}
              data={histogramData}
              options={{
                plugins: {
                  legend: {
                    labels: {
                      color: AKSEN.teks,
                      usePointStyle: true,
                      font: { family: "'Segoe UI', sans-serif", size: 11 },
                    },
                  },
                },
                scales: {
                  x: { ...axis, stacked: true, title: { display: true, text: "Tinggi (cm)", color: AKSEN.teks } },
                  y: { ...axis, stacked: true, title: { display: true, text: "Jumlah", color: AKSEN.teks } },
                },
              }}
            />
          </div>
        </section>

        {/* ===== MODEL ===== */}
        <section id="model" className="stn-section">
          <div className="stn-section-head">
            <h2>
              <i className="fas fa-layer-group" /> Evaluasi Model Ensemble
            </h2>
            <p>
              Hasil pelatihan 5 model pada {fmt(modelHasil.uji)} data uji (split 80:20) dengan
              GridSearchCV &amp; cross-validation — bersumber dari laporan skripsi.
            </p>
          </div>
          <div className="stn-grid-2">
            <ChartCard
              title="Perbandingan Akurasi Model"
              subtitle="Random Forest, Bagging, dan Stacking unggul di atas 99%"
              icon="fa-ranking-star"
              type="bar"
              height={320}
              data={modelAccData}
              options={{
                indexAxis: "y",
                plugins: { legend: { display: false } },
                scales: { x: { ...axis, max: 100 }, y: axis },
              }}
            />
            <div className="stn-card">
              <div className="stn-card-head">
                <h3>
                  <i className="fas fa-table-list" /> Metrik Evaluasi per Model
                </h3>
                <p>precision, recall, dan F1-score dalam rata-rata makro.</p>
              </div>
              <div className="stn-table-wrap" style={{ marginTop: 14 }}>
                <table className="stn-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Akurasi</th>
                      <th>Precision</th>
                      <th>Recall</th>
                      <th>F1</th>
                      <th>ROC-AUC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelHasil.models.map((m) => (
                      <tr key={m.nama} className={m.nama === modelTerbaik.nama ? "stn-best" : ""}>
                        <td className="stn-strong">{m.nama}</td>
                        <td>
                          <span className="stn-badge" style={{ background: m.accuracy >= 99 ? AKSEN.hijau : AKSEN.toska }}>
                            {fmt(m.accuracy, 2)}%
                          </span>
                        </td>
                        <td>{fmt(m.precision, 2)}</td>
                        <td>{fmt(m.recall, 2)}</td>
                        <td>{fmt(m.f1, 2)}</td>
                        <td>{fmt(m.auc, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--stn-tinta-muda)", marginTop: 12 }}>
                <i className="fas fa-circle-info" /> Model dengan akurasi 100% pada kelas tertentu
                berisiko overfit; Stacking (99,92%) dan Random Forest (99,90%) dipilih sebagai
                model terbaik pada skripsi.
              </p>
            </div>
          </div>
        </section>

        {/* ===== METODOLOGI ===== */}
        <section id="metodologi" className="stn-section">
          <div className="stn-section-head">
            <h2>
              <i className="fas fa-flask" /> Metodologi Singkat
            </h2>
            <p>Alur penelitian skripsi dari preprocessing hingga evaluasi model.</p>
          </div>
          <div className="stn-grid-2">
            <div className="stn-note">
              <h3>
                <i className="fas fa-ruler-vertical" /> Klasifikasi Z-Score (Standar WHO/Permenkes)
              </h3>
              <p className="stn-formula">z = (TB − median) / SD</p>
              <ul>
                <li>
                  <strong>z &lt; −3</strong> → Sangat Pendek (severely stunted)
                </li>
                <li>
                  <strong>−3 ≤ z &lt; −2</strong> → Pendek (stunted)
                </li>
                <li>
                  <strong>−2 ≤ z ≤ +1</strong> → Normal
                </li>
                <li>
                  <strong>z &gt; +1</strong> → Tinggi
                </li>
              </ul>
              <p style={{ marginTop: 10, fontSize: "0.88rem" }}>
                Median &amp; SD bersumber dari <em>WHO Child Growth Standards 2006</em> per umur
                (0–60 bulan) dan jenis kelamin. Batas sesuai Permenkes No. 2 Tahun 2020.
              </p>
            </div>
            <div className="stn-note">
              <h3>
                <i className="fas fa-gears" /> Preprocessing &amp; Perancangan Model
              </h3>
              <ul>
                <li>
                  <strong>Data:</strong> {summary.sumber}; status gizi divalidasi ulang berdasarkan
                  Permenkes No. 2/2020.
                </li>
                <li>
                  <strong>Encoding:</strong> jenis kelamin (laki-laki=1, perempuan=0) &amp; label
                  status gizi (0–3); <strong>scaling:</strong> StandardScaler / MinMaxScaler.
                </li>
                <li>
                  <strong>Split:</strong> 80% latih / 20% uji ({fmt(modelHasil.uji)} data uji),
                  random_state=42.
                </li>
                <li>
                  <strong>Model:</strong> Random Forest (100 pohon, class_weight balanced),
                  Gradient Boosting (150 est, lr 0.1, depth 3), AdaBoost (100 stump), Bagging
                  (KNN k=5, 100 est), Stacking (RF+GB+Ada+Bagging-KNN, meta Logistic Regression,
                  cv=5).
                </li>
                <li>
                  <strong>Evaluasi:</strong> accuracy, precision, recall, F1-score, kurva ROC,
                  confusion matrix.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="stn-footer">
        <div>
          <i className="fas fa-child-reaching" /> Klasifikasi Resiko Stunting pada Anak di
          Indonesia Menggunakan Ensemble Learning. {summary.sumber}.
        </div>
        </footer>
    </>
  );
}