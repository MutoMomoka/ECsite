// src/components/RankingSection.tsx
import { DelayedLink as Link } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import Spinner from './Spinner'
import ProductCard from './ProductCard'
import type { Product } from '../types/product'

type GenderRowProps = {
  label: string
  products: Product[]
  viewMoreTo: string
}

function GenderRow({ label, products, viewMoreTo }: GenderRowProps) {
  if (!products.length) {
    return null
  }

  // そのまま受け取った配列を使う（ダブりで水増ししない）
  const list = products

  return (
    <div className="space-y-2">
      {/* 見出し＋もっと見る */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">{label}</h3>
        <Link
          to={viewMoreTo}
          className="text-xs text-blue-500 hover:underline"
        >
          もっと見る
        </Link>
      </div>

      {/* 横スクロールのカード群 */}
      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        {list.map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-[220px] sm:w-[240px] lg:w-[260px]"
          >
            <div className="h-full">
              <ProductCard product={p} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RankingSection() {
  const { products, loading, error } = useProducts()

  if (loading) {
    return <Spinner />
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>
  }

  if (!products.length) {
    return <p className="text-sm text-slate-500">商品が見つかりませんでした。</p>
  }

  // 本来は売上順などでソートする想定
  const menSource = products.filter((p) => p.gender === 'men')
  const womenSource = products.filter((p) => p.gender === 'women')

  // ホームでは「上位 10 件だけ」出すように制限（ダブりなし）
  const menRanking = menSource.slice(0, 10)
  const womenRanking = womenSource.slice(0, 10)

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-800">ランキング</h2>
        {/* ダブりをなくしたので注意文は削除してOK */}
      </div>

      <div className="space-y-6">
        <GenderRow
          label="メンズ"
          products={menRanking}
          viewMoreTo="/ranking/men"
        />
        <GenderRow
          label="ウィメンズ"
          products={womenRanking}
          viewMoreTo="/ranking/women"
        />
      </div>
    </section>
  )
}
