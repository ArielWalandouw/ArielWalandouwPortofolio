"use client";

import Link from "next/link";
import { useState } from "react";
import { DAFTAR_BIDANG } from "@/lib/kamus/types";
import { NavbarPublic } from "../components";

export default function TambahPage() {
  const [form, setForm] = useState({ kata: "", arti: "", bidang: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.kata.trim() || !form.arti.trim() || !form.bidang) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <>
      <NavbarPublic />
      <div className="kmu-page-body" style={{ minHeight: "100vh", padding: "90px 20px 50px", background: "linear-gradient(135deg,#e0f7fa,#f8f9fa)" }}>
        <div className="kmu-form-card" style={{ maxWidth: 820, margin: "0 auto", background: "white", borderRadius: 20, padding: 40, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
          {sent ? (
            <>
              <div className="kmu-alert kmu-alert-success" style={{ fontSize: "1.05rem" }}>
                <i className="fas fa-check-circle" /> Terima kasih! Usulan Anda telah dikirim dan akan menunggu verifikasi.
              </div>
              <p style={{ color: "#555" }}>
                <strong>{form.kata}</strong> — {form.arti} (Bidang: {form.bidang})
              </p>
              <p style={{ color: "#999", fontSize: "0.9rem", marginTop: 12 }}>
                (Mode demo: usulan tidak disimpan ke database.)
              </p>
              <a href="/kamu" className="kmu-back-link">
                <i className="fas fa-arrow-left" /> Kembali ke Beranda
              </a>
            </>
          ) : (
            <>
              <h1 className="kmu-form-title">Ajukan Kata Baru</h1>
              <p className="kmu-form-subtitle">Bantu kami melestarikan bahasa daerah Sulawesi Utara</p>

              {error && (
                <div className="kmu-alert kmu-alert-error">
                  <strong>Terjadi kesalahan:</strong> {error}
                </div>
              )}

              <form onSubmit={submit}>
                <div className="kmu-field">
                  <label htmlFor="kata">
                    Kata dalam Bahasa Melayu Manado <span className="req">*</span>
                  </label>
                  <input
                    id="kata"
                    type="text"
                    value={form.kata}
                    onChange={(e) => setForm((f) => ({ ...f, kata: e.target.value }))}
                    required
                    placeholder="Contoh: Alo, Wale, dll"
                  />
                </div>
                <div className="kmu-field">
                  <label htmlFor="arti">
                    Arti dalam Bahasa Indonesia <span className="req">*</span>
                  </label>
                  <textarea
                    id="arti"
                    rows={3}
                    value={form.arti}
                    onChange={(e) => setForm((f) => ({ ...f, arti: e.target.value }))}
                    required
                    placeholder="Jelaskan makna kata tersebut..."
                  />
                </div>
                <div className="kmu-field">
                  <label htmlFor="bidang">
                    Bidang Budaya <span className="req">*</span>
                  </label>
                  <select
                    id="bidang"
                    value={form.bidang}
                    onChange={(e) => setForm((f) => ({ ...f, bidang: e.target.value }))}
                    required
                  >
                    <option value="">-- Pilih Bidang --</option>
                    {DAFTAR_BIDANG.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="kmu-btn-submit">
                  <i className="fas fa-paper-plane" /> Ajukan Kata
                </button>
              </form>

              <Link href="/kamu" className="kmu-back-link">
                <i className="fas fa-arrow-left" /> Kembali ke Beranda
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}