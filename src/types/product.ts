// src/types/product.ts

// 性別タブ用
export type Gender = 'women' | 'men' | 'kids' | 'goods'

// カテゴリ用
export type Category =
  | 'tops'
  | 'bottoms'
  | 'outer'
  | 'onepiece'
  | 'skirt'
  | 'shoes'
  | 'bag'
  | 'accessories'

// トレンド用
export type TrendType = 'winter' | 'men' | 'women' | 'holiday' | 'food'

// ✅ Product は「imageUrl を正式採用」
// - products.json 側に imageUrl を必ず入れる運用にすると大量追加が楽になります
// - imageId は「過去互換」や「命名規則で自動生成したい」場合に残してOK
export type Product = {
  id: number
  name: string
  price: number

  // ✅ 画像パス（例: "/women/boots.jpg"）
  // ここを唯一の参照先にする
  imageUrl: string

  description: string

  // 絞り込み用（任意）
  gender?: Gender
  category?: Category
  trendType?: TrendType
  brand?: string

  // ✅ 互換用に残す（今後不要なら削除してOK）
  imageId?: number
}
