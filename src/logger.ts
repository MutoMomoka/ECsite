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

// ✅ ExperimentInit が保存している前提のキー（なければここで補完する）
const KEY_STUDY = 'experiment_study'
const KEY_SEQ = 'experiment_seq'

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
  const override = localStorage.getItem(KEY_PID_OVERRIDE)
  if (override && override.trim()) return override.trim()
  return localStorage.getItem('participant_id') ?? ''
}

function isExpMode(x: any) {
  return x === 'baseline' || x === 'fast' || x === 'slow'
}
function isUiType(x: any) {
  return x === 'none' || x === 'progress' || x === 'spinner' || x === 'text' || x === 'progress-text'
}

function getExpMode() {
  const v = sessionStorage.getItem(KEY_EXP_MODE)
  return isExpMode(v) ? v : 'baseline'
}
function getUiType() {
  const v = sessionStorage.getItem(KEY_UI_TYPE)
  return isUiType(v) ? v : 'none'
}

/**
 * ✅ route（/path?query）から study/seq を読み取って sessionStorage を補完する
 * - ExperimentInit より logger が先に走っても、ここで復元できるようにする
 */
function syncStudySeqFromRoute(route: string) {
  const qIndex = route.indexOf('?')
  if (qIndex === -1) return

  const search = route.slice(qIndex + 1)
  const params = new URLSearchParams(search)

  const study = params.get('study')
  const seq = params.get('seq')

  // 既に入っているなら触らない（上書きしない）
  if (study && !sessionStorage.getItem(KEY_STUDY)) {
    sessionStorage.setItem(KEY_STUDY, study)
  }
  if (seq && !sessionStorage.getItem(KEY_SEQ)) {
    sessionStorage.setItem(KEY_SEQ, seq)
  }
}

/**
 * ✅ trial に応じて「今この瞬間の条件(exp/ui)」を sessionStorage に同期する
 * - ここが study/seq に依存してるので、先に route から補完するのがポイント
 */
function syncConditionStorageFromExperiment(route: string) {
  // ✅ まず route から study/seq を補完（これで getStudy() が null になりにくい）
  syncStudySeqFromRoute(route)

  const study = getStudy()
  const token = getCurrentConditionToken()
  if (!study || !token) return

  if (study === 'exp1') {
    const nextExp = isExpMode(token) ? token : 'baseline'
    sessionStorage.setItem(KEY_EXP_MODE, nextExp)
    sessionStorage.setItem(KEY_UI_TYPE, 'none')
    return
  }

  if (study === 'exp2') {
    const nextUi = isUiType(token) ? token : 'none'
    sessionStorage.setItem(KEY_EXP_MODE, 'baseline')
    sessionStorage.setItem(KEY_UI_TYPE, nextUi)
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
function ensureSessionBoundary(route: string) {
  syncConditionStorageFromExperiment(route)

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
    sessionStorage.setItem(KEY_SESSION_STARTED_ONCE, '')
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
 */
function resolveEndpoint(path: string) {
  const base = localStorage.getItem(KEY_LOG_SERVER_URL)
  if (base && base.trim()) {
    return `${base.replace(/\/+$/, '')}${path}`
  }
  return path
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
    credentials: 'include',
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`POST ${url} failed: ${res.status}`)
}

function basePayload(type: string, route: string, meta?: AnyObj) {
  ensureSessionBoundary(route)

  return {
    ts: now(),
    participantId: getPid(),
    sessionId: sessionStorage.getItem(KEY_SESSION_ID) ?? '',
    type,
    route: route || null,
    ui: getUiType(),
    meta: {
      session_condition: sessionStorage.getItem(KEY_SESSION_CONDITION),
      exp_started_at: Number(sessionStorage.getItem(KEY_EXP_STARTED_AT) ?? now()),
      ...((meta ?? {}) as AnyObj),
    },
  }
}

export const logger = {
  configure(opts: { participantId?: string; serverUrl?: string }) {
    if (opts.participantId && opts.participantId.trim()) {
      localStorage.setItem(KEY_PID_OVERRIDE, opts.participantId.trim())
    }
    if (opts.serverUrl && opts.serverUrl.trim()) {
      localStorage.setItem(KEY_LOG_SERVER_URL, opts.serverUrl.trim())
    }
  },

  async sessionStartOnce(route: string) {
    // ✅ ここでも boundary 確定（study/seq 補完も走る）
    ensureSessionBoundary(route)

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

  async purchaseComplete(route: string, data?: AnyObj) {
    try {
      await postLog(basePayload('purchase_complete', route, data ?? {}))
    } catch (e) {
      console.warn('[logger] purchaseComplete failed', e)
    }
  },
}
