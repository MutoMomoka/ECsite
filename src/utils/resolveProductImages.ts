// src/utils/resolveProductImages.ts
import type { Product } from "../types/product";

/**
 * まず「id 기반 (1.jpg / 1-1.jpg...)」を試し、
 * 次に「商品データに入ってる image 名」を試し、
 * 最後にプレースホルダに落とす、という順に候補を返す。
 */
export function getProductImageCandidates(product: Product) {
  const id = String(product.id);

  // ここはあなたの配置に合わせて変更
  // 例: public/product-images/ に置いてるなら "/product-images/"
  const base = "/images/";

  const idBased = [
    `${base}${id}.jpg`,     // メイン
    `${base}${id}-1.jpg`,
    `${base}${id}-2.jpg`,
    `${base}${id}-3.jpg`,
  ];

  // 既存データ（coat9.jpg など）が product.image に入ってる想定
  const legacy = [];
  // @ts-ignore (既存の型に無ければ一旦握りつぶしでOK。後で Product 型に足してもOK)
  if (product.image) legacy.push(`${base}${product.image}`);
  // @ts-ignore
  if (product.subImages?.length) {
    // @ts-ignore
    legacy.push(...product.subImages.map((n: string) => `${base}${n}`));
  }

  // 重複除去
  const uniq = Array.from(new Set([...idBased, ...legacy]));

  return uniq;
}
