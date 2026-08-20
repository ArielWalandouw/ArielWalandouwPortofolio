import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, "src", "app", "icon.svg");
const outDir = path.join(root, "public", "photo");

await sharp(src).resize(512, 512).png().toFile(path.join(outDir, "logo.png"));
await sharp(src).resize(128, 128).png().toFile(path.join(outDir, "logo-128.png"));

console.log("OK: logo.png (512x512)");
console.log("OK: logo-128.png (128x128)");