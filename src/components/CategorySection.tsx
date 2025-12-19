// src/components/CategorySection.tsx
import { DelayedLink as Link } from '../context/TransitionContext'

const categories = [
  { id: 'tops', label: 'トップス' },
  { id: 'bottoms', label: 'ボトムス' },
  { id: 'outer', label: 'アウター' },
  { id: 'shoes', label: 'シューズ' },
  { id: 'accessories', label: 'アクセサリー' },
]

export default function CategorySection() {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-800">カテゴリから探す</h2>
        <span className="text-xs text-slate-500">すべてのカテゴリ</span>
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            {cat.label}
          </Link>
        ))}
      </div>
    </section>
  )
}
