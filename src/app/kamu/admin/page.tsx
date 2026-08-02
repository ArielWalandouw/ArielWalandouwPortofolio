"use client";

import { useEffect, useMemo, useRef } from "react";
import Chart from "chart.js/auto";
import Link from "next/link";
import { getRequests, getUsers, getKamusEntry } from "@/lib/kamus/store";

export default function AdminDashboard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const kamus = useMemo(() => getKamusEntry(), []);
  const users = useMemo(() => getUsers(), []);
  const requests = useMemo(() => getRequests(), []);

  const chartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const k of kamus) counts[k.bidang] = (counts[k.bidang] || 0) + 1;
    const labels = Object.keys(counts).sort((a, b) => a.localeCompare(b, "id"));
    return { labels, data: labels.map((l) => counts[l]) };
  }, [kamus]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current;
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: chartData.labels,
        datasets: [
          {
            label: "Jumlah Kata",
            data: chartData.data,
            backgroundColor: "#2a9d8f",
            borderColor: "#0d3b66",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { precision: 0, stepSize: 1 } } },
        plugins: { legend: { display: false } },
      },
    });
    return () => chart.destroy();
  }, [chartData]);

  const pending = requests.filter((r) => r.status === "pending").length;

  return (
    <>
      <div className="kmu-stats">
        <div className="kmu-stat">
          <div className="kmu-stat-icon kmu-ic-users">
            <i className="fas fa-users" />
          </div>
          <div className="value">{users.length}</div>
          <div className="label">Total Pengguna</div>
        </div>
        <div className="kmu-stat">
          <div className="kmu-stat-icon kmu-ic-requests">
            <i className="fas fa-inbox" />
          </div>
          <div className="value">{pending}</div>
          <div className="label">Request Menunggu</div>
        </div>
        <div className="kmu-stat">
          <div className="kmu-stat-icon kmu-ic-dict">
            <i className="fas fa-book" />
          </div>
          <div className="value">{kamus.length}</div>
          <div className="label">Kata dalam Kamus</div>
        </div>
      </div>

      <div className="kmu-chart-box">
        <h2>Distribusi Kata per Bidang Budaya</h2>
        <div className="kmu-chart-wrap">
          <canvas ref={canvasRef} />
        </div>
      </div>

      <div className="kmu-chart-box">
        <h2>Aksi Cepat</h2>
        <div className="kmu-quick-actions">
          <Link href="/kamu/admin/pengguna" className="kmu-action-btn">
            <i className="fas fa-users" /> <span>Kelola User</span>
          </Link>
          <Link href="/kamu/admin/permintaan" className="kmu-action-btn">
            <i className="fas fa-check-circle" /> <span>Verifikasi Kata</span>
          </Link>
          <Link href="/kamu/admin/kata/tambah" className="kmu-action-btn">
            <i className="fas fa-plus-circle" /> <span>Tambah Kata</span>
          </Link>
          <a href="/kamu" target="_blank" rel="noreferrer" className="kmu-action-btn">
            <i className="fas fa-globe" /> <span>Lihat Publik</span>
          </a>
        </div>
      </div>
    </>
  );
}