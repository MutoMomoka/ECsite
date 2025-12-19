// src/components/TrendSection.tsx
import { DelayedLink as Link } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import Spinner from './Spinner'
import ProductCard from './ProductCard'
import type { TrendType } from '../types/product'

const trends: { type: TrendType; label: string }[] = [
  { type: 'winter', label: '冬のトレンド' },
  { type: 'men', label: 'メンズトレンド' },
  { type: 'women', label: 'ウィメンズトレンド' },
  { type: 'holiday', label: 'ホリデーコスメ' },
  { type: 'food', label: 'ご飯・フード' },
]

export default function TrendSection() {
  const { products, loading, error } = useProducts()

  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>
  if (!products.length)
    return <p className="text-sm text-slate-500">商品が見つかりませんでした。</p>

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-800">トレンド</h2>
        <span className="text-xs text-slate-500">
          ※ ダミーでトレンド商品を表示しています
        </span>
      </div>

      <div className="grid gap-4">
        {trends.map((trend) => {
          const trendProducts = products
            .filter((p) => p.trendType === trend.type)
            .slice(0, 4) // ホームでは最大4件だけ

          if (!trendProducts.length) return null

          return (
            <div key={trend.type} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700">
                  {trend.label}
                </h3>
                <Link
                  to={`/trend/${trend.type}`}
                  className="text-xs text-blue-600 hover:underline"
                >
                  もっと見る
                </Link>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                {trendProducts.map((p) => (
                  <div
                    key={p.id}
                    className="snap-start shrink-0 w-[220px] sm:w-[240px] lg:w-[260px]"
                  >
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
