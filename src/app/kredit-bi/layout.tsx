import type { Metadata } from "next";
import "./kredit-bi.css";

export const metadata: Metadata = {
  title: "Credit Risk Analytics BI",
  description:
    "Analisis BI risiko kredit 150.000 nasabah — ETL CSV ke MySQL, query SQL analitik, dan dashboard default rate per segmen dari dataset Give Me Some Credit (FICO).",
};

export default function KreditBiLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="kbi-app">{children}</div>
    </>
  );
}