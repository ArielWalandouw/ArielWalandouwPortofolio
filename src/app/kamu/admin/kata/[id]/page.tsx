"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { DAFTAR_BIDANG } from "@/lib/kamus/types";
import { getKamusEntry, updateKata } from "@/lib/kamus/store";

export default function EditKata() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const entry = getKamusEntry().find((k) => String(k.id) === String(params.id));

  const [kata, setKata] = useState(entry?.kata || "");
  const [arti, setArti] = useState(entry?.arti || "");
  const [bidang, setBidang] = useState(entry?.bidang || "");
  const [error, setError] = useState("");

  if (!entry) {
    return (
      <div className="kmu-empty">
        Kata tidak ditemukan.{" "}
        <Link href="/kamu/admin/kata">Kembali</Link>
      </div>
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!kata.trim() || !arti.trim() || !bidang) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    const target = getKamusEntry().find((k) => String(k.id) === String(params.id));
    if (!target) return;
    updateKata(target.id, kata, arti, bidang);
    window.dispatchEvent(new Event("kamu"));
    router.push("/kamu/admin/kata");
  }

  return (
    <div className="kmu-form-card" style={{ maxWidth: 700 }}>
      <h2 className="kmu-form-title" style={{ fontSize: "1.6rem" }}>
        Edit Kata
      </h2>
      {error && <div className="kmu-alert kmu-alert-error">{error}</div>}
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
          <i className="fas fa-save" /> Simpan Perubahan
        </button>
      </form>
      <Link href="/kamu/admin/kata" className="kmu-back-link">
        <i className="fas fa-arrow-left" /> Batal
      </Link>
    </div>
  );
}