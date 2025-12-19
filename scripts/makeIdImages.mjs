// scripts/makeIdImages.mjs
import fs from "node:fs";
import path from "node:path";

const PRODUCTS_PATH = path.resolve("src/data/products.json");

// products.json は imageUrl を持っている前提
const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf-8"));

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

let copied = 0;
let skipped = 0;

for (const p of products) {
  const gender = p.gender;
  const imageId = p.imageId;
  const imageUrl = p.imageUrl;

  // kids/goods は今回対象外（必要なら後で追加）
  if (gender !== "women" && gender !== "men") {
    skipped++;
    continue;
  }

  // imageUrl が無い or /noimage.jpg のものはコピーできない
  if (!imageUrl || imageUrl === "/noimage.jpg") {
    skipped++;
    continue;
  }

  // 例) /women/boots.jpg → public/women/boots.jpg
  const srcFile = path.resolve("public", imageUrl.replace(/^\//, ""));
  const destDir = path.resolve("public", gender);
  const destFile = path.resolve(destDir, `${imageId}.jpg`);

  ensureDir(destDir);

  if (!fs.existsSync(srcFile)) {
    console.warn("⚠️ source not found:", srcFile, "for product id:", p.id);
    skipped++;
    continue;
  }

  fs.copyFileSync(srcFile, destFile);
  copied++;
}

console.log(`✅ copied: ${copied}`);
console.log(`⏭️ skipped: ${skipped}`);
console.log("✅ done");
