// src/components/Header.tsx
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import {
  DelayedLink,
  DelayedNavLink,
  useDelayedNavigate
} from '../context/TransitionContext'

import homeIcon from '../assets/icons/home.svg'
import productsIcon from '../assets/icons/products.svg'
import cartIcon from '../assets/icons/cart.svg'
import searchIcon from '../assets/icons/search.svg'

import { logger } from '../logger'

export default function Header() {
  const navigate = useDelayedNavigate()
  const [keyword, setKeyword] = useState('')

  const { cart } = useCart()
  const cartCount = (cart ?? []).reduce((sum, item) => {
    const qty = typeof item.quantity === 'number' ? item.quantity : 1
    return sum + qty
  }, 0)

  const handleLeave = () => {
    const route = location.pathname + location.search

    try {
      // 押下をクリックログとして残す（任意だが有用）
      logger.click(route, { action: 'leave_button' })

      // セッション終端（離脱判定に使う）
      logger.sessionEnd(route)
    } catch {}

    // アンケート導線へ
    navigate('/survey')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = keyword.trim()
    if (!q) navigate('/products')
    else navigate(`/products?q=${encodeURIComponent(q)}`)
  }

  const linkBase =
    'inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900 transition-colors'
  const active = 'text-slate-900 font-semibold'

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center gap-6">
        {/* ロゴ */}
        <DelayedLink to="/" className="text-lg font-bold text-slate-900 whitespace-nowrap">
          YangLab-Shop
        </DelayedLink>

        {/* 検索フォーム */}
        <form onSubmit={handleSubmit} className="flex-1 flex items-center max-w-3xl">
          <div className="relative w-full">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <img src={searchIcon} alt="" className="w-4 h-4" />
            </span>

            <input
              type="search"
              className="w-full pl-9 pr-10 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#2f80ed] focus:bg-white focus:ring-1 focus:ring-[#2f80ed]"
              placeholder="キーワードで探す（例：ダウン / スカート など）"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />

            {keyword && (
              <button
                type="button"
                onClick={() => setKeyword('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 text-lg"
              >
                ×
              </button>
            )}
          </div>
        </form>

        {/* ★検索バーとアイコンの間：サイトを離れる */}
        <button
          type="button"
          onClick={handleLeave}
          className="shrink-0 text-sm px-3 py-2 rounded-md border border-slate-200 hover:bg-slate-50"
        >
          サイトを離れる
        </button>

        {/* 右側ナビ */}
        <nav className="flex items-center gap-4 ml-auto">
          {/* ホーム */}
          <DelayedNavLink
            to="/"
            className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}
          >
            <div className="flex flex-col items-center justify-center gap-0.5">
              <img src={homeIcon} alt="ホーム" className="w-6 h-6" />
              <span className="text-[10px]">ホーム</span>
            </div>
          </DelayedNavLink>

          {/* 商品一覧 */}
          <DelayedNavLink
            to="/products"
            className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}
          >
            <div className="flex flex-col items-center justify-center gap-0.5">
              <img src={productsIcon} alt="商品一覧" className="w-6 h-6" />
              <span className="text-[10px]">商品一覧</span>
            </div>
          </DelayedNavLink>

          {/* カート */}
          <DelayedNavLink
            to="/cart"
            className={({ isActive }) => `${linkBase} relative ${isActive ? active : ''}`}
          >
            <div className="flex flex-col items-center justify-center gap-0.5">
              <div className="relative">
                <img src={cartIcon} alt="カート" className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-2 inline-flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] min-w-[16px] h-[16px] px-1">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px]">カート</span>
            </div>
          </DelayedNavLink>
        </nav>
      </div>
    </header>
  )
}
