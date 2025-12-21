// src/pages/Checkout.tsx
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDelayedNavigate } from '../context/TransitionContext'
import { useExperimentParams } from '../hooks/useExperimentParams'
import LoadingUI from '../components/LoadingUI'
import { useCart } from '../context/CartContext'



type Step = 'login' | 'detail'
type Phase = 'exploreA' | 'exploreB' | 'purchase' | 'complete'

function getDelayMs(expMode: 'baseline' | 'fast' | 'slow', phase: Phase) {
  if (expMode === 'baseline') return 5000

  if (expMode === 'fast') {
    if (phase === 'exploreA') return 2000
    if (phase === 'exploreB') return 2500
    if (phase === 'purchase') return 5500
    return 10000
  }

  // slow：探索A 8500 / 探索B 7000 / 購入 2500 / 完了 2000
  if (phase === 'exploreA') return 8500
  if (phase === 'exploreB') return 7000
  if (phase === 'purchase') return 2500
  return 2000
}

export default function Checkout() {
  const navigate = useDelayedNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { expMode, uiType } = useExperimentParams()

  const { cart } = useCart()


  const delayMs = getDelayMs(expMode, 'purchase')

  // ✅ Checkout内の step 切替（login→detail / detail→login）用
  const [stepTransitioning, setStepTransitioning] = useState(false)

  const step: Step = useMemo(() => {
    const s = searchParams.get('step')
    return s === 'detail' ? 'detail' : 'login'
  }, [searchParams])

  // ログインフォーム
  const [memberId, setMemberId] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)

  // ログイン後の選択状態
  const [addressType, setAddressType] = useState<'default' | 'new'>('default')
  const [shipping, setShipping] = useState<'normal' | 'slow' | 'date' | 'express'>('normal')
  const [payment, setPayment] = useState<'credit' | 'cod' | 'conveni'>('credit')

  // ✅ カートと連動した金額
  const itemTotal = useMemo(() => {
    return (cart ?? []).reduce((sum, item: any) => {
        const price = typeof item.price === 'number' ? item.price : 0
        const qty = typeof item.quantity === 'number' ? item.quantity : 1
        return sum + price * qty
    }, 0)
  }, [cart])

    // 送料（表示文と合わせて：基本330 / 即日配送は+350）
  const shippingFee = useMemo(() => {
    const base = 330
    const expressFee = shipping === 'express' ? 350 : 0
    return base + expressFee
  }, [shipping])

  const grandTotal = itemTotal + shippingFee

  const goStep = (next: Step) => {
    setStepTransitioning(true)
    window.setTimeout(() => {
      setSearchParams({ step: next })
      setStepTransitioning(false)
    }, delayMs)
  }

  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (memberId === 'yanglab-shop' && password === '1121yangyang') {
      setMessage(null)
      goStep('detail')
    } else {
      setMessage('会員ID または パスワードが正しくありません。')
    }
  }

  return (
    <div className="relative">
      {/* ✅ Checkout内 step 切替時だけ overlay */}
      {stepTransitioning && (
        <>
          <div className="fixed inset-0 bg-white/70 backdrop-blur-[1px] z-50" />
          {uiType !== 'none' && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center">
              <LoadingUI type={uiType} totalMs={delayMs} />
            </div>
          )}
        </>
      )}

      {/* =======================
          ログイン前（/checkout?step=login）
      ======================= */}
      {step === 'login' && (
        <div className="max-w-4xl mx-auto py-10 px-4">
          <h1 className="text-2xl font-semibold text-slate-900 mb-8">ログイン</h1>

          <div className="grid gap-10 md:grid-cols-[2fr,3fr]">
            <form
              onSubmit={handleLoginSubmit}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6"
            >
              <div>
                <label htmlFor="memberId" className="block text-sm font-medium text-slate-700 mb-1">
                  会員ID
                </label>
                <input
                  id="memberId"
                  type="text"
                  className="w-full px-3 py-3 rounded-md border border-slate-300 text-sm
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  placeholder="会員IDを入力"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  パスワード
                </label>
                <input
                  id="password"
                  type="password"
                  className="w-full px-3 py-3 rounded-md border border-slate-300 text-sm
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="パスワードを入力"
                />
              </div>

              {message && <p className="text-sm text-red-600">{message}</p>}

              <button
                type="submit"
                className="w-full rounded-md bg-[#2f80ed] text-white text-sm font-semibold py-2.5
                           hover:bg-[#1e6fdb] transition-colors"
              >
                ログイン
              </button>

              <p className="mt-2 text-xs text-slate-500">
                ※ デモ用に ID / パスワードを固定しています。
                <br />
                ID: <code>yanglab-shop</code> / PW: <code>1121yangyang</code>
              </p>
            </form>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-sm font-semibold text-slate-900 mb-3">
                  はじめてご利用の方はこちら
                </h2>
                <button className="w-full rounded-md border border-[#2f80ed] text-[#2f80ed] text-sm font-semibold py-2.5 hover:bg-blue-50 transition-colors">
                  新規会員登録（ダミー）
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-3 text-xs text-slate-600">
                <p className="font-semibold text-slate-800">ログインするとできること</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>お届け先や注文履歴を確認できます。</li>
                  <li>お気に入り商品を保存できます。</li>
                  <li>クーポンの適用やポイント利用ができます。</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =======================
          ログイン後（/checkout?step=detail）
      ======================= */}
      {step === 'detail' && (
        <div className="max-w-5xl mx-auto py-10 px-4">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-semibold text-slate-900">
              お届け先・配送方法・お支払い方法
            </h1>
            <button
              type="button"
              onClick={() => goStep('login')}
              className="text-sm text-slate-600 hover:text-slate-900 underline underline-offset-4"
            >
              ログイン画面に戻る
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[3fr,2fr]">
            <div className="space-y-8">
              <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-sm font-semibold text-slate-900 mb-4">お届け先</h2>

                <div className="space-y-4 text-sm text-slate-700">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="radio"
                      className="mt-1"
                      checked={addressType === 'default'}
                      onChange={() => setAddressType('default')}
                    />
                    <div>
                      <p className="font-semibold">芝浦 花子</p>
                      <p className="text-xs text-slate-600">
                        〒123-4567 東京都港区○○ 1-2-3 and ST タワー 10F
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer text-xs text-slate-600">
                    <input
                      type="radio"
                      className="mt-0.5"
                      checked={addressType === 'new'}
                      onChange={() => setAddressType('new')}
                    />
                    <span>新しいお届け先を追加する（ダミー）</span>
                  </label>
                </div>
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-sm font-semibold text-slate-900 mb-4">配送方法</h2>

                <div className="space-y-3 text-sm text-slate-700">
                  <label className="flex items-center justify-between gap-4 cursor-pointer">
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shipping === 'normal'}
                        onChange={() => setShipping('normal')}
                      />
                      <span>通常配送</span>
                    </span>
                    <span className="text-xs text-slate-500">12月11日〜12月13日発送予定</span>
                  </label>

                  <label className="flex items-center justify-between gap-4 cursor-pointer">
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shipping === 'slow'}
                        onChange={() => setShipping('slow')}
                      />
                      <span>ゆっくり配送</span>
                    </span>
                    <span className="text-xs text-slate-500">12月16日〜12月19日発送予定</span>
                  </label>

                  <label className="flex items-center justify-between gap-4 cursor-pointer">
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shipping === 'date'}
                        onChange={() => setShipping('date')}
                      />
                      <span>日時指定</span>
                    </span>
                    <span className="text-xs text-slate-500">希望日時を選択してください（ダミー）</span>
                  </label>

                  <label className="flex items-center justify-between gap-4 cursor-pointer">
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shipping === 'express'}
                        onChange={() => setShipping('express')}
                      />
                      <span>即日配送（手数料：¥350 / ダミー）</span>
                    </span>
                    <span className="text-xs text-red-600">最短 本日発送</span>
                  </label>
                </div>
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-sm font-semibold text-slate-900 mb-4">お支払い方法</h2>

                <div className="space-y-3 text-sm text-slate-700">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={payment === 'credit'}
                      onChange={() => setPayment('credit')}
                    />
                    <span>クレジットカード</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={payment === 'cod'}
                      onChange={() => setPayment('cod')}
                    />
                    <span>代金引換（ダミー）</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={payment === 'conveni'}
                      onChange={() => setPayment('conveni')}
                    />
                    <span>コンビニ払い（ダミー）</span>
                  </label>
                </div>
              </section>
            </div>

            <aside className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-fit">
              <h2 className="text-sm font-semibold text-slate-900 mb-4">ご注文内容</h2>

              <dl className="space-y-2 text-sm text-slate-700 mb-4">
                <div className="flex justify-between">
                  <dt>商品合計</dt>
                  <dd>¥{itemTotal.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>送料</dt>
                  <dd>¥{shippingFee.toLocaleString()}</dd>
                </div>
                <div className="border-t border-slate-200 pt-3 mt-2 flex justify-between items-baseline">
                  <dt className="text-xs text-slate-500">合計（税込）</dt>
                  <dd className="text-lg font-semibold">¥{grandTotal.toLocaleString()}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="w-full rounded-md bg-[#2f80ed] text-white text-sm font-semibold py-2.5 mb-3
                           hover:bg-[#1e6fdb] transition-colors"
                onClick={() => navigate('/complete')}
              >
                次へ進む
              </button>

              <p className="text-[11px] text-slate-500 leading-relaxed">
                ※ この画面はデモ用です。実際の配送・決済は行われません。
                選択内容は画面デザインの確認用としてご利用ください。
              </p>
            </aside>
          </div>
        </div>
      )}
    </div>
  )
}
