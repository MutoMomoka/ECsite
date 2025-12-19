// src/components/TopSlider.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import pop1 from '../assets/banners/pop1.svg'
import pop2 from '../assets/banners/pop2.svg'
import pop3 from '../assets/banners/pop3.svg'
import pop4 from '../assets/banners/pop4.svg'
import pop5 from '../assets/banners/pop5.svg'
import pop6 from '../assets/banners/pop6.svg'

const IMAGES = [pop1, pop2, pop3, pop4, pop5, pop6]

const VISIBLE_COUNT = 3
const SLIDE_INTERVAL = 2500 // 1枚進む間隔(ms)
const SLIDE_DURATION = 700   // アニメーション時間(ms)

// 🔥「実質無限」にするため 200 周分くらい並べておく（6×200=1200枚）
const COPIES = 200

export default function TopSlider() {
  // 画像を COPIES 回ぶん並べた長いレール
  const extendedImages = Array.from({ length: COPIES }, () => IMAGES).flat()

  // いま何枚ぶん左に送ったか（0,1,2,... と増えるだけ）
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => prev + 1),
      SLIDE_INTERVAL
    )
    return () => clearInterval(timer)
  }, [])

  // ドット用：表示上はいま何番目のスライドか（0〜5）
  const logicalIndex =
    ((current % IMAGES.length) + IMAGES.length) % IMAGES.length

  // 1枚ぶんの移動量（%）
  const stepPercent = 100 / VISIBLE_COUNT
  const offsetPercent = -(current * stepPercent)

  return (
    <section className="mt-6">
      <div className="relative overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `${offsetPercent}%` }}
          transition={{
            duration: SLIDE_DURATION / 1000,
            ease: 'easeInOut',
          }}
        >
          {extendedImages.map((src, i) => (
            <div
              key={i}
              className="basis-1/3 shrink-0 grow-0 px-3"
            >
              <div className="overflow-hidden rounded-2xl bg-white shadow">
                <img
                  src={src}
                  alt={`pop ${i}`}
                  // ドットエスティ風：ほぼ正方形のポップ
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ドットインジケータ ○○●○○ */}
      <div className="mt-3 flex justify-center gap-2">
        {IMAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`スライド ${i + 1}`}
            className={[
              'h-2 w-2 rounded-full transition-colors',
              i === logicalIndex ? 'bg-slate-900' : 'bg-slate-300',
            ].join(' ')}
          />
        ))}
      </div>
    </section>
  )
}
