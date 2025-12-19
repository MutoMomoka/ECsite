// src/pages/RankingList.tsx
import { useParams } from 'react-router-dom'
import { useDelayedNavigate } from '../context/TransitionContext'
import { useProducts } from '../hooks/useProducts'
import Spinner from '../components/Spinner'
import ProductCard from '../components/ProductCard'
import type { Gender } from '../types/product'

export default function RankingList() {
  const { gender: paramGender } = useParams<{ gender?: Gender }>()
  const navigate = useDelayedNavigate()
  const { products, loading, error } = useProducts()

  const activeGender: Gender = paramGender ?? 'women'

  const tabs: { id: Gender; label: string }[] = [
    { id: 'women', label: 'WOMEN' },
    { id: 'men', label: 'MEN' },
  ]

  const ranked = products.filter((p) => p.gender === activeGender)
  // ソートしたくなったらここに .sort(...) を差し込む


  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">ランキング</h2>
      </div>

      {/* 性別タブ */}
      <div className="flex gap-2 text-xs">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => navigate(`/ranking/${t.id}`)}
            className={`rounded-full px-4 py-1.5 ${
              activeGender === t.id
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 一覧（横 4〜5 枚ずつ表示されるグリッドのままでOK） */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {ranked.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
