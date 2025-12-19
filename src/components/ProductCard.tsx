// src/components/ProductCard.tsx
import { DelayedLink as Link } from '../context/TransitionContext'
import type { Product } from '../types/product'

export const NO_IMAGE = '/noimage.jpg'

// ✅ 互換のために「resolveProductImageUrl」を残す（中身は imageUrl を使う）
export function resolveProductImageUrl(product: Product): string {
  const url = (product.imageUrl ?? '').trim()
  return url ? url : NO_IMAGE
}

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  const imageUrl = resolveProductImageUrl(product)

  return (
    <Link to={`/product/${product.id}`} className="block h-full group">
      <article className="h-full rounded-2xl bg-white shadow hover:shadow-md transition-shadow overflow-hidden flex flex-col">
        <div className="aspect-[3/3.4] bg-slate-100 overflow-hidden">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform"
            onError={(e) => {
              e.currentTarget.src = NO_IMAGE
            }}
          />
        </div>

        <div className="flex-1 flex flex-col px-4 py-3 gap-1">
          {product.brand && (
            <p className="text-[11px] font-medium tracking-wide text-slate-500">
              {product.brand}
            </p>
          )}

          <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
            {product.description}
          </p>

          <div className="mt-3 flex items-baseline justify-between">
            <p className="text-base font-bold text-slate-900">
              ¥{product.price.toLocaleString()}
            </p>
            <span className="text-xs text-[#2f80ed] group-hover:underline">
              詳細を見る
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
