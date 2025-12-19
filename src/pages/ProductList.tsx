// src/pages/ProductList.tsx
import { useLocation } from 'react-router-dom'
import { useDelayedNavigate } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import { useListDelay } from '../hooks/useListDelay'
import type { Gender, Category } from '../types/product'

/* =====================
   Filter 用の型（all を含める）
===================== */
type GenderFilter = 'all' | Gender
type CategoryFilter = 'all' | Category

/* =====================
   フィルタ UI 定義
===================== */
const genderOptions: { id: GenderFilter; label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'women', label: 'WOMEN' },
  { id: 'men', label: 'MEN' },
  { id: 'kids', label: 'KIDS' },
  { id: 'goods', label: 'GOODS' },
]

const categoryOptions: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'tops', label: 'トップス' },
  { id: 'bottoms', label: 'ボトムス' },
  { id: 'outer', label: 'アウター' },
  { id: 'shoes', label: 'シューズ' },
  { id: 'accessories', label: 'アクセサリー' },
]

/* =====================
   Component
===================== */
export default function ProductList() {
  const location = useLocation()
  const navigate = useDelayedNavigate()
  const { products, loading, error } = useProducts()

  // 実験用遅延
  const listReady = useListDelay(location.search)

  // クエリ取得
  const query = new URLSearchParams(location.search)
  const keyword = (query.get('q') ?? '').trim()
  const gender = (query.get('gender') as GenderFilter | null) ?? 'all'
  const category = (query.get('category') as CategoryFilter | null) ?? 'all'

  /* =====================
     ローディング
  ===================== */
  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>

  if (!listReady) {
    return (
      <div className="flex justify-center items-center py-16">
        <Spinner />
      </div>
    )
  }

  /* =====================
     フィルタ処理
  ===================== */
  const lowerKeyword = keyword.toLowerCase()

  const filtered = products.filter((p) => {
    const matchesKeyword =
      !lowerKeyword ||
      p.name.toLowerCase().includes(lowerKeyword) ||
      p.description.toLowerCase().includes(lowerKeyword) ||
      (p.brand && p.brand.toLowerCase().includes(lowerKeyword))

    const matchesGender =
      gender === 'all' || !p.gender ? true : p.gender === gender

    const matchesCategory =
      category === 'all' || !p.category ? true : p.category === category

    return matchesKeyword && matchesGender && matchesCategory
  })

  /* =====================
     フィルタ更新（ここが setFilter）
  ===================== */
  const setFilter = (next: {
    gender?: GenderFilter
    category?: CategoryFilter
  }) => {
    const q = new URLSearchParams(location.search)

    if (next.gender !== undefined) {
      if (next.gender === 'all') q.delete('gender')
      else q.set('gender', next.gender)
    }

    if (next.category !== undefined) {
      if (next.category === 'all') q.delete('category')
      else q.set('category', next.category)
    }

    navigate(`/products${q.toString() ? `?${q.toString()}` : ''}`)
  }

  const handleClear = () => {
    navigate('/products')
  }

  /* =====================
     Render
  ===================== */
  return (
    <section className="space-y-6">
      {/* ヘッダー */}
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">商品一覧</h2>
          {keyword && (
            <p className="text-xs text-slate-500 mt-1">
              「{keyword}」の検索結果（{filtered.length}件）
            </p>
          )}
        </div>

        {(gender !== 'all' || category !== 'all' || keyword) && (
          <button
            onClick={handleClear}
            className="text-xs text-slate-500 border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-50"
          >
            条件をクリア
          </button>
        )}
      </header>

      {/* 性別フィルタ */}
      <div className="flex gap-2 flex-wrap">
        {genderOptions.map((g) => {
          const active = gender === g.id
          return (
            <button
              key={g.id}
              onClick={() => setFilter({ gender: g.id })}
              className={`rounded-full px-4 py-1.5 text-xs border ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {g.label}
            </button>
          )
        })}
      </div>

      {/* カテゴリフィルタ */}
      <div className="flex gap-2 flex-wrap">
        {categoryOptions.map((c) => {
          const active = category === c.id
          return (
            <button
              key={c.id}
              onClick={() => setFilter({ category: c.id })}
              className={`rounded-full px-4 py-1.5 text-xs border ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      {/* 一覧 */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500">
          条件に一致する商品が見つかりませんでした。
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
