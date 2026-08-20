import { RISIKO_META } from "./types";
import type { Demo, RisikoKey } from "./types";

export type Faktor = {
  key: string;
  label: string;
  nilai: number;
  kontribusi: number;
  arah: "naik" | "turun";
};

export type HasilPrediksi = {
  probabilitas: number;
  probabilitasPct: number;
  kategori: RisikoKey;
  label: string;
  warna: string;
  saran: string;
  rentang: string;
  faktor: Faktor[];
  pendorong: Faktor[];
  peredam: Faktor[];
};

export function prediksiRisiko(
  demo: Demo,
  nilai: Record<string, number>
): HasilPrediksi {
  let logit = demo.intercept;
  const faktor: Faktor[] = [];

  for (const f of demo.features) {
    const x = nilai[f.key];
    const z = (x - f.mean) / f.scale;
    const kontribusi = f.coef * z;
    logit += kontribusi;
    faktor.push({
      key: f.key,
      label: f.label,
      nilai: x,
      kontribusi,
      arah: kontribusi >= 0 ? "naik" : "turun",
    });
  }

  // Probabilitas dikalibrasi Platt (sigmoid calibration): p = sigmoid(a * logit + b)
  const logitCal = demo.calA * logit + demo.calB;
  const probabilitas = 1 / (1 + Math.exp(-logitCal));

  let kategori: RisikoKey;
  if (probabilitas < demo.thresholdRendah) kategori = "rendah";
  else if (probabilitas < demo.thresholdTinggi) kategori = "sedang";
  else kategori = "tinggi";

  const urut = [...faktor].sort((a, b) => b.kontribusi - a.kontribusi);
  const pendorong = urut.filter((f) => f.kontribusi > 0).slice(0, 3);
  const peredam = [...urut].reverse().filter((f) => f.kontribusi < 0).slice(0, 3);

  const meta = RISIKO_META[kategori];

  return {
    probabilitas,
    probabilitasPct: probabilitas * 100,
    kategori,
    label: meta.label,
    warna: meta.warna,
    saran: meta.saran,
    rentang: meta.rentang,
    faktor,
    pendorong,
    peredam,
  };
}