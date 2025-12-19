// src/pages/Cart.tsx
import { useCart } from '../context/CartContext'
import { useDelayedNavigate } from '../context/TransitionContext'
import { resolveProductImageUrl, NO_IMAGE } from '../components/ProductCard'

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart()
  const navigate = useDelayedNavigate()

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return <p className="text-sm text-slate-600">カートは空です。</p>
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">カート</h2>

      <ul className="space-y-3">
        {cart.map((item) => {
          const imageUrl = resolveProductImageUrl(item)

          return (
            <li
              key={`${item.id}-${item.size}`}
              className="flex items-center gap-4 bg-white p-4 rounded-lg shadow"
            >
              {/* 左：商品画像 */}
              <div className="h-20 w-20 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
                <img
                  src={imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = NO_IMAGE
                  }}
                />
              </div>

              {/* 中：2段（商品名 / サイズ&個数） */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 truncate">{item.name}</p>
                <p className="text-sm text-slate-600 mt-1">
                  サイズ：{item.size}　/　個数：{item.quantity}
                </p>
              </div>

              {/* 右：金額（太字） + 削除 */}
              <div className="flex items-center gap-5">
                <p className="font-bold text-slate-900 whitespace-nowrap">
                  ¥{(item.price * item.quantity).toLocaleString()}
                </p>

                <button
                  onClick={() => removeFromCart(item.id, item.size)}
                  className="text-red-500 text-sm hover:underline whitespace-nowrap"
                >
                  削除
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="text-right text-lg font-bold">合計：¥{total.toLocaleString()}</p>

      <div className="flex gap-4">
        <button
          onClick={clearCart}
          className="bg-slate-300 text-black px-4 py-2 rounded-lg"
        >
          カートを空にする
        </button>

        <button
          onClick={() => navigate('/checkout')}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          購入手続きへ進む
        </button>
      </div>
    </section>
  )
}
