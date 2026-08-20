import whoRaw from "./who.json";

export type WhoRow = {
  m: number;
  M: number;
  S: number;
  SD: number;
};

export type WhoTable = {
  sumber: string;
  satuan: string;
  catatan: string;
  boys: WhoRow[];
  girls: WhoRow[];
};

export const WHO = whoRaw as WhoTable;

export function whoTable(
  jenisKelamin: "laki-laki" | "perempuan"
): WhoRow[] {
  return jenisKelamin === "laki-laki" ? WHO.boys : WHO.girls;
}