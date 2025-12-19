// src/components/BrandLogos.tsx
import { DelayedLink as Link } from '../context/TransitionContext'
import { brands } from '../data/brands'

// シンプルなロゴ風の丸 + 名前の一覧
export default function BrandLogos() {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-800">ブランド一覧</h2>
        <Link
          to="/brands"
          className="text-xs text-blue-600 hover:underline font-medium"
        >
          全ブランドから探す
        </Link>
      </div>

      <div className="grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            to={`/brand/${brand.id}`}
            className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            {/* ロゴ画像 */}
            <img
              src={`/brands/${brand.id}.png`}
              alt={brand.name}
              className="h-10 w-10 rounded-full object-contain bg-slate-100"
              loading="lazy"
              onError={(e) => {
                // ロゴが無い場合のフォールバック
                ;(e.currentTarget as HTMLImageElement).src = '/brands/others.png'
              }}
            />

            <span className="text-[11px] text-slate-700 text-center leading-tight">
              {brand.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
