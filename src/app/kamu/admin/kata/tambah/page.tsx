"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { DAFTAR_BIDANG } from "@/lib/kamus/types";
import { addKata } from "@/lib/kamus/store";

export default function TambahKata() {
  const router = useRouter();
  const [kata, setKata] = useState("");
  const [arti, setArti] = useState("");
  const [bidang, setBidang] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!kata.trim() || !arti.trim() || !bidang) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    addKata(kata, arti, bidang);
    window.dispatchEvent(new Event("kamu"));
    router.push("/kamu/admin/kata");
  }

  return (
    <div className="kmu-form-card" style={{ maxWidth: 700 }}>
      <h2 className="kmu-form-title" style={{ fontSize: "1.6rem" }}>
        Tambah Kata Baru
      </h2>
      {error && (
        <div className="kmu-alert kmu-alert-error">{error}</div>
      )}
      <form onSubmit={submit}>
        <div className="kmu-field">
          <label htmlFor="kata">Kata (Bahasa Daerah)</label>
          <input id="kata" value={kata} onChange={(e) => setKata(e.target.value)} required />
        </div>
        <div className="kmu-field">
          <label htmlFor="arti">Arti (Bahasa Indonesia)</label>
          <textarea id="arti" rows={4} value={arti} onChange={(e) => setArti(e.target.value)} required />
        </div>
        <div className="kmu-field">
          <label htmlFor="bidang">Bidang Budaya</label>
          <select id="bidang" value={bidang} onChange={(e) => setBidang(e.target.value)} required>
            <option value="">-- Pilih Bidang --</option>
            {DAFTAR_BIDANG.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="kmu-btn-submit" style={{ width: "auto", padding: "14px 28px" }}>
          <i className="fas fa-save" /> Simpan Kata
        </button>
      </form>
      <Link href="/kamu/admin/kata" className="kmu-back-link">
        <i className="fas fa-arrow-left" /> Batal
      </Link>
    </div>
  );
}