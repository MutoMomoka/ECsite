// src/hooks/useExperimentParams.ts
import { useLayoutEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getCurrentConditionToken, getStudy, getTrialIndex } from '../utils/experimentFlow'

const STORAGE_KEY_EXP = 'experiment_expMode'
const STORAGE_KEY_UI = 'experiment_uiType'
const STORAGE_KEY_COND = 'session_condition'

export type ExpMode = 'baseline' | 'fast' | 'slow'
export type UIType = 'none' | 'progress' | 'spinner' | 'text' | 'progress-text'

function isExpMode(x: any): x is ExpMode {
  return x === 'baseline' || x === 'fast' || x === 'slow'
}
function isUIType(x: any): x is UIType {
  return x === 'none' || x === 'progress' || x === 'spinner' || x === 'text' || x === 'progress-text'
}

function readExpFromSession(): ExpMode {
  const saved = sessionStorage.getItem(STORAGE_KEY_EXP)
  return isExpMode(saved) ? saved : 'baseline'
}
function readUiFromSession(): UIType {
  const saved = sessionStorage.getItem(STORAGE_KEY_UI)
  return isUIType(saved) ? saved : 'none'
}

function writeCondition(study: string | null, expMode: ExpMode, uiType: UIType) {
  const trial = getTrialIndex() // 0-based
  const s = study ?? 'unknown'
  const cond = `study=${s};trial=${trial};exp=${expMode};ui=${uiType}`
  sessionStorage.setItem(STORAGE_KEY_COND, cond)
}

export function useExperimentParams() {
  const location = useLocation()

  const [expMode, setExpMode] = useState<ExpMode>(() => readExpFromSession())
  const [uiType, setUiType] = useState<UIType>(() => readUiFromSession())

  useLayoutEffect(() => {
    const params = new URLSearchParams(location.search)
    const urlExp = params.get('exp')
    const urlUi = params.get('ui')

    // =========================
    // 1) study/seq による実験フローを最優先
    // =========================
    const study = getStudy() // 'exp1' | 'exp2' | null
    const token = getCurrentConditionToken() // seq の current token

    if (study && token) {
      if (study === 'exp1') {
        const nextExp: ExpMode = isExpMode(token) ? token : 'baseline'
        const nextUi: UIType = 'none'

        sessionStorage.setItem(STORAGE_KEY_EXP, nextExp)
        sessionStorage.setItem(STORAGE_KEY_UI, nextUi)
        writeCondition(study, nextExp, nextUi)

        setExpMode(nextExp)
        setUiType(nextUi)
        return
      }

      if (study === 'exp2') {
        const nextExp: ExpMode = 'baseline'
        const nextUi: UIType = isUIType(token) ? token : 'none'

        sessionStorage.setItem(STORAGE_KEY_EXP, nextExp)
        sessionStorage.setItem(STORAGE_KEY_UI, nextUi)
        writeCondition(study, nextExp, nextUi)

        setExpMode(nextExp)
        setUiType(nextUi)
        return
      }
    }

    // =========================
    // 2) study/seq が無い場合（単発リンク互換）
    // =========================
    let nextExp: ExpMode
    let nextUi: UIType

    if (isExpMode(urlExp)) nextExp = urlExp
    else nextExp = readExpFromSession()

    if (isUIType(urlUi)) nextUi = urlUi
    else nextUi = 'none'

    sessionStorage.setItem(STORAGE_KEY_EXP, nextExp)
    sessionStorage.setItem(STORAGE_KEY_UI, nextUi)
    writeCondition(study, nextExp, nextUi)

    setExpMode(nextExp)
    setUiType(nextUi)
  }, [location.pathname, location.search])

  return { expMode, uiType }
}
