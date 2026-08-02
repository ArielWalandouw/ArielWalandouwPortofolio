import type { Metadata } from "next";
import "./kamu.css";

export const metadata: Metadata = {
  title: "Kamus Melayu-Manado | Balai Bahasa Sulawesi Utara",
  description:
    "Kamus digital budaya Melayu Manado — melestarikan bahasa daerah Sulawesi Utara.",
};

export default function KamuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="kmu-app">{children}</div>
    </>
  );
}