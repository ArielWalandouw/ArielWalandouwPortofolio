"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { getKamusEntry } from "@/lib/kamus/store";
import { NavbarPublic } from "./components";

function HomeInner() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const bidang = params.get("bidang") || "";

  const all = useMemo(() => getKamusEntry(), []);

  const daftarBidang = useMemo(
    () => Array.from(new Set(all.map((k) => k.bidang))).sort((a, b) => a.localeCompare(b, "id")),
    [all]
  );

  const hasil = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return null;
    return all.find((k) => k.kata.toLowerCase().includes(term)) || null;
  }, [all, q]);

  const daftarKata = useMemo(
    () =>
      bidang && daftarBidang.includes(bidang)
        ? all.filter((k) => k.bidang === bidang).sort((a, b) => a.kata.localeCompare(b.kata, "id"))
        : [],
    [all, bidang, daftarBidang]
  );

  const hasQuery = q.trim().length > 0;

  return (
    <>
      <NavbarPublic />

      <div className="kmu-hero">
        <div>
          <h1>
            Melestarikan Bahasa <span>Melayu Manado</span>
          </h1>
          <p>
            Dari pegunungan Minahasa hingga pesisir Bunaken — kami dokumentasikan kekayaan bahasa
            daerah Sulawesi Utara.
          </p>
          <div className="kmu-search-box" style={{ marginTop: 36 }}>
            <form
              className="kmu-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                const url = new URL(window.location.href);
                url.searchParams.set("q", q);
                url.searchParams.delete("bidang");
                window.location.href = url.toString();
              }}
            >
              <input
                className="kmu-search-input"
                type="text"
                name="q"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari kata dalam bahasa Melayu Manado..."
              />
              <button type="submit" className="kmu-search-btn">
                <i className="fas fa-search" /> Cari
              </button>
            </form>
          </div>
        </div>
      </div>

      {hasQuery ? (
        hasil ? (
          <div className="kmu-container" style={{ textAlign: "center" }}>
            <div className="kmu-card">
              <h2>{hasil.kata}</h2>
              <p style={{ fontSize: "1.35rem", color: "#555", lineHeight: 1.6, marginBottom: 20 }}>
                &ldquo;{hasil.arti}&rdquo;
              </p>
              <div style={{ marginBottom: 20 }}>
                <span className="kmu-badge kmu-badge-approved">Bidang: {hasil.bidang}</span>
              </div>
              <Link href="/kamu/tambah" className="kmu-btn">
                <i className="fas fa-plus-circle" /> Usulkan Kata Baru
              </Link>
            </div>
          </div>
        ) : (
          <div className="kmu-container" style={{ textAlign: "center" }}>
            <div className="kmu-card">
              <i className="fas fa-search" style={{ fontSize: 52, color: "#e0e0e0", marginBottom: 16, display: "block" }} />
              <h2 style={{ fontSize: "1.6rem" }}>Kata tidak ditemukan</h2>
              <p>
                Kata &ldquo;{q}&rdquo; belum ada dalam kamus. Bantu kami menambahkannya.
              </p>
              <Link href="/kamu/tambah" className="kmu-btn" style={{ marginTop: 20 }}>
                <i className="fas fa-plus-circle" /> Usulkan Kata Baru
              </Link>
            </div>
          </div>
        )
      ) : !bidang ? (
        <div className="kmu-container" style={{ textAlign: "center" }}>
          <div className="kmu-card">
            <i
              className="fas fa-book-open"
              style={{ fontSize: 52, color: "#e0e0e0", marginBottom: 16, display: "block" }}
            />
            <h2>Selamat Datang di Kamus Melayu Manado</h2>
            <p>
              Temukan makna kata dalam bahasa daerah Sulawesi Utara — dari kehidupan sehari-hari
              hingga kearifan lokal.
            </p>
            <Link href="/kamu/tambah" className="kmu-btn" style={{ marginTop: 24 }}>
              <i className="fas fa-plus-circle" /> Usulkan Kata Anda
            </Link>
          </div>
        </div>
      ) : null}

      <div className="kmu-container" id="bidang">
        <h2 className="kmu-section-title">Jelajahi Berdasarkan Bidang Budaya</h2>
        <div className="kmu-bidang-grid">
          {daftarBidang.map((b, i) => (
            <Link
              key={b}
              href={`/kamu?bidang=${encodeURIComponent(b)}`}
              className={bidang === b ? "kmu-bidang-card is-active" : "kmu-bidang-card"}
            >
              <i className={`fas ${i % 2 === 0 ? "fa-mountain" : "fa-water"}`} />
              <h3>{b}</h3>
            </Link>
          ))}
        </div>

        {bidang && daftarKata.length > 0 ? (
          <>
            <h2 className="kmu-section-title">
              Kata dalam Bidang: <span style={{ color: "var(--hijau-gunung)" }}>{bidang}</span>
            </h2>
            <div className="kmu-kata-grid">
              {daftarKata.map((k) => (
                <div key={k.id} className="kmu-kata-card">
                  <div className="kmu-word">{k.kata}</div>
                  <div className="kmu-meaning">{truncate(k.arti, 80)}</div>
                  <div className="kmu-bidang">{k.bidang}</div>
                </div>
              ))}
            </div>
          </>
        ) : bidang ? (
          <p className="kmu-empty">Belum ada kata untuk bidang ini.</p>
        ) : null}
      </div>

      <div className="kmu-footer-futuristic">
        <p>
          Pelestarian bahasa daerah Sulawesi Utara melalui teknologi digital. Setiap kata adalah
          jejak budaya yang tak boleh hilang.
        </p>
        <strong>Kamus Melayu Manado</strong>
        <p className="kmu-copyright">
          © {new Date().getFullYear()} Balai Bahasa Provinsi Sulawesi Utara &amp; INNS
        </p>
      </div>
    </>
  );
}

export default function KamuPage() {
  return (
    <Suspense fallback={<div style={{ padding: 80, textAlign: "center" }}>Memuat...</div>}>
      <HomeInner />
    </Suspense>
  );
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}