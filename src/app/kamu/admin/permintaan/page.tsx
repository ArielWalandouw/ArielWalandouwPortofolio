"use client";

import { useState } from "react";
import { acceptRequest, getRequests, rejectRequest } from "@/lib/kamus/store";

export default function AdminPermintaan() {
  const [requests, setRequests] = useState(getRequests());
  const [msg, setMsg] = useState("");

  function reload() {
    setRequests(getRequests());
    window.dispatchEvent(new Event("kamu"));
  }

  const pending = requests.filter((r) => r.status === "pending");

  return (
    <>
      {msg && (
        <div className="kmu-alert kmu-alert-success" style={{ marginBottom: 20 }}>
          {msg}
        </div>
      )}
      <div className="kmu-table-wrap">
        <div className="kmu-table-title">Daftar Usulan Kata</div>
        {pending.length === 0 ? (
          <p className="kmu-empty">Tidak ada usulan kata yang menunggu persetujuan.</p>
        ) : (
          <table className="kmu-table">
            <thead>
              <tr>
                <th>Kata</th>
                <th>Arti</th>
                <th>Bidang</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.kata}</strong>
                  </td>
                  <td>{truncate(r.arti, 60)}</td>
                  <td>{r.bidang}</td>
                  <td>
                    {r.status === "pending" && (
                      <span className="kmu-badge kmu-badge-pending">Menunggu</span>
                    )}
                    {r.status === "approved" && (
                      <span className="kmu-badge kmu-badge-approved">Disetujui</span>
                    )}
                    {r.status === "rejected" && (
                      <span className="kmu-badge kmu-badge-rejected">Ditolak</span>
                    )}
                  </td>
                  <td>
                    {r.status === "pending" && (
                      <>
                        <button
                          className="kmu-action-btn-sm kmu-btn-approve"
                          onClick={() => {
                            acceptRequest(r.id);
                            setMsg(`"${r.kata}" berhasil diterima ke kamus.`);
                            reload();
                          }}
                        >
                          <i className="fas fa-check" /> Terima
                        </button>
                        <button
                          className="kmu-action-btn-sm kmu-btn-reject"
                          onClick={() => {
                            if (confirm("Yakin menolak usulan kata ini?")) {
                              rejectRequest(r.id);
                              setMsg(`"${r.kata}" berhasil ditolak.`);
                              reload();
                            }
                          }}
                        >
                          <i className="fas fa-times" /> Tolak
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}