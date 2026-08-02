export type KataBidang =
  | "Keagamaan"
  | "Sosial Kemasyarakatan"
  | "Pertanian"
  | "Kemaritiman"
  | "Flora"
  | "Fauna"
  | "Arsitektur"
  | "Mode dan Busana"
  | "Kuliner"
  | "Kesenian"
  | "Penyakit dan Pengobatan"
  | "Keadaan dan Organ Tubuh";

export const DAFTAR_BIDANG: string[] = [
  "Keagamaan",
  "Sosial Kemasyarakatan",
  "Pertanian",
  "Kemaritiman",
  "Flora",
  "Fauna",
  "Arsitektur",
  "Mode dan Busana",
  "Kuliner",
  "Kesenian",
  "Penyakit dan Pengobatan",
  "Keadaan dan Organ Tubuh",
];

export type KamusEntry = {
  id: number;
  kata: string;
  arti: string;
  bidang: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
};

export type KeywordReq = {
  id: number;
  kata: string;
  arti: string;
  bidang: string;
  status: "pending" | "approved" | "rejected";
};