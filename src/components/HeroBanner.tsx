// src/components/HeroBanner.tsx
import winterHero from '../assets/banners/Xmaspop.png' // ← パス修正

export default function HeroBanner() {
  return (
    <section
      className="relative overflow-hidden rounded-2xl text-white p-8 md:p-12 bg-cover bg-center"
      style={{ backgroundImage: `url(${winterHero})` }}
      >

      {/* コンテンツ（位置調整のため relative） */}
      <div className="relative max-w-xl space-y-4">
        <p className="text-xs uppercase tracking-widest text-slate-200">
          Seasonal Collection
        </p>
        <h1 className="text-2xl md:text-3xl font-bold">
          この冬のおすすめアイテムをチェック
        </h1>
        <p className="text-sm md:text-base text-slate-100">
          コート・ニット・ボトムスまで、トレンドを押さえたアイテムを集めました。
        </p>
        <p className="inline-flex items-center text-xs md:text-sm bg-white/10 rounded-full px-4 py-2 mt-2">
          ※ 広告バナー（クリック不可）
        </p>
      </div>
    </section>
  )
}
