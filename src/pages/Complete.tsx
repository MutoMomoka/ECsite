// src/pages/Complete.tsx
import { useEffect, useRef } from 'react'
import { DelayedLink as Link } from '../context/TransitionContext'
import { useCart } from '../context/CartContext'

export default function Complete() {
  const { clearCart } = useCart()
  const onceRef = useRef(false)

  useEffect(() => {
    // React18 dev(StrictMode) だと useEffect が2回走ることがあるのでガード
    if (onceRef.current) return
    onceRef.current = true
    clearCart()
  }, [clearCart])

  return (
    <div className="max-w-xl mx-auto py-20 px-4 text-center">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">ご購入ありがとうございました🥳</h1>

      <p className="text-slate-700 text-sm mb-10 leading-relaxed">
        ご注文を承りました。
        <br />
        ※ このデモでは実際の注文処理・メール送信等は行われません。
      </p>

      <div className="bg-white shadow-sm border border-slate-200 rounded-xl p-8 mb-8">
        <p className="text-lg font-semibold text-slate-800 mb-2">注文が完了しました</p>
        <p className="text-slate-600 text-sm">商品の発送をお楽しみに！</p>
      </div>

      <Link
        to="/"
        className="inline-block rounded-md bg-blue-600 text-white px-6 py-3 text-sm font-semibold hover:bg-blue-700 transition-all"
      >
        ホームに戻る
      </Link>
    </div>
  )
}
