"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSession, logout } from "@/lib/kamus/store";

export function NavbarPublic() {
  const router = useRouter();
  const [session, setSession] = useState(getSession());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSession(getSession());
    const onRoute = () => window.scrollTo(0, 0);
    window.addEventListener("storage", on);
    window.addEventListener("kamus", on);
    window.addEventListener("popstate", onRoute);
    return () => {
      window.removeEventListener("storage", on);
      window.removeEventListener("kamus", on);
    };
  }, []);

  const admin = session?.role === "admin";

  return (
    <div className="kmu-nav">
      <div className="kmu-nav-container">
        <div className="kmu-nav-left">
          <img src="/kamu/balai.png" alt="Logo Balai Bahasa" />
          <img src="/kamu/inns.png" alt="Logo INNS" />
        </div>
        <div className="kmu-nav-center">Kamus Melayu Manado</div>
        <div className="kmu-nav-right">
          <div className="kmu-nav-links">
            <Link href="/kamu">Beranda</Link>
            <a href="#bidang">Bidang</a>
          </div>

          {session ? (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {admin && (
                <Link
                  href="/kamu/admin"
                  className="kmu-icon-hover"
                  title="Dashboard Admin"
                >
                  <i
                    className="fas fa-tachometer-alt"
                    style={{ fontSize: 26, color: "var(--hijau-gradient, #2a9d8f)" }}
                  />
                </Link>
              )}
              <button
                className="kmu-icon-hover kmu-icon-logout"
                title="Logout"
                style={{ background: "none", border: "none", fontSize: 22, color: "#e74c3c" }}
                onClick={() => {
                  logout();
                  router.push("/kamu");
                }}
              >
                <i className="fas fa-sign-out-alt" />
              </button>
            </div>
          ) : (
            <div className={open ? "kmu-dropdown open" : "kmu-dropdown"}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen((o) => !o);
                }}
                style={{ cursor: "pointer" }}
              >
                <i
                  className="fas fa-user-circle kmu-icon-hover"
                  style={{ fontSize: 26, color: "var(--biru-tua)" }}
                />
              </a>
              <div className="kmu-dropdown-menu">
                <Link href="/kamu/login">Login</Link>
                <Link href="/kamu/register">Registrasi</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}