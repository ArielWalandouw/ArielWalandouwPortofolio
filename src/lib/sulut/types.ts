export type KabupatenSulut = {
  kode: number;
  kabupaten: string;
  cnrTb: number;
  tcTb: number;
  tbAnak: number;
  apiMalaria: number;
  sanitasi: number;
  stbm: number;
  airMinum: number;
  tfu: number;
  dokter: number;
  perawat: number;
  bidan: number;
  skorTb: number;
  skorPenyakit: number;
  skorLingkungan: number;
  skorSdmk: number;
  indeks: number;
  klaster: string;
};

export type SummarySulut = {
  tahun: string;
  provinsi: string;
  sumber: string;
  jumlahKab: number;
  jumlahPenduduk: number | null;
  medianIndeks: number;
  indeksTertinggi: { kabupaten: string; indeks: number };
  indeksTerendah: { kabupaten: string; indeks: number };
  distribusiKlaster: Record<string, number>;
  klaster: string[];
  fitur: string[];
};

export const KLASTER_WARNA: Record<string, string> = {
  "Sehat Tinggi": "#10b981",
  Sehat: "#0ea5e9",
  Menengah: "#f59e0b",
  Rentan: "#ef4444",
};

export const KLASTER_URUTAN = ["Sehat Tinggi", "Sehat", "Menengah", "Rentan"];