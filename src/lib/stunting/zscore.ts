import { whoTable } from "./who";
import type { WhoRow } from "./who";
import { GIZI_META } from "./types";
import type { GiziKey } from "./types";

export type HasilKlasifikasi = {
  bulan: number;
  median: number;
  sd: number;
  z: number;
  kategori: GiziKey;
  label: string;
  warna: string;
  rentang: string;
  saran: string;
};

export function interpolasiRow(
  tabel: WhoRow[],
  bulan: number
): { M: number; SD: number } {
  if (tabel.length === 0) return { M: 0, SD: 0 };
  const bawah = Math.floor(bulan);
  const atas = Math.ceil(bulan);
  if (bawah === atas || atas >= tabel.length) {
    const row = tabel[Math.max(0, Math.min(bawah, tabel.length - 1))];
    return { M: row.M, SD: row.SD };
  }
  const a = tabel[bawah];
  const b = tabel[atas];
  const t = bulan - bawah;
  return {
    M: a.M + (b.M - a.M) * t,
    SD: a.SD + (b.SD - a.SD) * t,
  };
}

export function klasifikasiStunting(
  jenisKelamin: "laki-laki" | "perempuan",
  umurBulan: number,
  tinggiCm: number
): HasilKlasifikasi {
  const bulan = Math.max(0, Math.min(60, umurBulan));
  const { M, SD } = interpolasiRow(whoTable(jenisKelamin), bulan);
  const z = (tinggiCm - M) / SD;

  let kategori: GiziKey;
  if (z < -3) kategori = "severely stunted";
  else if (z < -2) kategori = "stunted";
  else if (z <= 1) kategori = "normal";
  else kategori = "tinggi";

  const meta = GIZI_META[kategori];
  return {
    bulan,
    median: M,
    sd: SD,
    z,
    kategori,
    label: meta.label,
    warna: meta.warna,
    rentang: meta.rentang,
    saran: meta.saran,
  };
}

export const fmtZ = (z: number) => `${z >= 0 ? "+" : ""}${z.toFixed(2)}`;