// src/pages/SurveyPrompt.tsx
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SURVEYS } from '../config/surveys'
import { injectPidToGoogleForm, openInNewTab } from '../utils/openSurvey'
import { bumpTrialIndex, getSeqList, getStudy, getTrialIndex } from '../utils/experimentFlow'

export default function SurveyPrompt() {
  const navigate = useNavigate()

  const pid = localStorage.getItem('participant_id') ?? ''
  const study = getStudy() // 'exp1' | 'exp2' | null
  const trialIndex = getTrialIndex() // 0-based
  const seq = getSeqList()
  const totalRounds = seq.length

  // Roundを開いたかどうか：study + trial ごとに別キーにする
  const openedKey = useMemo(() => {
    const s = study ?? 'unknown'
    return `survey_opened_${s}_${trialIndex}`
  }, [study, trialIndex])

  const [roundOpened, setRoundOpened] = useState(false)

  useEffect(() => {
    setRoundOpened(localStorage.getItem(openedKey) === '1')
  }, [openedKey])

  const roundLabel = trialIndex + 1
  const canUse = Boolean(study && totalRounds > 0)

  const openCurrentRoundSurvey = () => {
    if (!canUse) return alert('実験情報（study/seq）が見つかりません。入口リンクから開始してください。')
    if (!pid) return alert('実験IDが取得できません')

    const base = SURVEYS[study!].rounds[trialIndex]
    if (!base) return alert('このRoundのアンケートURLが設定されていません')

    const url = injectPidToGoogleForm(base, pid)
    console.log('[pid]', pid)
    console.log('[survey base]', base)
    console.log('[survey url]', url)
    openInNewTab(url)

    localStorage.setItem(openedKey, '1')
    setRoundOpened(true)
  }

  const goNext = () => {
    if (!canUse) return alert('実験情報（study/seq）が見つかりません。入口リンクから開始してください。')
    if (!roundOpened) return

    // 次のRoundへ
    bumpTrialIndex()

    // 次の試行へ戻す（あなたのStart/Homeの設計に合わせて '/' でOK）
    navigate('/', { replace: true })
  }

  const openFinalSurvey = () => {
    if (!canUse) return alert('実験情報（study/seq）が見つかりません。入口リンクから開始してください。')
    if (!pid) return alert('実験IDが取得できません')

    const url = injectPidToGoogleForm(SURVEYS[study!].final, pid)
    openInNewTab(url)
    alert('最終アンケートを開きました。回答後、このタブを閉じてください。')
  }

  // 最終Roundか？
  const isLastRound = canUse && trialIndex === totalRounds - 1

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
      <h1 className="text-xl font-bold text-slate-900">ご利用いただきありがとうございます！</h1>

      {/* ✅ 最終Roundのときだけ「2つアンケート」強調を出す */}
      {isLastRound && (
        <p className="text-lg font-bold">
          <span className="text-red-600">２つ</span>アンケートに答えてください
        </p>
      )}

      <p className="text-slate-700 text-sm leading-relaxed">
        実験は以上です。<br />
        続いてアンケートへのご協力をお願いします。
      </p>

      {/* 1つ目：そのRoundのアンケート（全Round共通） */}
      <button
        type="button"
        onClick={openCurrentRoundSurvey}
        className="w-full rounded-lg bg-blue-600 text-white py-3 text-sm font-semibold hover:bg-blue-700 transition"
      >
        （{roundLabel}つ目の）アンケートに回答する
      </button>

      {/* ✅ 2つ目：最終RoundのときだけFinalアンケートを出す（青） */}
      {isLastRound ? (
        <button
          type="button"
          onClick={openFinalSurvey}
          disabled={!roundOpened}
          className={`w-full rounded-lg py-3 text-sm font-semibold transition ${
            roundOpened
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-blue-200 text-white cursor-not-allowed'
          }`}
        >
          最後のアンケートに答える
        </button>
      ) : (
        // 最終Round以外：従来通り「次へ」
        <button
          type="button"
          onClick={goNext}
          disabled={!roundOpened}
          className={`w-full rounded-lg py-3 text-sm font-semibold transition ${
            roundOpened
              ? 'bg-slate-800 text-white hover:bg-slate-900'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          次へ
        </button>
      )}

      {!roundOpened && (
        <p className="text-xs text-slate-500">※ 上のアンケートを開いた後にボタンが押せます</p>
      )}

      {!canUse && (
        <p className="text-xs text-red-600">
          ※ study/seq が見つかりません。必ず「順序リンク」から開始してください。
        </p>
      )}
    </div>
  )
}
