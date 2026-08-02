"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { findUser, loginAs } from "@/lib/kamus/store";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const user = findUser(email, password);
    if (!user) {
      setError("Email atau kata sandi salah.");
      return;
    }
    loginAs(user.id);
    router.push(user.role === "admin" ? "/kamu/admin" : "/kamu");
  }

  function quick(em: string, pw: string) {
    setEmail(em);
    setPassword(pw);
  }

  return (
    <div className="kmu-auth-wrap">
      <div className="kmu-auth-card">
        <div className="kmu-auth-left">
          <h1>Selamat Datang di Kamus Melayu Manado</h1>
          <p>
            Melestarikan bahasa daerah Sulawesi Utara melalui teknologi digital — dari generasi ke
            generasi.
          </p>
        </div>
        <div className="kmu-auth-right">
          <h2>Masuk ke Akun Anda</h2>
          {error && (
            <div className="kmu-alert kmu-alert-error" style={{ marginBottom: 20 }}>
              {error}
            </div>
          )}
          <form onSubmit={submit}>
            <div className="kmu-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
            </div>
            <div className="kmu-field">
              <label htmlFor="password">Kata Sandi</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="kmu-btn-submit">Login</button>
          </form>

          <div className="kmu-demo-hint">
            <strong>Akun demo:</strong> <br />
            Admin → admin@kamus.test / admin123 &nbsp;
            <button onClick={() => quick("admin@kamus.test", "admin123")} style={{ background: "none", border: "none", color: "var(--hijau-gunung)", fontWeight: 700, cursor: "pointer" }}>isi</button>
            <br />
            User → ariel@kamus.test / user123 &nbsp;
            <button onClick={() => quick("ariel@kamus.test", "user123")} style={{ background: "none", border: "none", color: "var(--hijau-gunung)", fontWeight: 700, cursor: "pointer" }}>isi</button>
          </div>

          <div className="kmu-auth-footer">
            Belum punya akun? <Link href="/kamu/register">Daftar di sini</Link>
          </div>
        </div>
      </div>
    </div>
  );
}