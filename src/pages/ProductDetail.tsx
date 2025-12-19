// src/pages/ProductDetail.tsx
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

import { useProducts } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'

import Spinner from '../components/Spinner'
import AddToCartModal from '../components/AddToCartModal'
import FallbackImage from '../components/FallbackImage'
import { resolveProductImageUrl } from '../components/ProductCard'
import { publicPath } from '../utils/publicPath'

import { getReviewPoolForProduct, pickRandomReviews, type Review } from '../data/reviews'

type Folder = 'women' | 'men'

function getProductFolder(product: any): Folder {
  const raw =
    (product?.gender ??
      product?.sex ??
      product?.target ??
      product?.category ??
      product?.department ??
      '') as string

  const v = String(raw).toLowerCase()
  if (v.includes('men') || v.includes('male')) return 'men'
  return 'women'
}

function idImagePath(folder: Folder, id: number, index: number) {
  const suffix = index === 0 ? '' : `-${index}`
  return publicPath(`${folder}/${id}${suffix}.jpg`)
}

// imageUrl が「/women/boots.jpg」なら boots-1.jpg を推測できるタイプ用（保険）
function legacyImagePath(legacyMainUrl: string, index: number) {
  if (!legacyMainUrl) return ''
  if (index === 0) return legacyMainUrl
  const m = legacyMainUrl.match(/(\.[a-zA-Z0-9]+)$/)
  const ext = m?.[1] ?? '.jpg'
  const base = legacyMainUrl.slice(0, -ext.length)
  return `${base}-${index}${ext}`
}

// legacyImageBase = "boots" のように「拡張子なしベース名」を明示して使う本命
function legacyBaseImagePath(folder: Folder, legacyBase: string, index: number) {
  if (!legacyBase) return ''
  const suffix = index === 0 ? '' : `-${index}`
  // 例: /women/boots.jpg, /women/boots-1.jpg, ...
  return publicPath(`${folder}/${legacyBase}${suffix}.jpg`)
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { products, loading, error } = useProducts()
  const { addToCart } = useCart()

  const [showModal, setShowModal] = useState(false)
  const [addedProduct, setAddedProduct] = useState<any>(null)

  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [mainSrc, setMainSrc] = useState<string>('')
  const [mainLoading, setMainLoading] = useState(false)

  const sizes = ['S', 'M', 'L'] as const
  const [selectedSize, setSelectedSize] = useState<(typeof sizes)[number]>('M')

  const product = useMemo(() => products.find((p) => p.id === Number(id)), [products, id])

  const folder: Folder = useMemo(() => (product ? getProductFolder(product) : 'women'), [product])

  // ✅ 既存の imageUrl（数字・旧式どちらも混在OK）
  const legacyMain = useMemo(() => (product ? resolveProductImageUrl(product) : ''), [product])

  // ✅ 追加：legacyImageBase（例: "boots" / "m_coat1" など）
  const legacyBase = useMemo(() => {
    return (product as any)?.legacyImageBase ?? ''
  }, [product])

  const reviews: Review[] = useMemo(() => {
    if (!product) return []
    const pool = getReviewPoolForProduct(product)
    return pickRandomReviews(pool, 7)
  }, [product])

  const indices = [0, 1, 2, 3]

  // ✅ メイン候補：数字 → legacyBase → legacy推測 → fallback の順
  const mainCandidates = useMemo(() => {
    if (!product) return []

    return [
      // 1) 数字方式（/women/1.jpg, /women/1-1.jpg）
      idImagePath(folder, product.id, selectedImageIndex),

      // 2) legacyBase方式（/women/boots.jpg, /women/boots-1.jpg）
      legacyBaseImagePath(folder, legacyBase, selectedImageIndex),

      // 3) legacyMain から -1 推測（保険）
      legacyImagePath(legacyMain, selectedImageIndex),

      // --- fallback ---
      idImagePath(folder, product.id, 0),
      legacyBaseImagePath(folder, legacyBase, 0),
      legacyMain,
    ].filter(Boolean)
  }, [product, folder, legacyMain, legacyBase, selectedImageIndex])

  // ✅ productが変わったらサムネ選択を戻す
  useEffect(() => {
    if (!product) return
    setSelectedImageIndex(0)
  }, [product?.id])

  // ✅ メイン画像：成功したURLだけに切り替える（チカチカ防止）
  useEffect(() => {
    if (!product) return

    let cancelled = false
    const unique = Array.from(new Set(mainCandidates.filter(Boolean)))

    const run = async () => {
      setMainLoading(true)

      for (const url of unique) {
        const ok = await new Promise<boolean>((resolve) => {
          const img = new Image()
          img.onload = () => resolve(true)
          img.onerror = () => resolve(false)
          img.src = url
        })

        if (cancelled) return
        if (ok) {
          setMainSrc(url)
          setMainLoading(false)
          return
        }
      }

      if (!cancelled) {
        setMainSrc('/images/placeholder.jpg')
        setMainLoading(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [product?.id, mainCandidates])

  if (loading) return <Spinner />
  if (error) return <p className="text-sm text-red-500">{error}</p>
  if (!product) return <p>該当商品がありません。</p>

  const handleAddToCart = () => {
    addToCart(product, selectedSize)
    setAddedProduct(product)
    setShowModal(true)
  }
  return (
    <>
      <section className="grid gap-8 md:grid-cols-2 items-start">
        {/* 画像（メイン＋サムネ） */}
        <div className="bg-white rounded-2xl shadow overflow-hidden flex flex-col items-center p-4 gap-4">
          {/* メイン画像（枠固定） */}
          <div className="w-full max-w-[420px] aspect-[3/3.4] bg-slate-100 rounded-xl overflow-hidden relative">
            <img
              src={mainSrc || '/images/placeholder.jpg'}
              alt={product.name}
              className="w-full h-full object-cover"
              style={{ opacity: mainLoading ? 0.9 : 1 }}
              draggable={false}
            />
            {mainLoading && <div className="absolute inset-0 bg-white/20" />}
          </div>

          {/* サムネ */}
          <div className="flex gap-3">
            {indices.map((index) => {
              // ✅ サムネ候補：メインと同じ優先順位で
              const thumbCandidates = [
                idImagePath(folder, product.id, index),
                legacyBaseImagePath(folder, legacyBase, index),
                legacyImagePath(legacyMain, index),

                // fallback
                idImagePath(folder, product.id, 0),
                legacyBaseImagePath(folder, legacyBase, 0),
                legacyMain,
              ].filter(Boolean)

              return (
                <button
                  // ✅ legacyBase が変わった時も再描画されるように key に入れる
                  key={`${product.id}-${folder}-${legacyBase}-thumb-${index}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(index)}
                  className={`
                    w-16 h-16 rounded-md overflow-hidden border transition
                    ${
                      index === selectedImageIndex
                        ? 'border-blue-500 ring-2 ring-blue-300'
                        : 'border-slate-200 hover:border-slate-400'
                    }
                  `}
                >
                  <FallbackImage
                    candidates={thumbCandidates}
                    alt={`${product.name} サムネイル ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* 商品情報 */}
        <div className="space-y-4">
          <h1 className="text-xl font-semibold">{product.name}</h1>
          <p className="text-lg font-bold">¥{product.price.toLocaleString()}</p>

          {/* サイズ選択 */}
          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs mb-1">サイズ</p>
            <div className="flex gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 rounded-full border ${
                    selectedSize === size ? 'bg-black text-white' : 'bg-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-full"
          >
            カートに入れる
          </button>

          {/* レビュー */}
          {reviews.length > 0 && (
            <div className="mt-8 space-y-3">
              <h2 className="text-sm font-semibold">レビュー</h2>

              {reviews.map((r) => (
                <div key={r.id} className="border rounded-xl p-3 bg-white/60">
                  <div className="flex justify-between mb-1">
                    <p className="text-xs font-semibold">{r.user}</p>
                    <div className="text-xs text-yellow-500">
                      {'★'.repeat(r.rating)}
                      {'☆'.repeat(5 - r.rating)}
                    </div>
                  </div>

                  <div className="flex gap-2 mb-1">
                    <span className="px-2 py-[2px] text-[11px] bg-slate-100 rounded-full">
                      身長 {r.height}
                    </span>
                    <span className="px-2 py-[2px] text-[11px] bg-slate-100 rounded-full">
                      購入サイズ {r.purchasedSize}
                    </span>
                  </div>

                  <p className="text-xs">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {addedProduct && (
        <AddToCartModal
          product={addedProduct}
          isOpen={showModal}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
