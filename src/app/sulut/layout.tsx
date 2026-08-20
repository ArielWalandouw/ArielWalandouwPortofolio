import type { Metadata } from "next";
import "./sulut.css";

export const metadata: Metadata = {
  title: "Dashboard Profil Kesehatan Sulawesi Utara",
  description:
    "Analisis profil kesehatan kabupaten/kota Sulawesi Utara 2023 — indeks kesehatan, TB, malaria, sanitasi, dan tenaga kesehatan dari data Profil Kesehatan Kemenkes RI.",
};

export default function SulutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="slt-app">{children}</div>
    </>
  );
}