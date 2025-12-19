// src/components/HomeSearchBar.tsx
import { useState } from 'react'
import { useDelayedNavigate } from '../context/TransitionContext'
import type { Gender, Category } from '../types/product'
import searchIcon from '../assets/icons/search.svg'

type GenderFilter = 'all' | Gender
type CategoryFilter = 'all' | Category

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
  { id: 'onepiece', label: 'ワンピース' },
  { id: 'skirt', label: 'スカート' },
  { id: 'bag', label: 'バッグ' },
  { id: 'shoes', label: 'シューズ' },
  { id: 'accessories', label: 'アクセサリー' },
]

export default function HomeSearchBar() {
  const navigate = useDelayedNavigate()
  const [keyword, setKeyword] = useState('')
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams()

    const keywordValue = keyword.trim()
    if (keywordValue) params.set('q', keywordValue)

    if (genderFilter !== 'all') params.set('gender', genderFilter)
    if (categoryFilter !== 'all') params.set('category', categoryFilter)

    // ✅ 何も条件が無いなら商品一覧へ
    const qs = params.toString()
    navigate(qs ? `/products?${qs}` : '/products')
}


  function handleReset() {
    setKeyword('')
    setGenderFilter('all')
    setCategoryFilter('all')
  }

  return (
    <section className="mb-8 rounded-2xl bg-white px-4 py-3 shadow-sm md:px-6 md:py-4">
      {/* 検索フォーム本体 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* タイピング検索 */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <img src={searchIcon} alt="" className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="キーワードで探す（例：ダウン / スカート など）"
              className="h-10 w-full rounded-full border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm focus:border-slate-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-500"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="hidden shrink-0 rounded-full border border-slate-300 px-3 text-xs text-slate-600 hover:bg-slate-50 md:block"
          >
            クリア
          </button>

          <button
            type="submit"
            className="shrink-0 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800"
          >
            商品を探す
          </button>
        </div>

        {/* 性別タブ */}
        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
          {genderOptions.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGenderFilter(g.id)}
              className={[
                'px-3 py-1.5 rounded-full border',
                genderFilter === g.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50',
              ].join(' ')}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* カテゴリ絞り込み */}
        <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
          {categoryOptions.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoryFilter(c.id)}
              className={[
                'px-3 py-1.5 rounded-full border',
                categoryFilter === c.id
                  ? 'bg-slate-50 text-slate-900 border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50',
              ].join(' ')}
            >
              {c.label}
            </button>
          ))}
        </div>
      </form>
    </section>
  )
}
