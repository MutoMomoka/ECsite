// src/pages/BrandDetail.tsx
import { useParams } from 'react-router-dom'
import { DelayedLink as Link } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import Spinner from '../components/Spinner'
import ProductCard from '../components/ProductCard'
import { brands } from '../data/brands'

export default function BrandDetail() {
  const { id } = useParams<{ id: string }>()
  const { products, loading, error } = useProducts()

  const brand = brands.find((b) => b.id === id)
  const brandName = brand?.name ?? '不明なブランド'

  const brandProducts = products.filter((p) => p.brand === brandName)

  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>

  return (
    <section className="space-y-6">
      {/* パンくず & 戻る */}
      <div className="flex justify-between items-center text-xs text-slate-500">
        <div className="space-x-1">
          <Link to="/" className="hover:underline">
            ホーム
          </Link>
          <span>&gt;</span>
          <Link to="/brands" className="hover:underline">
            ブランド一覧
          </Link>
          <span>&gt;</span>
          <span>{brandName}</span>
        </div>

        <Link to="/brands" className="text-blue-600 hover:underline font-medium">
          全ブランドへ戻る
        </Link>
      </div>

    {/* ブランドロゴっぽいヘッダー */}
    <div className="flex flex-col items-center gap-3">
        <img
            src={`/brands/${brand?.id ?? 'others'}.png`}
            alt={brandName}
            className="h-16 w-16 rounded-full object-contain bg-white ring-1 ring-slate-200 shadow-sm"
            loading="lazy"
            onError={(e) => {
            const img = e.currentTarget as HTMLImageElement
            // 無限にonErrorが走らないようにする
            if (img.dataset.fallback === '1') return
            img.dataset.fallback = '1'
            img.src = '/brands/others.png'
            }}
        />

        <h1 className="text-xl font-semibold text-slate-900">{brandName}</h1>
        <p className="text-xs text-slate-500">
            このブランドのアイテムを一覧で表示しています。（ダミー）
        </p>
    </div>



      {/* 商品一覧 */}
      {brandProducts.length === 0 ? (
        <p className="text-sm text-slate-500">
          このブランドに紐づく商品がまだ登録されていません。
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brandProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
