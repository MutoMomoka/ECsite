// src/components/AddToCartModal.tsx
import { useDelayedNavigate } from '../context/TransitionContext'
import type { Product } from '../types/product'

type Props = {
  product: Product
  isOpen: boolean
  onClose: () => void
}

export default function AddToCartModal({ product, isOpen, onClose }: Props) {
  const navigate = useDelayedNavigate()

  if (!isOpen) return null

  const handleGoCart = () => {
    onClose()
    navigate('/cart')
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl overflow-hidden">
        {/* ヘッダー */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <p className="text-sm font-semibold text-slate-900">
            商品をカートに追加しました
          </p>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl leading-none"
            aria-label="閉じる"
          >
            ×
          </button>
        </div>

        {/* 本文 */}
        <div className="px-6 py-4 flex gap-4 items-center">
          <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-1">
            {product.brand && (
              <p className="text-xs text-slate-500 font-medium">
                {product.brand}
              </p>
            )}
            <p className="text-sm font-semibold text-slate-900 line-clamp-2">
              {product.name}
            </p>
            <p className="text-sm font-bold text-slate-900">
              ¥{product.price.toLocaleString()}
            </p>
          </div>
        </div>

        {/* ボタン */}
        <div className="px-6 pb-6 pt-2 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 rounded-full border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            お買い物を続ける
          </button>
          <button
            onClick={handleGoCart}
            className="w-full sm:w-auto px-6 py-2 rounded-full bg-blue-500 text-sm font-semibold text-white hover:bg-blue-600"
          >
            カートへ進む
          </button>
        </div>
      </div>
    </div>
  )
}
