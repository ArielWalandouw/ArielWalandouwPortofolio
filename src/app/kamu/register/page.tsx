"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerUser } from "@/lib/kamus/store";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    if (password !== confirm) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }
    const res = registerUser(name.trim(), email.trim(), password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    router.push("/kamu/login");
  }

  return (
    <div className="kmu-auth-wrap">
      <div className="kmu-auth-card">
        <div className="kmu-auth-left">
          <h1>Bergabung dengan Kamus Melayu Manado</h1>
          <p>Daftar untuk berkontribusi melestarikan kata-kata daerah Sulawesi Utara.</p>
        </div>
        <div className="kmu-auth-right">
          <h2>Buat Akun Baru</h2>
          {error && (
            <div className="kmu-alert kmu-alert-error" style={{ marginBottom: 20 }}>
              {error}
            </div>
          )}
          <form onSubmit={submit}>
            <div className="kmu-field">
              <label htmlFor="name">Nama</label>
              <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
            </div>
            <div className="kmu-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="kmu-field">
              <label htmlFor="password">Kata Sandi</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="kmu-field">
              <label htmlFor="confirm">Konfirmasi Kata Sandi</label>
              <input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            <button type="submit" className="kmu-btn-submit">Daftar</button>
          </form>

          <div className="kmu-auth-footer">
            Sudah punya akun? <Link href="/kamu/login">Masuk di sini</Link>
          </div>
        </div>
      </div>
    </div>
  );
}