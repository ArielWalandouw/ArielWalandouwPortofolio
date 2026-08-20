"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import summaryData from "@/lib/kredit/summary.json";
import modelHasilData from "@/lib/kredit/model_hasil.json";
import demoData from "@/lib/kredit/demo.json";
import distribusiData from "@/lib/kredit/distribusi.json";
import { ChartCard } from "./ChartCard";
import { FITUR_LABEL, MODEL_WARNA } from "@/lib/kredit/types";
import type { Demo, Distribusi, ModelHasil, Summary } from "@/lib/kredit/types";
import { prediksiRisiko } from "@/lib/kredit/predict";
import type { HasilPrediksi } from "@/lib/kredit/predict";

const summary = summaryData as unknown as Summary;
const modelHasil = modelHasilData as unknown as ModelHasil;
const demo = demoData as unknown as Demo;
const distribusi = distribusiData as unknown as Distribusi;

const AKSEN = {
  hijau: "#059669",
  toska: "#0d9488",
  biru: "#2563eb",
  ungu: "#7c3aed",
  amber: "#f59e0b",
  merah: "#ef4444",
  teks: "#12343b",
  grid: "rgba(18, 52, 59, 0.08)",
};

const fmt = (n: number, digit = 0) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: digit });
const pct = (n: number, digit = 2) => `${fmt(n, digit)}%`;

const axis = {
  grid: { color: AKSEN.grid },
  ticks: { color: AKSEN.teks, font: { family: "'Segoe UI', sans-serif", size: 11 } },
};

const METRIK_LABEL: { key: "accuracy" | "precision" | "recall" | "f1" | "auc"; label: string }[] = [
  { key: "accuracy", label: "Accuracy" },
  { key: "precision", label: "Precision" },
  { key: "recall", label: "Recall" },
  { key: "f1", label: "F1-Score" },
  { key: "auc", label: "ROC-AUC" },
];

export default function KreditPage() {
  const [nilai, setNilai] = useState<Record<string, string>>(() =>
    Object.fromEntries(demo.features.map((f) => [f.key, String(f.default)]))
  );
  const [hasil, setHasil] = useState<HasilPrediksi | null>(null);
  const [error, setError] = useState("");

  const hitung = () => {
    const parsed: Record<string, number> = {};
    for (const f of demo.features) {
      const raw = parseFloat((nilai[f.key] || "").replace(",", "."));
      if (isNaN(raw)) {
        setError(`Isi nilai yang valid untuk: ${f.label}.`);
        setHasil(null);
        return;
      }
      parsed[f.key] = Math.max(f.min, Math.min(f.max, raw));
    }
    setError("");
    setHasil(prediksiRisiko(demo, parsed));
  };

  const reset = () => {
    setNilai(Object.fromEntries(demo.features.map((f) => [f.key, String(f.default)])));
    setHasil(null);
    setError("");
  };

  const kelasChart = useMemo(
    () => ({
      labels: ["Lancar (Baik)", "Default (Macet)"],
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

  const umurChart = useMemo(
    () => ({
      labels: distribusi.umur.map((b) => b.label),
      datasets: [
        {
          label: "Default rate (%)",
          data: distribusi.umur.map((b) => b.defaultRate),
          backgroundColor: AKSEN.toska,
          borderRadius: 6,
          barThickness: 20,
        },
      ],
    }),
    []
  );

  const revolvingChart = useMemo(
    () => ({
      labels: distribusi.revolving.map((b) => b.label),
      datasets: [
        {
          label: "Default rate (%)",
          data: distribusi.revolving.map((b) => b.defaultRate),
          backgroundColor: AKSEN.biru,
          borderRadius: 6,
          barThickness: 28,
        },
      ],
    }),
    []
  );

  const pendapatanChart = useMemo(
    () => ({
      labels: distribusi.pendapatan.map((b) => b.label),
      datasets: [
        {
          label: "Default rate (%)",
          data: distribusi.pendapatan.map((b) => b.defaultRate),
          backgroundColor: AKSEN.amber,
          borderRadius: 6,
          barThickness: 24,
        },
      ],
    }),
    []
  );

  const pastDueChart = useMemo(() => {
    const labels = distribusi.pastDue[0]?.buckets.map((b) => b.label) ?? [];
    const colors = [AKSEN.biru, AKSEN.toska, AKSEN.merah];
    return {
      labels,
      datasets: distribusi.pastDue.map((s, i) => ({
        label: s.nama,
        data: s.buckets.map((b) => b.defaultRate),
        backgroundColor: colors[i % colors.length],
        borderRadius: 5,
      })),
    };
  }, []);

  const metrikChart = useMemo(
    () => ({
      labels: METRIK_LABEL.map((m) => m.label),
      datasets: modelHasil.models.map((m) => ({
        label: m.nama,
        data: METRIK_LABEL.map((x) => Math.round(m[x.key] * 1000) / 10),
        backgroundColor: MODEL_WARNA[m.nama] || AKSEN.biru,
        borderRadius: 5,
      })),
    }),
    []
  );

  const rocChart = useMemo(() => {
    const x = modelHasil.roc[0]?.fpr ?? [];
    return {
      labels: x,
      datasets: [
        {
          label: "Baseline",
          data: x,
          borderColor: "#cbd5e1",
          borderDash: [6, 6],
          pointRadius: 0,
          borderWidth: 1.5,
        },
        ...modelHasil.roc.map((r) => ({
          label: r.nama,
          data: r.tpr,
          borderColor: MODEL_WARNA[r.nama] || AKSEN.biru,
          pointRadius: 0,
          borderWidth: 2,
        })),
      ],
    };
  }, []);

  const importanceChart = useMemo(
    () => ({
      labels: modelHasil.importance.map((i) => FITUR_LABEL[i.fitur] ?? i.fitur),
      datasets: [
        {
          label: "Random Forest (%)",
          data: modelHasil.importance.map((i) => i.rf),
          backgroundColor: AKSEN.toska,
          borderRadius: 5,
          barThickness: 13,
        },
        {
          label: "Gradient Boosting (%)",
          data: modelHasil.importance.map((i) => i.gb),
          backgroundColor: AKSEN.ungu,
          borderRadius: 5,
          barThickness: 13,
        },
      ],
    }),
    []
  );

  const maxFaktor = hasil
    ? Math.max(
        1e-9,
        ...hasil.pendorong.map((f) => Math.abs(f.kontribusi)),
        ...hasil.peredam.map((f) => Math.abs(f.kontribusi))
      )
    : 1;

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="krd-nav">
        <div className="krd-nav-inner">
          <div className="krd-brand">
            <i className="fas fa-credit-card" />
            <div>
              <strong>Deteksi Risiko Kredit Macet pada Nasabah</strong>
              <span>Credit Scoring — Machine Learning</span>
            </div>
          </div>
          <div className="krd-nav-links">
            <a href="#kpi">Ringkasan</a>
            <a href="#data">Data</a>
            <a href="#model">Model</a>
            <a href="#demo">Demo</a>
            <a href="#metodologi">Metodologi</a>
            <Link href="/" className="krd-btn-ghost">
              <i className="fas fa-arrow-left" /> Kembali ke Portfolio
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="krd-hero">
        <div className="krd-hero-inner">
          <span className="krd-chip">
            <i className="fas fa-database" /> {summary.sumber}
          </span>
          <h1>
            Deteksi Risiko Kredit Macet <span>pada Nasabah</span>
          </h1>
          <p>
            Prediksi probabilitas seorang nasabah mengalami <em>default</em> (tunggakan ≥ 90
            hari dalam 2 tahun) menggunakan 3 model supervised learning: Logistic Regression,
            Random Forest, dan Gradient Boosting — dilengkapi demo interaktif berbasis
            koefisien model.
          </p>
          <div className="krd-hero-meta">
            <span>
              <i className="fas fa-users" /> {fmt(summary.total)} nasabah
            </span>
            <span>
              <i className="fas fa-triangle-exclamation" /> Default rate {pct(summary.defaultRate)}
            </span>
            <span>
              <i className="fas fa-shapes" /> {summary.jumlahFitur} fitur
            </span>
            <span>
              <i className="fas fa-chart-line" /> AUC {summary.modelTerbaik} {fmt(summary.aucTerbaik, 3)}
            </span>
          </div>
        </div>
      </header>

      <main className="krd-main">
        {/* ===== KPI ===== */}
        <section id="kpi" className="krd-section">
          <div className="krd-section-head">
            <h2>
              <i className="fas fa-gauge-high" /> Ringkasan
            </h2>
            <p>
              Dataset kredit anonim 150.000 nasabah dari kompetisi Kaggle Give Me Some Credit
              (FICO). Target: nasabah gagal bayar dalam 2 tahun.
            </p>
          </div>
          <div className="krd-kpi-grid">
            <div className="krd-kpi">
              <div className="krd-kpi-icon biru">
                <i className="fas fa-users" />
              </div>
              <div>
                <span className="krd-kpi-label">Total Nasabah</span>
                <strong>{fmt(summary.total)}</strong>
                <small>train {fmt(summary.split.train)} · test {fmt(summary.split.test)}</small>
              </div>
            </div>
            <div className="krd-kpi">
              <div className="krd-kpi-icon merah">
                <i className="fas fa-circle-exclamation" />
              </div>
              <div>
                <span className="krd-kpi-label">Default (Macet)</span>
                <strong>{fmt(summary.buruk)} nasabah</strong>
                <small>{pct(summary.defaultRate)} dari seluruh data</small>
              </div>
            </div>
            <div className="krd-kpi">
              <div className="krd-kpi-icon hijau">
                <i className="fas fa-check-circle" />
              </div>
              <div>
                <span className="krd-kpi-label">Lancar (Baik)</span>
                <strong>{fmt(summary.baik)} nasabah</strong>
                <small>kelas mayoritas ({pct(100 - summary.defaultRate, 1)})</small>
              </div>
            </div>
            <div className="krd-kpi">
              <div className="krd-kpi-icon ungu">
                <i className="fas fa-chart-line" />
              </div>
              <div>
                <span className="krd-kpi-label">Model Terbaik</span>
                <strong>{summary.modelTerbaik}</strong>
                <small>ROC-AUC {fmt(summary.aucTerbaik, 3)}</small>
              </div>
            </div>
          </div>
        </section>

        {/* ===== DATA ===== */}
        <section id="data" className="krd-section">
          <div className="krd-section-head">
            <h2>
              <i className="fas fa-chart-pie" /> Gambaran Data
            </h2>
            <p>
              Data tidak seimbang (6,7% default) — pola risiko terlihat jelas pada utilasi limit,
              riwayat keterlambatan, dan pendapatan.
            </p>
          </div>
          <div className="krd-grid-2">
            <ChartCard
              title="Distribusi Kelas"
              subtitle="Lancar vs default"
              icon="fa-chart-pie"
              type="doughnut"
              height={280}
              data={kelasChart}
              options={{ plugins: { legend: { position: "bottom" } } }}
            />
            <ChartCard
              title="Default Rate per Kelompok Usia"
              subtitle="Risiko menurun seiring usia"
              icon="fa-cake-candles"
              type="bar"
              height={280}
              data={umurChart}
              options={{ indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { ...axis }, y: axis } }}
            />
            <ChartCard
              title="Default Rate per Utilisasi Limit"
              subtitle="Semakin tinggi pemakaian limit, semakin berisiko"
              icon="fa-percent"
              type="bar"
              height={280}
              data={revolvingChart}
              options={{ plugins: { legend: { display: false } }, scales: { y: { ...axis, max: 100 } } }}
            />
            <ChartCard
              title="Default Rate per Pendapatan Bulanan"
              subtitle="Pendapatan lebih tinggi umumnya lebih aman"
              icon="fa-money-bill-trend-up"
              type="bar"
              height={280}
              data={pendapatanChart}
              options={{ plugins: { legend: { display: false } }, scales: { y: { ...axis, max: 100 } } }}
            />
            <ChartCard
              title="Default Rate per Riwayat Keterlambatan"
              subtitle="Frekuensi telat dalam 2 tahun terakhir"
              icon="fa-calendar-xmark"
              type="bar"
              height={320}
              data={pastDueChart}
              options={{ plugins: { legend: { position: "bottom" } }, scales: { y: { ...axis, max: 100 } } }}
            />
          </div>
        </section>

        {/* ===== MODEL ===== */}
        <section id="model" className="krd-section">
          <div className="krd-section-head">
            <h2>
              <i className="fas fa-brain" /> Evaluasi Model
            </h2>
            <p>
              Metrik dievaluasi pada data uji (30.000 nasabah). Dataset tidak seimbang, sehingga
              ROC-AUC menjadi metrik utama — nilai precision/recall bergantung pada ambang
              klasifikasi default (0,5).
            </p>
          </div>
          <div className="krd-grid-2">
            <ChartCard
              title="Perbandingan Metrik"
              subtitle="Nilai dalam persen (0–100)"
              icon="fa-ranking-star"
              type="bar"
              height={300}
              data={metrikChart}
              options={{ plugins: { legend: { position: "bottom" } }, scales: { y: { ...axis, max: 100 } } }}
            />
            <ChartCard
              title="Kurva ROC"
              subtitle="Trade-off true positive vs false positive"
              icon="fa-wave-square"
              type="line"
              height={300}
              data={rocChart}
              options={{
                plugins: { legend: { position: "bottom" } },
                scales: { x: { ...axis, min: 0, max: 1 }, y: { ...axis, min: 0, max: 1 } },
                elements: { line: { tension: 0 } },
              }}
            />
            <ChartCard
              title="Feature Importance"
              subtitle="Kontribusi tiap fitur (% dari total)"
              icon="fa-scale-balanced"
              type="bar"
              height={340}
              data={importanceChart}
              options={{ indexAxis: "y", plugins: { legend: { position: "bottom" } }, scales: { x: { ...axis, max: 100 }, y: axis } }}
            />
            <div className="krd-card">
              <div className="krd-card-head">
                <h3>
                  <i className="fas fa-table" /> Confusion Matrix (Data Uji)
                </h3>
                <p>Kolom = aktual, baris = prediksi (ambang 0,5)</p>
              </div>
              <div className="krd-grid-3" style={{ marginTop: 14, gap: 12 }}>
                {modelHasil.confusion.map((c) => (
                  <div key={c.nama} className="krd-cm">
                    <strong className="krd-cm-title">{c.nama}</strong>
                    <table className="krd-table krd-table-cm">
                      <thead>
                        <tr>
                          <th></th>
                          <th>Aktual Baik</th>
                          <th>Aktual Default</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th>Prediksi Baik</th>
                          <td>{fmt(c.tn)}</td>
                          <td>{fmt(c.fn)}</td>
                        </tr>
                        <tr>
                          <th>Prediksi Default</th>
                          <td>{fmt(c.fp)}</td>
                          <td>{fmt(c.tp)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="krd-table-wrap" style={{ marginTop: 20 }}>
            <table className="krd-table">
              <thead>
                <tr>
                  <th>Model</th>
                  {METRIK_LABEL.map((m) => (
                    <th key={m.key}>{m.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modelHasil.models.map((m) => (
                  <tr key={m.nama}>
                    <td className="krd-strong">{m.nama}</td>
                    <td>{fmt(m.accuracy, 3)}</td>
                    <td>{fmt(m.precision, 3)}</td>
                    <td>{fmt(m.recall, 3)}</td>
                    <td>{fmt(m.f1, 3)}</td>
                    <td>
                      <span className="krd-badge" style={{ background: MODEL_WARNA[m.nama] }}>
                        {fmt(m.auc, 3)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===== DEMO ===== */}
        <section id="demo" className="krd-section">
          <div className="krd-section-head">
            <h2>
              <i className="fas fa-wand-magic-sparkles" /> Demo Interaktif
            </h2>
            <p>
              Masukkan profil keuangan, lalu hitung probabilitas default. Demo menjalankan ulang
              Logistic Regression (koefisien &amp; standarisasi diambil dari model yang dilatih)
              langsung di browser.
            </p>
          </div>
          <div className="krd-demo">
            <div className="krd-card">
              <div className="krd-card-head">
                <h3>
                  <i className="fas fa-sliders" /> Profil Nasabah
                </h3>
                <p>Nilai default = median data pelatihan</p>
              </div>
              <div className="krd-form-grid" style={{ marginTop: 14 }}>
                {demo.features.map((f) => (
                  <div key={f.key} className="krd-form-field">
                    <label htmlFor={`f-${f.key}`}>
                      {f.label} <em>({f.unit})</em>
                    </label>
                    <input
                      id={`f-${f.key}`}
                      type="number"
                      step={f.step}
                      min={f.min}
                      max={f.max}
                      value={nilai[f.key] ?? ""}
                      onChange={(e) => setNilai((s) => ({ ...s, [f.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
              <div className="krd-demo-actions">
                <button className="krd-btn" onClick={hitung}>
                  <i className="fas fa-calculator" /> Hitung Risiko
                </button>
                <button className="krd-btn krd-btn-ghost-2" onClick={reset}>
                  <i className="fas fa-rotate-left" /> Reset
                </button>
              </div>
              {error && (
                <p className="krd-demo-hint" style={{ color: AKSEN.merah }}>
                  <i className="fas fa-triangle-exclamation" /> {error}
                </p>
              )}
              <p className="krd-demo-hint">
                <i className="fas fa-info-circle" /> Baseline default rate dataset:{" "}
                <strong>{pct(demo.baseRate)}</strong>.
              </p>
            </div>

            <div className="krd-result">
              {!hasil ? (
                <div className="krd-result-empty">
                  <i className="fas fa-credit-card" />
                  Masukkan profil lalu tekan <strong>Hitung Risiko</strong> untuk melihat
                  probabilitas default dan faktor pendorong/peredamnya.
                </div>
              ) : (
                <>
                  <div className="krd-result-head">
                    <div>
                      <div className="krd-result-badge" style={{ background: hasil.warna }}>
                        <i className="fas fa-shield-halved" /> {hasil.label}
                      </div>
                      <p style={{ margin: "8px 0 0", fontSize: "0.78rem", color: "#94a3b8" }}>
                        {hasil.rentang}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "1.9rem", fontWeight: 800, color: hasil.warna, lineHeight: 1 }}>
                        {pct(hasil.probabilitasPct, 1)}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                        Prob. Default
                      </div>
                    </div>
                  </div>

                  <div className="krd-gauge">
                    <div
                      className="krd-gauge-fill"
                      style={{
                        width: `${Math.min(100, Math.max(0, hasil.probabilitasPct))}%`,
                        background: hasil.warna,
                      }}
                    />
                    <span className="krd-gauge-mark" style={{ left: "5%" }} />
                    <span className="krd-gauge-mark" style={{ left: "10%" }} />
                  </div>

                  <div className="krd-result-stat">
                    <span>Baseline dataset</span>
                    <strong>{pct(demo.baseRate)}</strong>
                  </div>
                  <div className="krd-result-stat">
                    <span>Prediksi nasabah ini</span>
                    <strong>{pct(hasil.probabilitasPct, 1)}</strong>
                  </div>

                  <div className="krd-result-saran">
                    <i className="fas fa-lightbulb" style={{ marginRight: 6, color: hasil.warna }} />
                    {hasil.saran}
                  </div>

                  <div className="krd-faktor">
                    <h4>
                      <i className="fas fa-arrow-trend-up" /> Pendorong Risiko
                    </h4>
                    {hasil.pendorong.length === 0 && (
                      <p style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                        Tidak ada faktor yang menaikkan risiko.
                      </p>
                    )}
                    {hasil.pendorong.map((f) => (
                      <div key={f.key} className="krd-faktor-item">
                        <span className="krd-faktor-nama">{f.label}</span>
                        <div className="krd-faktor-bar">
                          <div
                            className="krd-faktor-fill naik"
                            style={{ width: `${(Math.abs(f.kontribusi) / maxFaktor) * 100}%` }}
                          />
                        </div>
                        <span className="krd-faktor-val naik">+{f.kontribusi.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="krd-faktor">
                    <h4>
                      <i className="fas fa-arrow-trend-down" /> Peredam Risiko
                    </h4>
                    {hasil.peredam.length === 0 && (
                      <p style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                        Tidak ada faktor yang menurunkan risiko.
                      </p>
                    )}
                    {hasil.peredam.map((f) => (
                      <div key={f.key} className="krd-faktor-item">
                        <span className="krd-faktor-nama">{f.label}</span>
                        <div className="krd-faktor-bar">
                          <div
                            className="krd-faktor-fill turun"
                            style={{ width: `${(Math.abs(f.kontribusi) / maxFaktor) * 100}%` }}
                          />
                        </div>
                        <span className="krd-faktor-val turun">{f.kontribusi.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ===== METODOLOGI ===== */}
        <section id="metodologi" className="krd-section">
          <div className="krd-section-head">
            <h2>
              <i className="fas fa-flask" /> Metodologi
            </h2>
          </div>
          <div className="krd-note">
            <h3>
              <i className="fas fa-notes-medical" /> Proses Analisis
            </h3>
            <ul>
              <li>
                <strong>Pembersihan:</strong> kolom ID dibuang; <code>MonthlyIncome</code> &
                <code> NumberOfDependents</code> diimputasi median; utilisasi limit dibatasi 0–100%,
                usia 18–110, dan pendapatan di-winsorize di persentil 99.
              </li>
              <li>
                <strong>Ketidakseimbangan kelas:</strong> default hanya 6,7%. <code>class_weight=
                balanced</code> dipakai pada Logistic Regression &amp; Random Forest; ROC-AUC dipilih
                sebagai metrik utama karena independen terhadap ambang.
              </li>
              <li>
                <strong>Model:</strong> 3 model dibandingkan (Logistic Regression, Random Forest,
                Gradient Boosting) pada split 80:20 yang distratifikasi; fitur distandarisasi dengan
                z-score.
              </li>
              <li>
                <strong>Kalibrasi:</strong> probabilitas Logistic Regression (yang bias karena
                <code> class_weight=balanced</code>) dikalibrasi Platt — <code>p = sigmoid(a·z + b)</code> —
                pada 20% data latih agar nilai probabilitas selaras dengan tingkat default aktual.
              </li>
              <li>
                <strong>Demo:</strong> probabilitas dihitung ulang dari koefisien &amp; parameter
                kalibrasi yang sama persis dengan model yang dilatih
                (<code>p = sigmoid(a·(β₀ + Σβᵢ·zᵢ) + b)</code>).
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="krd-footer">
        <div>
          <i className="fas fa-credit-card" /> Deteksi Risiko Kredit Macet pada Nasabah — Kaggle Give Me Some
          Credit (FICO).
        </div>
      </footer>
    </>
  );
}