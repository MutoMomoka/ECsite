// src/logger.ts
import { getStudy, getTrialIndex, getCurrentConditionToken } from './utils/experimentFlow'

type AnyObj = Record<string, any>

const KEY_SESSION_ID = 'session_id'
const KEY_SESSION_STARTED_ONCE = 'session_started_once'
const KEY_EXP_STARTED_AT = 'exp_started_at'
const KEY_SESSION_CONDITION = 'session_condition'
const KEY_LAST_TRIAL_SEEN = 'session_last_trial_seen'

const KEY_EXP_MODE = 'experiment_expMode'
const KEY_UI_TYPE = 'experiment_uiType'

// ✅ 任意: StartPage などから上書き設定できるように（互換用）
const KEY_LOG_SERVER_URL = 'log_server_url_override' // 例: "http://localhost:3001"
const KEY_PID_OVERRIDE = 'participant_id_override'

function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

function now() {
  return Date.now()
}

function getPid() {
  // ✅ 既存運用 participant_id を尊重しつつ、上書きも許可
  const override = localStorage.getItem(KEY_PID_OVERRIDE)
  if (override && override.trim()) return override.trim()
  return localStorage.getItem('participant_id') ?? ''
}

function getExpMode() {
  return sessionStorage.getItem(KEY_EXP_MODE) ?? 'baseline'
}
function getUiType() {
  return sessionStorage.getItem(KEY_UI_TYPE) ?? 'none'
}

/**
 * ✅ trial に応じて「今この瞬間の条件(exp/ui)」を sessionStorage に同期する
 * - exp1: token = baseline/fast/slow -> expMode に反映、uiType=none
 * - exp2: token = progress/... -> uiType に反映、expMode=baseline
 */
function syncConditionStorageFromExperiment() {
  const study = getStudy()
  const token = getCurrentConditionToken()
  if (!study || !token) return

  if (study === 'exp1') {
    sessionStorage.setItem(KEY_EXP_MODE, token) // baseline/fast/slow
    sessionStorage.setItem(KEY_UI_TYPE, 'none')
    return
  }
  if (study === 'exp2') {
    sessionStorage.setItem(KEY_EXP_MODE, 'baseline')
    sessionStorage.setItem(KEY_UI_TYPE, token) // progress/text/spinner/progress-text/...
  }
}

/**
 * ✅ Adminで絞れる「条件文字列」を作る（trialごとに変わる）
 */
function buildSessionCondition() {
  const study = getStudy() ?? 'unknown'
  const trial = getTrialIndex()
  const exp = getExpMode()
  const ui = getUiType()
  return `study=${study};trial=${trial};exp=${exp};ui=${ui}`
}

/**
 * ✅ trial が変わったら「新しい session_id」を切る（＝Adminで別行になる）
 */
function ensureSessionBoundary() {
  syncConditionStorageFromExperiment()

  const currentTrial = getTrialIndex()
  const lastTrialRaw = sessionStorage.getItem(KEY_LAST_TRIAL_SEEN)
  const lastTrial = Number(lastTrialRaw ?? '-1')

  const cond = buildSessionCondition()
  const prevCond = sessionStorage.getItem(KEY_SESSION_CONDITION)

  const shouldStartNew =
    !sessionStorage.getItem(KEY_SESSION_ID) ||
    (Number.isFinite(lastTrial) && currentTrial !== lastTrial) ||
    prevCond !== cond

  if (shouldStartNew) {
    sessionStorage.setItem(KEY_SESSION_ID, `s-${uuid()}`)
    sessionStorage.setItem(KEY_SESSION_STARTED_ONCE, '') // 未開始に戻す
    sessionStorage.setItem(KEY_EXP_STARTED_AT, String(now()))
    sessionStorage.setItem(KEY_SESSION_CONDITION, cond)
    sessionStorage.setItem(KEY_LAST_TRIAL_SEEN, String(currentTrial))
  } else {
    sessionStorage.setItem(KEY_SESSION_CONDITION, cond)
    sessionStorage.setItem(KEY_LAST_TRIAL_SEEN, String(currentTrial))
  }
}

/**
 * ✅ 送信先
 * - 基本は Vite proxy 経由で "/api/log"
 * - ただし StartPage の configure などで "http://localhost:3001" を入れた場合は直叩きも可能
 */
function resolveEndpoint(path: string) {
  const base = localStorage.getItem(KEY_LOG_SERVER_URL)
  if (base && base.trim()) {
    return `${base.replace(/\/+$/, '')}${path}`
  }
  return path // proxy 前提
}

async function postLog(payload: {
  ts: number
  participantId: string
  sessionId: string
  type: string
  route: string | null
  ui: string | null
  meta: AnyObj
}) {
  const url = resolveEndpoint('/api/log')
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // CORSでもproxyでも動くように（credentials不要なら省略でOK）
    credentials: 'include',
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error(`POST ${url} failed: ${res.status}`)
}

function basePayload(type: string, route: string, meta?: AnyObj) {
  ensureSessionBoundary()

  return {
    ts: now(),
    participantId: getPid(),
    sessionId: sessionStorage.getItem(KEY_SESSION_ID) ?? '',
    type,
    route: route || null,
    ui: getUiType(), // Express 側の sessions.ui に入りやすい
    meta: {
      session_condition: sessionStorage.getItem(KEY_SESSION_CONDITION),
      exp_started_at: Number(sessionStorage.getItem(KEY_EXP_STARTED_AT) ?? now()),
      ...((meta ?? {}) as AnyObj)
    }
  }
}

export const logger = {
  /**
   * ✅ 互換: StartPage.tsx が呼んでいる想定
   * - participantId を上書きしたい場合に使える
   * - serverUrl を入れると proxy を介さず直接叩く（任意）
   */
  configure(opts: { participantId?: string; serverUrl?: string }) {
    if (opts.participantId && opts.participantId.trim()) {
      localStorage.setItem(KEY_PID_OVERRIDE, opts.participantId.trim())
    }
    if (opts.serverUrl && opts.serverUrl.trim()) {
      localStorage.setItem(KEY_LOG_SERVER_URL, opts.serverUrl.trim())
    }
  },

  /**
   * ✅ 1セッションにつき1回だけ start を送る
   */
  async sessionStartOnce(route: string) {
    ensureSessionBoundary()

    const startedForThisSession =
      sessionStorage.getItem(KEY_SESSION_STARTED_ONCE) === sessionStorage.getItem(KEY_SESSION_ID)

    if (startedForThisSession) return

    const payload = basePayload('session_start', route)

    try {
      await postLog(payload)
      sessionStorage.setItem(KEY_SESSION_STARTED_ONCE, sessionStorage.getItem(KEY_SESSION_ID) ?? '')
    } catch (e) {
      console.warn('[logger] sessionStartOnce failed', e)
    }
  },

  async sessionEnd(route: string) {
    try {
      await postLog(basePayload('session_end', route))
    } catch (e) {
      console.warn('[logger] sessionEnd failed', e)
    }
  },

  /**
   * ✅ Express(index.js) が "route" を見て updateLastRoute してるので "route" に統一
   * （あなたの App.tsx では routeChange を呼んでいるので互換で残す）
   */
  async routeChange(route: string) {
    try {
      await postLog(basePayload('route', route))
    } catch (e) {
      console.warn('[logger] routeChange failed', e)
    }
  },

  async click(route: string, data: AnyObj) {
    try {
      await postLog(basePayload('click', route, data))
    } catch (e) {
      console.warn('[logger] click failed', e)
    }
  },

  async custom(route: string, data: AnyObj) {
    try {
      await postLog(basePayload('custom', route, data))
    } catch (e) {
      console.warn('[logger] custom failed', e)
    }
  },

  /**
   * ✅ 互換: Complete.tsx が purchaseComplete を呼んでる想定
   * Express側は type === "purchase_complete" を見て markPurchase するので合わせる
   */
  async purchaseComplete(route: string, data?: AnyObj) {
    try {
      await postLog(basePayload('purchase_complete', route, data ?? {}))
    } catch (e) {
      console.warn('[logger] purchaseComplete failed', e)
    }
  }
}
