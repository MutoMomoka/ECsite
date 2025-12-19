// src/context/TransitionContext.tsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  resolvePath,
  type LinkProps,
  type NavLinkProps,
  type To,
} from 'react-router-dom'
import { useExperimentParams } from '../hooks/useExperimentParams'

type Phase = 'exploreA' | 'exploreB' | 'purchase' | 'complete'

function getPhase(pathname: string): Phase {
  if (pathname.startsWith('/complete')) return 'complete'
  if (pathname.startsWith('/checkout')) return 'purchase'
  if (pathname.startsWith('/coupon')) return 'purchase'
  if (pathname.startsWith('/product/')) return 'exploreB'
  if (pathname.startsWith('/cart')) return 'exploreB'
  return 'exploreA'
}

function getDelayMs(expMode: 'baseline' | 'fast' | 'slow', phase: Phase) {
  if (expMode === 'baseline') return 5000

  if (expMode === 'fast') {
    // fast：探索A 2000 / 探索B 2500 / 購入 5500 / 完了 10000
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

type TransitionContextValue = {
  isTransitioning: boolean
  progress: number
  delayMs: number
  startTransition: (to: To) => void
  cancelTransition: () => void
}

const TransitionContext = createContext<TransitionContextValue | null>(null)

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { expMode } = useExperimentParams()

  const [isTransitioning, setIsTransitioning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [delayMs, setDelayMs] = useState(0)

  const timerRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const startAtRef = useRef<number | null>(null)
  const pendingToRef = useRef<To | null>(null)

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    startAtRef.current = null
    pendingToRef.current = null
  }, [])

  const cancelTransition = useCallback(() => {
    cleanup()
    setIsTransitioning(false)
    setProgress(0)
    setDelayMs(0)
  }, [cleanup])

  useEffect(() => {
    return () => cleanup()
  }, [cleanup])

  const startTransition = useCallback(
    (to: To) => {
      // 連打/連続遷移に備えて既存を止める
      cleanup()

      // ✅ 相対パスも含めて pathname を正しく解決する
      const resolved = resolvePath(to, location.pathname)
      const nextPathname = resolved.pathname

      const phase = getPhase(nextPathname)
      const d = getDelayMs(expMode, phase)

      // ✅ デバッグ：ここが出てないなら「遅延入口を通ってない」
      console.log('[startTransition]', {
        from: location.pathname,
        to,
        resolvedPathname: nextPathname,
        expMode,
        phase,
        delayMs: d,
      })

      // UI開始（Aの上に出す）
      setIsTransitioning(true)
      setProgress(0)
      setDelayMs(d)

      pendingToRef.current = to

      // progress 更新
      const tick = (t: number) => {
        if (startAtRef.current === null) startAtRef.current = t
        const elapsed = t - startAtRef.current
        const p = d <= 0 ? 100 : Math.min(100, Math.round((elapsed / d) * 100))
        setProgress(p)
        if (elapsed >= d) return
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)

      // 指定時間後に遷移（Bへ）
      timerRef.current = window.setTimeout(() => {
        const pending = pendingToRef.current
        if (pending) navigate(pending)

        // overlay終了
        setIsTransitioning(false)
        setProgress(0)
        setDelayMs(0)

        cleanup()
      }, d)
    },
    [cleanup, expMode, location.pathname, navigate, location.pathname],
  )

  const value = useMemo(
    () => ({ isTransitioning, progress, delayMs, startTransition, cancelTransition }),
    [isTransitioning, progress, delayMs, startTransition, cancelTransition],
  )

  return (
    <TransitionContext.Provider value={value}>
      {children}
    </TransitionContext.Provider>
  )
}

export function useTransition() {
  const ctx = useContext(TransitionContext)
  if (!ctx) throw new Error('useTransition must be used within TransitionProvider')
  return ctx
}

export function useDelayedNavigate() {
  const { startTransition } = useTransition()
  return useCallback((to: To) => startTransition(to), [startTransition])
}

// ✅ 修飾キー/別タブなどは通常挙動に逃がす（UX破壊を防ぐ）
function shouldBypassDelay(e: React.MouseEvent) {
  return (
    e.defaultPrevented ||
    e.button !== 0 || // 左クリック以外
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    e.shiftKey
  )
}

// Link置き換え
export function DelayedLink(props: LinkProps) {
  const { startTransition } = useTransition()

  return (
    <Link
      {...props}
      onClick={(e) => {
        props.onClick?.(e)
        if (shouldBypassDelay(e)) return

        e.preventDefault()
        startTransition(props.to)
      }}
    />
  )
}

export function DelayedNavLink(props: NavLinkProps) {
  const { startTransition } = useTransition()

  return (
    <NavLink
      {...props}
      onClick={(e) => {
        props.onClick?.(e)
        if (shouldBypassDelay(e)) return

        e.preventDefault()
        startTransition(props.to)
      }}
    />
  )
}
