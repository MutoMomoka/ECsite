import type { Product } from '../types/product'

export function getProductFolder(product: Product): 'women' | 'men' {
  // 1) product に gender/sex があるならそれを使う（あるならここをあなたのデータに合わせて）
  // @ts-ignore
  const g = (product.gender || product.sex || product.category)?.toString()?.toLowerCase()

  if (g?.includes('men')) return 'men'
  return 'women' // デフォルトは women
}
