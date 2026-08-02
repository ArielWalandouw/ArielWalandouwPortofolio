"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DAFTAR_BIDANG } from "@/lib/kamus/types";
import { getKamusEntry, removeKata } from "@/lib/kamus/store";

const PER_PAGE = 15;

export default function AdminKelolaKata() {
  const [all, setAll] = useState(getKamusEntry());
  const [search, setSearch] = useState("");
  const [bidang, setBidang] = useState("");
  const [page, setPage] = useState(1);
  const [msg, setMsg] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    let r = all;
    if (term) r = r.filter((k) => k.kata.toLowerCase().includes(term) || k.arti.toLowerCase().includes(term));
    if (bidang) r = r.filter((k) => k.bidang === bidang);
    return r.sort((a, b) => a.kata.localeCompare(b.kata, "id"));
  }, [all, search, bidang]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function reload() {
    setAll(getKamusEntry());
    window.dispatchEvent(new Event("kamu"));
  }

  return (
    <>
      {msg && (
        <div className="kmu-alert kmu-alert-success" style={{ marginBottom: 20 }}>
          {msg}
        </div>
      )}
      <div className="kmu-table-wrap">
        <div className="kmu-table-title">Kelola Kamus ({filtered.length} kata)</div>

        <div className="kmu-toolbar">
          <input
            type="text"
            placeholder="Cari kata atau arti..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <select
            value={bidang}
            onChange={(e) => {
              setBidang(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Semua Bidang</option>
            {DAFTAR_BIDANG.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <Link href="/kamu/admin/kata/tambah" className="kmu-btn-add" style={{ background: "#2ecc71", color: "white" }}>
            <i className="fas fa-plus" /> Tambah Kata
          </Link>
        </div>

        {rows.length === 0 ? (
          <p className="kmu-empty">Tidak ada data</p>
        ) : (
          <>
            <table className="kmu-table">
              <thead>
                <tr>
                  <th>Kata</th>
                  <th>Arti</th>
                  <th>Bidang</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((k) => (
                  <tr key={k.id}>
                    <td>{k.kata}</td>
                    <td>{truncate(k.arti, 60)}</td>
                    <td>{k.bidang}</td>
                    <td>
                      <Link href={`/kamu/admin/kata/${k.id}`} className="kmu-action-btn-sm kmu-btn-edit">
                        <i className="fas fa-edit" /> Edit
                      </Link>
                      <button
                        className="kmu-action-btn-sm kmu-btn-delete"
                        onClick={() => {
                          if (confirm("Hapus kata ini?")) {
                            removeKata(k.id);
                            setMsg(`"${k.kata}" berhasil dihapus.`);
                            reload();
                          }
                        }}
                      >
                        <i className="fas fa-trash" /> Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="kmu-toolbar" style={{ justifyContent: "flex-end", marginTop: 16 }}>
              <button disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
                <i className="fas fa-chevron-left" /> Prev
              </button>
              <span>
                {safePage} / {totalPages}
              </span>
              <button disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>
                Next <i className="fas fa-chevron-right" />
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}