export type Kabupaten = {
  kodeProv: number;
  provinsi: string;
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
  pcaX: number;
  pcaY: number;
};

export type Provinsi = {
  provinsi: string;
  kabCount: number;
  meanIndeks: number;
  minIndeks: number;
  maxIndeks: number;
  meanDokter: number;
  meanCnrTb: number;
  meanApi: number;
  meanSanitasi: number;
  meanStbm: number;
};

export type KlasterProfil = {
  nama: string;
  jumlah: number;
  meanIndeks: number;
  profil: {
    tb: number;
    penyakit: number;
    lingkungan: number;
    sdmk: number;
  };
  rekomendasi: string;
};

export type Summary = {
  tahun: number;
  sumber: string;
  jumlahKab: number;
  jumlahProv: number;
  medianIndeks: number;
  indeksTerendah: { kabupaten: string; provinsi: string; indeks: number };
  indeksTertinggi: { kabupaten: string; provinsi: string; indeks: number };
  medianDokter: number;
  medianCnrTb: number;
  silhouette: number;
  kKlaster: number;
  fitur: string[];
  direksi: Record<string, string>;
};

export const KLASTER_WARNA: Record<string, string> = {
  "Sangat Sehat": "#0ea5e9",
  "Sehat Tinggi": "#10b981",
  Sehat: "#10b981",
  Menengah: "#f59e0b",
  Rentan: "#ef4444",
};

export const KLASTER_URUTAN = ["Sangat Sehat", "Sehat Tinggi", "Sehat", "Menengah", "Rentan"];
