import fs from "fs";

// 入力/出力ファイル（必要ならパスを合わせてください）
const INPUT = 'src/data/products.json'
const OUTPUT = 'src/data/products.withImageUrl.json'

// ProductCard.tsx の対応表をここに写経（いま貼ってくれた内容）
const WOMEN_IMAGE_MAP = {
  1: "/women/boots.jpg",
  2: "/women/boots1.jpg",
  3: "/women/coat.jpg",
  4: "/women/coat1.jpg",
  5: "/women/coat2.jpg",
  6: "/women/nit.jpg",
  7: "/women/nit1.jpg",
  8: "/women/nit2.jpg",
  9: "/women/nit3.jpg",
  10: "/women/pant.jpg",
  11: "/women/pant1.jpg",
  12: "/women/pant2.jpg",
  13: "/women/scart.jpg",
  14: "/women/scart1.jpg",
  15: "/women/shart.jpg",
  16: "/women/shoes.jpg",
  17: "/women/shoes1.jpg",
  18: "/women/swet.jpg",
  19: "/women/dress.jpg",
  20: "/women/nit4.jpg",
  21: "/women/pant3.jpg",
  22: "/women/shart1.jpg",
  23: "/women/dress1.jpg",
  24: "/women/scart2.jpg",
  25: "/women/boots2.jpg",
  26: "/women/boots3.jpg",
  27: "/women/coat4.jpg",
  28: "/women/coat5.jpg",
  29: "/women/coat6.jpg",
  30: "/women/coat7.jpg",
  31: "/women/coat8.jpg",
  32: "/women/dress2.jpg",
  33: "/women/dress3.jpg",
  34: "/women/dress4.jpg",
  35: "/women/dress5.jpg",
  36: "/women/nit5.jpg",
  37: "/women/nit6.jpg",
  38: "/women/nit7.jpg",
  39: "/women/nit8.jpg",
  40: "/women/nit9.jpg",
  41: "/women/nit10.jpg",
  42: "/women/nit11.jpg",
  43: "/women/scart3.jpg",
  44: "/women/scart4.jpg",
  45: "/women/scart5.jpg",
  46: "/women/shart2.jpg",
  47: "/women/shart3.jpg",
  48: "/women/shart4.jpg",
  49: "/women/shart5.jpg",
  50: "/women/shoes2.jpg",
  51: "/women/shoes3.jpg",
};

const MEN_IMAGE_MAP = {
  1001: "/men/m_coat.jpg",
  1002: "/men/m_coat1.jpg",
  1003: "/men/m_coat2.jpg",
  1004: "/men/m_coat3.jpg",
  1005: "/men/m_coat4.jpg",
  1006: "/men/m_coat5.jpg",
  1007: "/men/m_coat6.jpg",
  1008: "/men/m_coat7.jpg",
  1009: "/men/m_nit.jpg",
  1010: "/men/m_nit1.jpg",
  1011: "/men/m_pant.jpg",
  1012: "/men/m_pant1.jpg",
  1013: "/men/m_pant2.jpg",
  1014: "/men/m_sandals.jpg",
  1015: "/men/m_shart.jpg",
  1016: "/men/m_shart1.jpg",
  1017: "/men/m_shart2.jpg",
  1018: "/men/m_shoes.jpg",
  1019: "/men/m_shoes1.jpg",
  1020: "/men/m_shoes2.jpg",
  1021: "/men/m_shoes3.jpg",
  1022: "/men/m_swet.jpg",
  1023: "/men/m_swet1.jpg",
  1024: "/men/m_swet2.jpg",
};

const NO_IMAGE = "/noimage.jpg";

const raw = fs.readFileSync(INPUT, "utf-8");
const products = JSON.parse(raw);

const withImageUrl = products.map((p) => {
  const imageId = p.imageId;
  let imageUrl = NO_IMAGE;

  if (p.gender === "women") imageUrl = WOMEN_IMAGE_MAP[imageId] ?? NO_IMAGE;
  if (p.gender === "men") imageUrl = MEN_IMAGE_MAP[imageId] ?? NO_IMAGE;

  // imageUrl を必ず入れる（あなたの Product 型が imageUrl 必須のため）
  return { ...p, imageUrl };
});

fs.writeFileSync(OUTPUT, JSON.stringify(withImageUrl, null, 2), "utf-8");
console.log(`✅ wrote: ${OUTPUT}`);
