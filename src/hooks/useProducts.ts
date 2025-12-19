// src/hooks/useProducts.ts
import { useEffect, useState } from 'react'
import type { Product } from '../types/product'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = new URL('../data/products.json', import.meta.url).href

    async function load() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch(url)
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`)
        }

        const data = (await res.json()) as Product[]
        setProducts(data)
      } catch (e) {
        console.error(e)
        setError('商品データの読み込みに失敗しました。')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return { products, loading, error }
}
