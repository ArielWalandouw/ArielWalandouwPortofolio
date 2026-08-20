import type { Metadata } from "next";
import "./retail.css";

export const metadata: Metadata = {
  title: "Data Warehouse Retail — Star Schema & BI Dashboard",
  description:
    "Data warehouse ritel dengan skema bintang (fact_sales + dimensi), ETL, query SQL MySQL, dan dashboard Business Intelligence interaktif.",
};

export default function RetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <div className="rtl-app">{children}</div>
    </>
  );
}