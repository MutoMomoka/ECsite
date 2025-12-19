// src/pages/TrendList.tsx
import { useParams } from 'react-router-dom'
import { DelayedLink as Link } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import Spinner from '../components/Spinner'
import ProductCard from '../components/ProductCard'
import type { TrendType } from '../types/product'

const trendTabs: { type: TrendType; label: string }[] = [
  { type: 'winter', label: '冬のトレンド' },
  { type: 'men', label: 'メンズトレンド' },
  { type: 'women', label: 'ウィメンズトレンド' },
  { type: 'holiday', label: 'ホリデーコスメ' },
  { type: 'food', label: 'ご飯・フード' },
]

export default function TrendList() {
  const params = useParams<{ type: TrendType }>()
  const currentType = params.type ?? 'winter'
  const { products, loading, error } = useProducts()

  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>

  const currentTrend =
    trendTabs.find((t) => t.type === currentType) ?? trendTabs[0]

  const filtered = products.filter((p) => p.trendType === currentTrend.type)

  return (
    <section className="space-y-4">
      {/* タイトル */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">トレンド</h2>
        <p className="text-xs text-slate-500">
          {currentTrend.label}（{filtered.length}件）
        </p>
      </div>

      {/* タブ */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {trendTabs.map((tab) => {
          const active = tab.type === currentTrend.type
          return (
            <Link
              key={tab.type}
              to={`/trend/${tab.type}`}
              className={
                'px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap border ' +
                (active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50')
              }
            >
              {tab.label}
            </Link>
          )
        })}
      </div>

      {/* 一覧 */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500">
          このトレンドに紐づく商品がまだ登録されていません。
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
