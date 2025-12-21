// src/pages/Complete.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { logger } from '../logger'

export default function Complete() {
  const nav = useNavigate()
  const { clearCart, totalQty } = useCart()
  const onceRef = useRef(false)

  useEffect(() => {
    // React18 dev(StrictMode) 対策
    if (onceRef.current) return
    onceRef.current = true

    // ✅ 購入完了ログ（購入品数 = totalQty）
    logger.purchaseComplete(location.pathname + location.search, {
      quantity: totalQty
    })

    // ✅ 送信を安定させるため少し待ってからクリア＆遷移
    setTimeout(() => {
      clearCart()
      nav('/survey')
    }, 300)
  }, [clearCart, nav, totalQty])

  return (
    <div className="max-w-xl mx-auto py-20 px-4 text-center">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">
        ご購入ありがとうございました🥳
      </h1>

      <p className="text-slate-700 text-sm mb-10 leading-relaxed">
        ご注文を承りました。
        <br />
        ※ このデモでは実際の注文処理・メール送信等は行われません。
      </p>

      <div className="bg-white shadow-sm border border-slate-200 rounded-xl p-8 mb-8">
        <p className="text-lg font-semibold text-slate-800 mb-2">
          注文が完了しました
        </p>
        <p className="text-slate-600 text-sm">
          商品の発送をお楽しみに！
        </p>
      </div>

      <p className="text-slate-800 text-base font-medium">
        次はアンケートの回答をお願いします。
        <br />
        自動でアンケート画面に移動します…
      </p>
    </div>
  )
}
