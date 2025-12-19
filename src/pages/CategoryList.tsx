// src/pages/CategoryList.tsx
import { useParams } from 'react-router-dom'
import { useDelayedNavigate } from '../context/TransitionContext'

import { useState, useMemo } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import type { Category } from '../types/product'

const categoryTabs: { id: Category; label: string }[] = [
  { id: 'tops', label: 'トップス' },
  { id: 'bottoms', label: 'ボトムス' },
  { id: 'outer', label: 'アウター' },
  { id: 'shoes', label: 'シューズ' },
  { id: 'accessories', label: 'アクセサリー' },
]

export default function CategoryList() {
  const { id } = useParams<{ id: Category }>()
  const activeCategory: Category = id ?? 'tops'
  const navigate = useDelayedNavigate()

  const { products, loading, error } = useProducts()
  const [keyword, setKeyword] = useState('')

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        // カテゴリがまだデータに入っていない場合は全表示
        if (p.category && p.category !== activeCategory) return false

        if (keyword.trim()) {
          const q = keyword.trim().toLowerCase()
          const text = `${p.name} ${p.description}`.toLowerCase()
          if (!text.includes(q)) return false
        }
        return true
      }),
    [products, activeCategory, keyword]
  )

  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">カテゴリ一覧</h2>

      {/* カテゴリタブ */}
      <div className="flex flex-wrap gap-2 text-xs">
        {categoryTabs.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate(`/category/${c.id}`)}
            className={`rounded-full px-3 py-1 ${
              activeCategory === c.id
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* このカテゴリ内でのキーワード検索 */}
      <div className="w-full max-w-xs">
        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="このカテゴリから探す"
          className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
        />
      </div>

      {/* 商品一覧 */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {!filtered.length && (
          <p className="text-sm text-slate-500 col-span-full">
            条件に一致する商品が見つかりませんでした。
          </p>
        )}
      </div>
    </section>
  )
}
