// src/pages/Coupon.tsx
import { useDelayedNavigate } from '../context/TransitionContext'

export default function Coupon() {
  const navigate = useDelayedNavigate()
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">クーポン</h2>
      <p className="text-sm text-slate-600">
        今だけ！全商品 10% OFF クーポン：<span className="font-mono">UIUX2025</span>
      </p>
      <button
        onClick={() => navigate('/cart')}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        カートに戻る
      </button>
    </section>
  )
}
