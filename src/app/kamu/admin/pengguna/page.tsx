"use client";

import { useState } from "react";
import { deleteUser, getUsers, getSession, toggleAdmin } from "@/lib/kamus/store";

export default function AdminPengguna() {
  const [users, setUsers] = useState(getUsers());
  const [msg, setMsg] = useState("");
  const me = getSession();

  function reload() {
    setUsers(getUsers());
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
        <div className="kmu-table-title">Daftar Pengguna Terdaftar</div>
        <table className="kmu-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Email</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  {u.role === "admin" ? (
                    <span className="kmu-badge kmu-badge-admin">Admin</span>
                  ) : (
                    <span className="kmu-badge kmu-badge-user">User</span>
                  )}
                </td>
                <td>
                  {u.id !== me?.id ? (
                    <>
                      <button
                        className="kmu-action-btn-sm kmu-btn-toggle"
                        onClick={() => {
                          toggleAdmin(u.id);
                          setMsg(`${u.name} berhasil diubah`);
                          reload();
                        }}
                      >
                        <i className={`fas ${u.role === "admin" ? "fa-user" : "fa-user-shield"}`} />
                        {u.role === "admin" ? "Jadikan User" : "Jadikan Admin"}
                      </button>
                      <button
                        className="kmu-action-btn-sm kmu-btn-delete"
                        onClick={() => {
                          if (confirm("Yakin ingin menghapus user ini?")) {
                            deleteUser(u.id);
                            setMsg(`${u.name} berhasil dihapus`);
                            reload();
                          }
                        }}
                      >
                        <i className="fas fa-trash" /> Hapus
                      </button>
                    </>
                  ) : (
                    <span className="kmu-self-note">(Diri Sendiri)</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}