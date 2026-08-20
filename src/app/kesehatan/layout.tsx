import type { Metadata } from "next";
import "./kesehatan.css";

export const metadata: Metadata = {
  title: "Dashboard Profil Kesehatan Kabupaten/Kota Indonesia 2023",
  description:
    "Analisis & klasterisasi profil kesehatan kabupaten/kota Indonesia 2023 berdasarkan data Profil Kesehatan Kemenkes RI — TB, malaria, sanitasi, dan tenaga kesehatan.",
};

export default function KesehatanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="ksh-app">{children}</div>
    </>
  );
}
