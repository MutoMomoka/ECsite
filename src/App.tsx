// src/App.tsx
import { useEffect, useRef } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Routes, Route, useLocation } from 'react-router-dom'

import { CartProvider } from './context/CartContext'
import { TransitionProvider } from './context/TransitionContext'

// logger
import { logger } from './logger'

// ✅ participant_id 生成
import { getOrCreatePid } from './utils/participant'

// ✅ init（順序リンクの study/seq を拾う）
import ExperimentInit from './components/ExperimentInit'

// ✅ 条件確定（exp/ui を sessionStorage に反映）
// これを App 直下で呼ぶことで「初回ログ前に条件が入る」確率を最大化する
import { useExperimentParams } from './hooks/useExperimentParams'

// pages
import StartPage from './pages/StartPage'
import Home from './pages/Home'
import CategoryList from './pages/CategoryList'
import RankingList from './pages/RankingList'
import TrendList from './pages/TrendList'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Coupon from './pages/Coupon'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import ProductList from './pages/ProductList'
import BrandIndex from './pages/BrandIndex'
import BrandDetail from './pages/BrandDetail'
import Complete from './pages/Complete'
import SurveyPrompt from './pages/SurveyPrompt'

// layout
import DelayedLayout from './layouts/DelayedLayout'

/* =========================
   ルート遷移ログ
   - ✅ 初回ログを「条件が揃ってから」送る（unknown確定を防ぐ）
========================= */
function RouteLogger() {
  const loc = useLocation()

  // ✅ 条件をAppで確定させておく（値は使わなくてもOK）
  useExperimentParams()

  const didStartRef = useRef(false)

  useEffect(() => {
    const route = loc.pathname + loc.search

    // 「条件が揃ったらログを送る」ための待ち
    // - session_condition が無い瞬間に sessionStartOnce が走ると unknown で固定されがち
    const waitForConditionThenLog = () => {
      const condition = sessionStorage.getItem('session_condition')
      const expMode = sessionStorage.getItem('experiment_expMode')
      const uiType = sessionStorage.getItem('experiment_uiType')

      const ready =
        typeof condition === 'string' &&
        condition.length > 0 &&
        typeof expMode === 'string' &&
        expMode.length > 0 &&
        typeof uiType === 'string' &&
        uiType.length > 0

      if (!ready) return false

      // ✅ 最優先：開始ログを「1セッションにつき1回だけ」保証
      // ※ logger 内でも once してる想定だが、ここでも二重にガードしておく
      if (!didStartRef.current) {
        didStartRef.current = true
        logger.sessionStartOnce(route)
      }

      // ✅ その後：通常のルート遷移ログ
      logger.routeChange(route)
      return true
    }

    // まず即時に試す
    if (waitForConditionThenLog()) return

    // ダメなら短いリトライ（最大 1秒程度）
    let tries = 0
    const timer = window.setInterval(() => {
      tries += 1
      if (waitForConditionThenLog() || tries >= 20) {
        window.clearInterval(timer)
      }
    }, 50)

    return () => window.clearInterval(timer)
  }, [loc.pathname, loc.search])

  useEffect(() => {
    const onUnload = () => {
      logger.sessionEnd(location.pathname + location.search)
    }
    window.addEventListener('beforeunload', onUnload)
    return () => window.removeEventListener('beforeunload', onUnload)
  }, [])

  return null
}

/* =========================
   クリックログ
========================= */
function ClickLogger() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t) return

      const el = t.closest("button, a, [role='button'], [data-log]") as HTMLElement | null
      if (!el) return

      const route = location.pathname + location.search
      logger.click(route, {
        tag: el.tagName,
        id: el.id || undefined,
        className: (el as any).className || undefined,
        text: (el.textContent || '').trim().slice(0, 80) || undefined,
        dataLog: el.getAttribute('data-log') || undefined,
        href: (el as HTMLAnchorElement).href || undefined,
      })
    }

    document.addEventListener('click', handler, true)
    return () => document.removeEventListener('click', handler, true)
  }, [])

  return null
}

/* =========================
   App 本体
========================= */
export default function App() {
  // ✅ 初回マウント時に participant_id を必ず生成
  useEffect(() => {
    const pid = getOrCreatePid()
    console.log('[participant_id]', pid)
  }, [])

  return (
    <CartProvider>
      <TransitionProvider>
        <div className="min-h-screen bg-slate-100 flex flex-col">
          {/* ✅ study/seq を URL から拾って sessionStorage に保存 */}
          <ExperimentInit />

          {/* ✅ ログ（条件が揃ってから開始ログを送るようにしている） */}
          <RouteLogger />
          <ClickLogger />

          <Header />

          <main className="flex-1">
            <div className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/start" element={<StartPage />} />

                <Route element={<DelayedLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<ProductList />} />

                  <Route path="/category/:id" element={<CategoryList />} />
                  <Route path="/ranking/:gender" element={<RankingList />} />
                  <Route path="/trend/:type" element={<TrendList />} />

                  <Route path="/brands" element={<BrandIndex />} />
                  <Route path="/brand/:id" element={<BrandDetail />} />

                  <Route path="/product/:id" element={<ProductDetail />} />

                  <Route path="/cart" element={<Cart />} />
                  <Route path="/coupon" element={<Coupon />} />
                  <Route path="/checkout" element={<Checkout />} />

                  <Route path="/complete" element={<Complete />} />

                  <Route path="/login" element={<Login />} />
                  <Route path="/survey" element={<SurveyPrompt />} />

                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </div>
          </main>

          <Footer />
        </div>
      </TransitionProvider>
    </CartProvider>
  )
}
