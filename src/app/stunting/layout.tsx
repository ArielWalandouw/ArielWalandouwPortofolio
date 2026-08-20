import type { Metadata } from "next";
import "./stunting.css";

export const metadata: Metadata = {
  title: "Klasifikasi Resiko Stunting pada Anak di Indonesia Menggunakan Ensemble Learning",
  description:
    "Demo prediksi status gizi/stunting balita berbasis z-score WHO & Permenkes, serta hasil evaluasi 5 model ensemble learning (Random Forest, Gradient Boosting, AdaBoost, Bagging, Stacking) dari skripsi.",
};

export default function StuntingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="stn-app">{children}</div>
    </>
  );
}