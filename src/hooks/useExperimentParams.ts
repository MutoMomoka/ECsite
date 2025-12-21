// src/hooks/useExperimentParams.ts
import { useEffect, useState } from 'react'
import { getCurrentConditionToken, getStudy } from '../utils/experimentFlow'

const STORAGE_KEY_EXP = 'experiment_expMode'
const STORAGE_KEY_UI = 'experiment_uiType'

export type ExpMode = 'baseline' | 'fast' | 'slow'
export type UIType = 'none' | 'progress' | 'spinner' | 'text' | 'progress-text'

function isExpMode(x: any): x is ExpMode {
  return x === 'baseline' || x === 'fast' || x === 'slow'
}
function isUIType(x: any): x is UIType {
  return (
    x === 'none' ||
    x === 'progress' ||
    x === 'spinner' ||
    x === 'text' ||
    x === 'progress-text'
  )
}

export function useExperimentParams() {
  const [expMode, setExpMode] = useState<ExpMode>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY_EXP)
    return isExpMode(saved) ? saved : 'baseline'
  })

  const [uiType, setUiType] = useState<UIType>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY_UI)
    return isUIType(saved) ? saved : 'none'
  })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const urlExp = params.get('exp')
    const urlUi = params.get('ui')

    // ★ 1) seqがある場合は「trialに応じた条件」を最優先
    const study = getStudy()
    const token = getCurrentConditionToken()

    if (study && token) {
      if (study === 'exp1') {
        // token = baseline/fast/slow
        const nextExp: ExpMode = isExpMode(token) ? token : 'baseline'
        sessionStorage.setItem(STORAGE_KEY_EXP, nextExp)
        sessionStorage.setItem(STORAGE_KEY_UI, 'none')
        setExpMode(nextExp)
        setUiType('none')
        return
      }

      if (study === 'exp2') {
        // token = progress/progress-text/spinner/text
        const nextUi: UIType = isUIType(token) ? token : 'none'
        sessionStorage.setItem(STORAGE_KEY_EXP, 'baseline') // 速度変化なし
        sessionStorage.setItem(STORAGE_KEY_UI, nextUi)
        setExpMode('baseline')
        setUiType(nextUi)
        return
      }
    }

    // ★ 2) seqが無い場合は従来通り URLの exp/ui を採用（単発サンプル互換）
    if (isExpMode(urlExp)) {
      sessionStorage.setItem(STORAGE_KEY_EXP, urlExp)
      setExpMode(urlExp)
    } else {
      const saved = sessionStorage.getItem(STORAGE_KEY_EXP)
      const v: ExpMode = isExpMode(saved) ? saved : 'baseline'
      sessionStorage.setItem(STORAGE_KEY_EXP, v)
      setExpMode(v)
    }

    if (isUIType(urlUi)) {
      sessionStorage.setItem(STORAGE_KEY_UI, urlUi)
      setUiType(urlUi)
    } else {
      // 従来仕様：uiが無ければnone
      sessionStorage.setItem(STORAGE_KEY_UI, 'none')
      setUiType('none')
    }
  }, [])

  return { expMode, uiType }
}
