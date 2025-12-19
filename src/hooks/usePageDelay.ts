// src/hooks/usePageDelay.ts
import { useEffect, useRef, useState } from 'react'
import { useExperimentParams } from './useExperimentParams'

type Phase = 'exploreA' | 'exploreB' | 'purchase' | 'complete'

type Options = {
  triggerKey?: string
  pathname?: string
}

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

   // src/hooks/usePageDelay.ts の getDelayMs の slow 部分だけ変更
   // slow：探索A 8500 / 探索B 7000 / 購入 2500 / 完了 2000
  if (phase === 'exploreA') return 8500   
  if (phase === 'exploreB') return 7000
  if (phase === 'purchase') return 2500
  return 2000
}

// ✅ 文字でも Options でも受ける（既存コードを壊さない）
export function usePageDelay(arg?: string | Options) {
  const { expMode, uiType } = useExperimentParams()

  const opts: Options =
    typeof arg === 'string' ? { triggerKey: arg } : (arg ?? {})

  const triggerKey =
    opts.triggerKey ?? (window.location.pathname + window.location.search)
  const pathname = opts.pathname ?? window.location.pathname

  const [ready, setReady] = useState(false)
  const [delayMs, setDelayMs] = useState(0)
  const [elapsedMs, setElapsedMs] = useState(0)

  const rafId = useRef<number | null>(null)
  const startAt = useRef<number | null>(null)
  const runId = useRef(0)

  useEffect(() => {
    runId.current += 1
    const myRun = runId.current

    if (rafId.current) cancelAnimationFrame(rafId.current)
    rafId.current = null

    const phase = getPhase(pathname)
    const currentDelay = getDelayMs(expMode, phase)

    // ✅ ここが「console を入れる場所」です（delay確定直後）
    console.log('[delay]', {
      href: window.location.href,
      exp: expMode,
      ui: uiType,
      pathname,
      phase,
      triggerKey,
      delayMs: currentDelay,
    })

    setDelayMs(currentDelay)
    setElapsedMs(0)
    setReady(false)
    startAt.current = null

    const tick = (t: number) => {
      if (runId.current !== myRun) return

      if (startAt.current === null) startAt.current = t
      const elapsed = t - startAt.current
      const clamped = Math.min(elapsed, currentDelay)

      setElapsedMs(clamped)

      if (clamped >= currentDelay) {
        setReady(true)
        return
      }
      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
      rafId.current = null
    }
  }, [expMode, uiType, triggerKey, pathname])

  const progress =
    delayMs === 0 ? 0 : Math.min(100, Math.round((elapsedMs / delayMs) * 100))
  const remainingMs = Math.max(0, delayMs - elapsedMs)

  return { ready, delayMs, progress, remainingMs }
}
