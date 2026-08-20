import type { Metadata } from "next";
import "./kredit.css";

export const metadata: Metadata = {
  title: "Deteksi Risiko Kredit Macet pada Nasabah",
  description:
    "Prediksi risiko kredit nasabah menggunakan Logistic Regression, Random Forest, dan Gradient Boosting pada dataset Give Me Some Credit (FICO) — dengan demo interaktif.",
};

export default function KreditLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="krd-app">{children}</div>
    </>
  );
}