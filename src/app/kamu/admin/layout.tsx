"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSession, logout } from "@/lib/kamus/store";

const NAV = [
  { href: "/kamu/admin", label: "Dashboard", icon: "fa-home" },
  { href: "/kamu/admin/pengguna", label: "Kelola User", icon: "fa-users" },
  { href: "/kamu/admin/permintaan", label: "Kelola Request", icon: "fa-inbox" },
  { href: "/kamu/admin/kata", label: "Kelola Kamus", icon: "fa-book" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState(getSession());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reload = () => {
      const s = getSession();
      setSession(s);
      setReady(true);
      if (!s) {
        router.replace("/kamu/login");
      } else if (s.role !== "admin") {
        router.replace("/kamu");
      }
    };
    reload();
    window.addEventListener("storage", reload);
    window.addEventListener("kamus", reload);
    return () => {
      window.removeEventListener("storage", reload);
      window.removeEventListener("kamus", reload);
    };
  }, [router]);

  if (!ready || !session || session.role !== "admin") {
    return <div style={{ padding: 80, textAlign: "center" }}>Memuat...</div>;
  }

  const active = (href: string) => (pathname === href ? "active" : "");

  return (
    <div className="kmu-admin">
      <aside className="kmu-sidebar">
        <div className="kmu-side-logo">
          <h2>
            Kamus <span>Melayu</span>
          </h2>
        </div>
        <ul className="kmu-side-nav">
          {NAV.map((n) => (
            <li key={n.href} style={{ listStyle: "none" }}>
              <Link href={n.href} className={active(n.href)}>
                <i className={`fas ${n.icon}`} /> <span>{n.label}</span>
              </Link>
            </li>
          ))}
          <li style={{ listStyle: "none" }}>
            <Link href="/kamu">
              <i className="fas fa-globe" /> <span>Lihat Publik</span>
            </Link>
          </li>
          <li style={{ listStyle: "none" }}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                logout();
                router.push("/kamu");
              }}
            >
              <i className="fas fa-sign-out-alt" /> <span>Logout</span>
            </a>
          </li>
        </ul>
      </aside>

      <main className="kmu-main">
        <div className="kmu-admin-header">
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <h1>Dashboard Admin</h1>
            <Link href="/kamu/admin/kata/tambah" className="kmu-btn-add" style={{ background: "#2ecc71", color: "white", padding: "10px 16px", borderRadius: 10, fontWeight: 600 }}>
              <i className="fas fa-plus" /> Tambah Kata
            </Link>
          </div>
          <div className="kmu-user-info">
            <div className="kmu-user-avatar">{session.name.charAt(0)}</div>
            <span>{session.name}</span>
          </div>
        </div>
        {children}
        <div className="kmu-footer-note">
          <p>© {new Date().getFullYear()} Balai Bahasa Provinsi Sulawesi Utara &amp; INNS</p>
        </div>
      </main>
    </div>
  );
}