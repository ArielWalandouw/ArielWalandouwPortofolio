import fs from "node:fs";
import path from "node:path";

const seedDir = "D:/Kerja/BALAI BAHASA/Web/Kamus/kamus-manado/database/seeders";
const files = [
  "Arsitektur.csv",
  "Busana.csv",
  "fauna.csv",
  "Flora.csv",
  "keagamaan.csv",
  "kemaritiman.csv",
  "Kesenian.csv",
  "Kuliner.csv",
  "Organ.csv",
  "Penyakit.csv",
  "pertanian.csv",
  "sosial.csv",
];

function parseCsv(text) {
  const rows = [];
  let field = "";
  let inQuotes = false;
  const record = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ";") {
      record.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      record.push(field);
      field = "";
      if (record.length > 1 || record[0].trim() !== "") rows.push(record.slice());
      record.length = 0;
    } else {
      field += c;
    }
  }
  if (field.length > 0 || inQuotes) {
    record.push(field);
    if (record.length > 0) rows.push(record);
  }
  return rows;
}

const entries = [];
const seen = new Set();

for (const file of files) {
  const raw = fs.readFileSync(path.join(seedDir, file), "utf8");
  const rows = parseCsv(raw);
  if (rows.length === 0) continue;
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const kIndex = header.indexOf("kata");
  const aIndex = header.indexOf("arti");
  const bIndex = header.indexOf("bidang");
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const kata = (row[kIndex] ?? "").trim();
    const arti = (row[aIndex] ?? "").trim();
    const bidang = (row[bIndex] ?? "").trim();
    if (!kata || !arti || !bidang) continue;
    const key = kata.toLowerCase() + "|" + bidang.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({ kata, arti, bidang });
  }
}

entries.sort((a, b) => a.kata.localeCompare(b.kata, "id"));
const data = entries.map((e, i) => ({ id: i + 1, ...e }));

// strip any legacy BOM
if (data[0]) data[0].kata = data[0].kata.replace(/^\uFEFF/, "");

const outDir = path.join(process.cwd(), "src", "lib", "kamus");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "kamusData.json"),
  JSON.stringify(data, null, 0),
  "utf8"
);

console.log("Total entries:", data.length);
const byBidang = {};
for (const e of data) byBidang[e.bidang] = (byBidang[e.bidang] || 0) + 1;
console.log(byBidang);