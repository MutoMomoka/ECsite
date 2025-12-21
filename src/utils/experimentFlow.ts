// src/utils/experimentFlow.ts
export type StudyKey = 'exp1' | 'exp2'

const KEY_STUDY = 'experiment_study'
const KEY_SEQ = 'experiment_seq'
const KEY_TRIAL = 'experiment_trial_index' // 0-based

function normalizeCsv(raw: string) {
  return (raw || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .join(',')
}

export function initExperimentFromUrlOnce() {
  const params = new URLSearchParams(window.location.search)
  const studyRaw = (params.get('study') || '').trim()
  const seqRaw = (params.get('seq') || '').trim()

  const study: StudyKey | null =
    studyRaw === 'exp1' || studyRaw === 'exp2' ? studyRaw : null

  const seq = normalizeCsv(seqRaw)

  // ✅ 入口リンクのときだけ初期化
  if (study && seq) {
    sessionStorage.setItem(KEY_STUDY, study)
    sessionStorage.setItem(KEY_SEQ, seq)
    sessionStorage.setItem(KEY_TRIAL, '0')
    return
  }

  // ✅ 入口じゃなくても trial が無いなら保険で作る（重要）
  if (sessionStorage.getItem(KEY_TRIAL) == null) {
    sessionStorage.setItem(KEY_TRIAL, '0')
  }
}

export function getStudy(): StudyKey | null {
  const s = sessionStorage.getItem(KEY_STUDY)
  return s === 'exp1' || s === 'exp2' ? s : null
}

export function getTrialIndex(): number {
  const raw = sessionStorage.getItem(KEY_TRIAL)
  const n = Number(raw ?? '0')
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0
}

export function setTrialIndex(n: number) {
  sessionStorage.setItem(KEY_TRIAL, String(Math.max(0, Math.floor(n))))
}

export function bumpTrialIndex() {
  setTrialIndex(getTrialIndex() + 1)
}

export function getSeqList(): string[] {
  const raw = sessionStorage.getItem(KEY_SEQ) || ''
  return normalizeCsv(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function getCurrentConditionToken(): string | null {
  const seq = getSeqList()
  const idx = getTrialIndex()
  return seq[idx] ?? null
}
