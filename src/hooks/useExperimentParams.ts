// src/hooks/useExperimentParams.ts
import { useEffect, useState } from 'react'

const STORAGE_KEY_EXP = 'experiment_expMode'
const STORAGE_KEY_UI = 'experiment_uiType'

export type ExpMode = 'baseline' | 'fast' | 'slow'
export type UIType = 'none' | 'progress' | 'spinner' | 'text' | 'progress-text'

export function useExperimentParams() {
  // ✅ 同期初期化（初回チラつき回避）
  const [expMode, setExpMode] = useState<ExpMode>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY_EXP) as ExpMode | null
    return saved === 'fast' || saved === 'slow' || saved === 'baseline'
      ? saved
      : 'baseline'
  })

  const [uiType, setUiType] = useState<UIType>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY_UI) as UIType | null
    return saved === 'none' ||
      saved === 'progress' ||
      saved === 'spinner' ||
      saved === 'text' ||
      saved === 'progress-text'
      ? saved
      : 'none'
  })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    const urlExp = params.get('exp') as ExpMode | null
    const urlUi = params.get('ui') as UIType | null

    // =========================
    // exp（baseline/fast/slow）
    // =========================
    if (urlExp === 'fast' || urlExp === 'slow' || urlExp === 'baseline') {
      sessionStorage.setItem(STORAGE_KEY_EXP, urlExp)
      setExpMode(urlExp)
    } else {
      const saved = sessionStorage.getItem(STORAGE_KEY_EXP) as ExpMode | null
      if (saved === 'fast' || saved === 'slow' || saved === 'baseline') {
        setExpMode(saved)
      } else {
        sessionStorage.setItem(STORAGE_KEY_EXP, 'baseline')
        setExpMode('baseline')
      }
    }

    // =========================
    // ui（none/progress/spinner/text/progress-text）
    // ✅ URLに ui が無い場合は必ず none にする（速度だけサンプル）
    // =========================
    if (
      urlUi === 'progress' ||
      urlUi === 'spinner' ||
      urlUi === 'text' ||
      urlUi === 'progress-text' ||
      urlUi === 'none'
    ) {
      sessionStorage.setItem(STORAGE_KEY_UI, urlUi)
      setUiType(urlUi)
    } else {
      sessionStorage.setItem(STORAGE_KEY_UI, 'none')
      setUiType('none')
    }
  }, [])

  return { expMode, uiType }
}
