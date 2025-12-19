// src/components/CouponBanner.tsx
import { DelayedLink as Link } from '../context/TransitionContext'

export default function CouponBanner() {
  return (
    <section className="rounded-2xl bg-yellow-50 border border-yellow-200 px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-yellow-800">COUPON</p>
        <p className="text-sm font-semibold text-slate-800">
          初回限定クーポン配布中
        </p>
        <p className="text-xs text-slate-600">
          3,000円以上のお買い物で使える10%OFFクーポン
        </p>
      </div>
      <Link
        to="/coupon"
        className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-yellow-300"
      >
        クーポンを見る
      </Link>
    </section>
  )
}
