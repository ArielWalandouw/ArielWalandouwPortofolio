export type RisikoKey = "rendah" | "sedang" | "tinggi";

export type RisikoMeta = {
  label: string;
  warna: string;
  rentang: string;
  saran: string;
};

export const RISIKO_ORDER: RisikoKey[] = ["rendah", "sedang", "tinggi"];

export const RISIKO_META: Record<RisikoKey, RisikoMeta> = {
  rendah: {
    label: "Risiko Rendah",
    warna: "#10b981",
    rentang: "probabilitas default < 5%",
    saran:
      "Profil kredit sehat. Layak untuk penawaran produk & plafon standar, tetap pantau rutin.",
  },
  sedang: {
    label: "Risiko Sedang",
    warna: "#f59e0b",
    rentang: "5% ≤ probabilitas < 10%",
    saran:
      "Butuh pengawasan lebih ketat. Pertimbangkan plafon lebih kecil, agunan, atau suku bunga disesuaikan risiko.",
  },
  tinggi: {
    label: "Risiko Tinggi",
    warna: "#ef4444",
    rentang: "probabilitas default ≥ 10%",
    saran:
      "Tingkat risiko kredit tinggi. Diperlukan verifikasi mendalam, mitigasi (agunan/penjamin), atau penolakan permohonan.",
  },
};

export type Summary = {
  total: number;
  kelas: number;
  baik: number;
  buruk: number;
  defaultRate: number;
  jumlahFitur: number;
  sumber: string;
  tahun: string;
  split: { train: number; test: number; metode: string };
  modelTerbaik: string;
  aucTerbaik: number;
  thresholdRendah: number;
  thresholdTinggi: number;
  imputasi: string[];
  metode: string;
};

export type ModelSkor = {
  nama: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  auc: number;
};

export type RocCurve = {
  nama: string;
  fpr: number[];
  tpr: number[];
};

export type Confusion = {
  nama: string;
  tn: number;
  fp: number;
  fn: number;
  tp: number;
};

export type Importance = {
  fitur: string;
  label: string | null;
  rf: number;
  gb: number;
  lrAbs: number;
  koef: number;
};

export type ModelHasil = {
  models: ModelSkor[];
  roc: RocCurve[];
  confusion: Confusion[];
  importance: Importance[];
};

export type DemoFeature = {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  default: number;
  mean: number;
  scale: number;
  coef: number;
};

export type Demo = {
  baseRate: number;
  thresholdRendah: number;
  thresholdTinggi: number;
  intercept: number;
  calA: number;
  calB: number;
  features: DemoFeature[];
};

export type DistribusiBucket = {
  label: string;
  total: number;
  defaultRate: number;
};

export type PastDueSerie = {
  nama: string;
  fitur: string;
  buckets: DistribusiBucket[];
};

export type Distribusi = {
  umur: DistribusiBucket[];
  revolving: DistribusiBucket[];
  pendapatan: DistribusiBucket[];
  pastDue: PastDueSerie[];
};

export const FITUR_LABEL: Record<string, string> = {
  RevolvingUtilizationOfUnsecuredLines: "Utilisasi Limit (Revolving)",
  age: "Usia",
  "NumberOfTime30-59DaysPastDueNotWorse": "Telat 30–59 Hari",
  DebtRatio: "Rasio Hutang / Pendapatan",
  MonthlyIncome: "Pendapatan Bulanan",
  NumberOfOpenCreditLinesAndLoans: "Kredit / Limit Aktif",
  NumberOfTimes90DaysLate: "Telat ≥90 Hari",
  NumberRealEstateLoansOrLines: "Kredit Properti (KPR)",
  "NumberOfTime60-89DaysPastDueNotWorse": "Telat 60–89 Hari",
  NumberOfDependents: "Jumlah Tanggungan",
};

export const MODEL_WARNA: Record<string, string> = {
  "Logistic Regression": "#0ea5e9",
  "Random Forest": "#0d9488",
  "Gradient Boosting": "#7c3aed",
};