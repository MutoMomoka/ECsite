// src/hooks/useListDelay.ts
import { useEffect, useState } from 'react'

export function useListDelay(key: string) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // フィルタが変わるたびに、毎回「まだロード中」からスタート
    setReady(false)

    // 実験モードの設定は usePageDelay と共通のものを使用
    const expMode = sessionStorage.getItem('expMode') ?? 'normal'
    const baseDelay =
      Number(sessionStorage.getItem('expBaseDelay') ?? '0') || 0
    const stepDelay =
      Number(sessionStorage.getItem('expStepDelay') ?? '1') || 1

    // 「商品一覧の絞り込み用 step カウンタ」
    const stepKey = `list_step_${expMode}`
    const prevRaw = sessionStorage.getItem(stepKey)
    const prev = Number(prevRaw ?? '0')
    const step = Number.isNaN(prev) ? 0 : prev

    const MAX_STEP = 4
    const cappedStep = Math.min(step, MAX_STEP)

    let delaySec = baseDelay

    if (expMode === 'slow') {
      // 絞り込みを繰り返すほどちょっとずつ遅く
      delaySec = baseDelay + cappedStep * stepDelay
    } else if (expMode === 'fast') {
      // 絞り込みを繰り返すほどちょっとずつ速く
      delaySec = Math.max(0, baseDelay - cappedStep * stepDelay)
    } else {
      delaySec = baseDelay
    }

    const MAX_DELAY_SEC = 6
    delaySec = Math.min(delaySec, MAX_DELAY_SEC)

    // 次の絞り込みのために step を進める
    sessionStorage.setItem(stepKey, String(step + 1))

    console.log('[useListDelay]', {
      key,
      expMode,
      baseDelay,
      stepDelay,
      step,
      cappedStep,
      delaySec
    })

    const timeoutId = window.setTimeout(() => {
      setReady(true)
    }, delaySec * 1000)

    return () => {
      window.clearTimeout(timeoutId)
    }
    // key（検索条件）が変わるたびにこのエフェクトが発火
  }, [key])

  return ready
}
