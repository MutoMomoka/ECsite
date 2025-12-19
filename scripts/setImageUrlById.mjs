// scripts/setImageUrlById.mjs
import fs from "fs"
import path from "path"

const PRODUCTS_PATH = path.resolve("src/data/products.json")

// ✅ women: 52〜112 の imageId → 画像パス対応
const WOMEN_IMAGE_MAP = {
  52: "/women/coat9.jpg",
  53: "/women/coat10.jpg",
  54: "/women/coat11.jpg",
  55: "/women/coat12.jpg",
  56: "/women/coat13.jpg",
  57: "/women/coat14.jpg",
  58: "/women/coat15.jpg",
  59: "/women/coat16.jpg",
  60: "/women/coat17.jpg",
  61: "/women/coat18.jpg",
  62: "/women/coat19.jpg",
  63: "/women/coat20.jpg",
  64: "/women/coat21.jpg",
  65: "/women/coat22.jpg",
  66: "/women/coat23.jpg",
  67: "/women/coat24.jpg",
  68: "/women/coat25.jpg",
  69: "/women/coat26.jpg",
  70: "/women/coat27.jpg",
  71: "/women/coat28.jpg",
  72: "/women/coat29.jpg",

  73: "/women/boots4.jpg",
  74: "/women/boots5.jpg",
  75: "/women/boots6.jpg",
  76: "/women/boots7.jpg",
  77: "/women/boots8.jpg",
  78: "/women/boots9.jpg",
  79: "/women/boots10.jpg",
  80: "/women/boots11.jpg",
  81: "/women/boots12.jpg",
  82: "/women/boots13.jpg",
  83: "/women/boots14.jpg",
  84: "/women/boots15.jpg",
  85: "/women/boots16.jpg",
  86: "/women/boots17.jpg",
  87: "/women/boots18.jpg",
  88: "/women/boots19.jpg",
  89: "/women/boots20.jpg",
  90: "/women/boots21.jpg",
  91: "/women/boots22.jpg",
  92: "/women/boots23.jpg",
  93: "/women/boots24.jpg",
  94: "/women/boots25.jpg",
  95: "/women/boots26.jpg",
  96: "/women/boots27.jpg",
  97: "/women/boots28.jpg",

  98: "/women/shoes4.jpg",
  99: "/women/shoes5.jpg",
  100: "/women/shoes6.jpg",
  101: "/women/shoes7.jpg",
  102: "/women/shoes8.jpg",
  103: "/women/shoes9.jpg",
  104: "/women/shoes10.jpg",
  105: "/women/shoes11.jpg",
  106: "/women/shoes12.jpg",
  107: "/women/shoes13.jpg",
  108: "/women/shoes14.jpg",
  109: "/women/shoes15.jpg",
  110: "/women/shoes16.jpg",
  111: "/women/shoes17.jpg",
  112: "/women/shoes18.jpg",
}

// public 配下に実ファイルがあるかチェックする（例: /women/coat9.jpg → public/women/coat9.jpg）
function existsInPublic(urlPath) {
  const rel = urlPath.startsWith("/") ? urlPath.slice(1) : urlPath
  const filePath = path.resolve("public", rel)
  return fs.existsSync(filePath)
}

function main() {
  if (!fs.existsSync(PRODUCTS_PATH)) {
    console.error("❌ products.json が見つかりません:", PRODUCTS_PATH)
    process.exit(1)
  }

  const raw = fs.readFileSync(PRODUCTS_PATH, "utf-8")
  const products = JSON.parse(raw)

  let updated = 0
  const missing = []

  for (const p of products) {
    // ✅ women かつ imageId 52〜112 のものだけ更新
    if (p.gender === "women" && WOMEN_IMAGE_MAP[p.imageId]) {
      const url = WOMEN_IMAGE_MAP[p.imageId]
      p.imageUrl = url
      updated++

      // 実ファイルが無い場合はログに積む
      if (!existsInPublic(url)) missing.push(url)
    }
  }

  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2), "utf-8")

  console.log(`✅ 更新しました: ${updated} 件 (women 52〜112)`)

  if (missing.length) {
    console.log("⚠️ public に見つからない画像パス（ファイル名/場所を確認）:")
    for (const m of [...new Set(missing)]) console.log("  -", m)
  } else {
    console.log("✅ 画像ファイルも public に存在しています")
  }
}

main()
