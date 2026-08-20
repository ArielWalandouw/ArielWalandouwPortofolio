export type SummaryKreditBi = {
  total: number;
  kelas: number;
  baik: number;
  buruk: number;
  defaultRate: number;
  sumber: string;
  tahun: string;
  metode: string;
};

export type DistribusiKey = {
  label: string;
  total: number;
  defaultRate: number;
};

export type DistribusiKreditBi = {
  umur: DistribusiKey[];
  revolving: DistribusiKey[];
  pendapatan: DistribusiKey[];
  tanggungan: DistribusiKey[];
  pastDue30: DistribusiKey[];
  pastDue90: DistribusiKey[];
  debtRatio: DistribusiKey[];
};

export type SqlKreditBi = {
  etl: string;
  queries: { judul: string; sql: string }[];
};

export const KATEGORI_WARNA: Record<string, string> = {
  umur: "#2563eb",
  revolving: "#0d9488",
  pendapatan: "#f59e0b",
  tanggungan: "#7c3aed",
  pastDue30: "#ef4444",
  pastDue90: "#dc2626",
  debtRatio: "#059669",
};