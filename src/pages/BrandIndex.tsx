// src/pages/BrandIndex.tsx
import { useState } from 'react'
import { DelayedLink as Link } from '../context/TransitionContext'
import { brands } from '../data/brands'

export default function BrandIndex() {
  const [keyword, setKeyword] = useState('')

  const q = keyword.trim().toLowerCase()
  const filtered = q ? brands.filter((b) => b.name.toLowerCase().includes(q)) : brands

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">全ブランドから探す</h2>

      <div className="flex gap-3 items-center">
        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="ブランド名で絞り込む"
          className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

    <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
      {filtered.map((brand) => (
        <Link
          key={brand.id}
          to={`/brand/${brand.id}`}
          className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-center gap-3 hover:shadow-md transition-shadow"
        >
          <img
            src={`/brands/${brand.id}.png`}
            alt={brand.name}
            className="h-12 w-12 rounded-full object-contain bg-white ring-1 ring-slate-200 shadow-sm"
            loading="lazy"
            onError={(e) => {
            const img = e.currentTarget as HTMLImageElement
            if (img.dataset.fallback === '1') return
            img.dataset.fallback = '1'
            img.src = '/brands/others.png'
            }}
        />

        <span className="text-xs text-slate-800 text-center font-medium">
            {brand.name}
          </span>
        </Link>
      ))}
    </div>

    </section>
  )
}
