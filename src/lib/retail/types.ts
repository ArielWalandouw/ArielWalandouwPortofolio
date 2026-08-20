export type SummaryRetail = {
  totalTrx: number;
  totalRevenue: number;
  totalQty: number;
  avgOrder: number;
  uniqueCustomer: number;
  jumlahProduk: number;
  jumlahCustomer: number;
  periode: string;
  sumber: string;
  metode: string;
};

export type SalesByMonth = {
  bulan: string;
  label: string;
  total: number;
  trx: number;
};

export type SalesByCategory = {
  kategori: string;
  total: number;
  trx: number;
  qty: number;
  pctRevenue: number;
};

export type SalesByRegion = {
  region: string;
  total: number;
  trx: number;
  avgOrder: number;
  pctRevenue: number;
};

export type SalesBySegment = {
  segment: string;
  total: number;
  trx: number;
  customer: number;
};

export type TopProduct = {
  produk: string;
  kategori: string;
  qty: number;
  total: number;
  avgUnit: number;
};

export type SchemaTable = {
  nama: string;
  tipe: "fact" | "dimension";
  kolom: { nama: string; tipe: string }[];
};

export type SchemaQuery = {
  judul: string;
  sql: string;
};

export type SchemaRetail = {
  tables: SchemaTable[];
  queries: SchemaQuery[];
};

export const KATEGORI_WARNA: Record<string, string> = {
  Elektronik: "#2563eb",
  Fashion: "#7c3aed",
  "Makanan & Minuman": "#f59e0b",
  "Kesehatan & Kecantikan": "#10b981",
  "Peralatan Rumah": "#0d9488",
};

export const SEGMEN_WARNA: Record<string, string> = {
  Bronze: "#d97706",
  Silver: "#64748b",
  Gold: "#eab308",
  Platinum: "#334155",
};