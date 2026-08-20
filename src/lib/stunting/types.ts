export type GiziKey = "severely stunted" | "stunted" | "normal" | "tinggi";

export type GiziMeta = {
  label: string;
  warna: string;
  rentang: string;
  saran: string;
};

export const GIZI_ORDER: GiziKey[] = [
  "severely stunted",
  "stunted",
  "normal",
  "tinggi",
];

export const GIZI_META: Record<GiziKey, GiziMeta> = {
  "severely stunted": {
    label: "Sangat Pendek (Severely Stunted)",
    warna: "#ef4444",
    rentang: "z < −3 SD",
    saran:
      "Perlu pemeriksaan dan intervensi gizi segera oleh tenaga kesehatan untuk mencegah dampak jangka panjang.",
  },
  stunted: {
    label: "Pendek (Stunted)",
    warna: "#f59e0b",
    rentang: "−3 SD ≤ z < −2 SD",
    saran:
      "Indikasi risiko stunting. Disarankan pemantauan tumbuh kembang dan konsultasi ke posyandu/puskesmas terdekat.",
  },
  normal: {
    label: "Normal",
    warna: "#10b981",
    rentang: "−2 SD ≤ z ≤ +1 SD",
    saran:
      "Pertumbuhan sesuai standar. Pertahankan gizi seimbang, ASI eksklusif, imunisasi, dan pemantauan rutin.",
  },
  tinggi: {
    label: "Tinggi",
    warna: "#0ea5e9",
    rentang: "z > +1 SD",
    saran:
      "Tinggi badan di atas rata-rata standar. Tetap pantau pertumbuhan secara berkala.",
  },
};

export type Summary = {
  total: number;
  kelas: number;
  laki: number;
  perempuan: number;
  umurMin: number;
  umurMax: number;
  tinggiMin: number;
  tinggiMax: number;
  sumber: string;
  tahun: number;
  distribusiGizi: Record<GiziKey, number>;
};

export type PerBulan = {
  bulan: number;
  total: number;
  stunting: number;
  pctStunting: number;
  meanTinggiLaki: number | null;
  meanTinggiPerempuan: number | null;
};

export type GiziUmur = {
  label: string;
  total: number;
  counts: Record<GiziKey, number>;
};

export type HistogramTinggi = {
  label: string;
  counts: Record<GiziKey, number>;
};

export type ModelSkor = {
  nama: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  auc: number;
};

export type ModelHasil = {
  uji: number;
  metode: string;
  label: Record<GiziKey, string>;
  models: ModelSkor[];
};