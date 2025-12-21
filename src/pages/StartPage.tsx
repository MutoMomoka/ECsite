// src/pages/StartPage.tsx
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { logger } from '../logger'

function guessDefaultServerUrl() {
  return localStorage.getItem('log_server_url') ?? 'http://localhost:3001'
}

function ensureToken() {
  const key = 'exp_token'
  const existing = localStorage.getItem(key)
  if (existing) return existing
  const token =
    crypto?.randomUUID?.() ??
    `t_${Math.random().toString(16).slice(2)}_${Date.now()}`
  localStorage.setItem(key, token)
  return token
}

export default function StartPage() {
  const nav = useNavigate()
  const [sp] = useSearchParams()

  // ✅ exp / ui をURLから取得（無ければデフォルト）
  const exp = sp.get('exp') ?? 'baseline'
  const ui = sp.get('ui') ?? 'spinner'

  const startHref = useMemo(
    () => `/?exp=${encodeURIComponent(exp)}&ui=${encodeURIComponent(ui)}`,
    [exp, ui]
  )

  // （任意）入力欄として残すならそのまま
  const [serverUrl, setServerUrl] = useState(guessDefaultServerUrl())

  // ✅ 実験ID（=匿名の participantId として使う）
  const token = useMemo(() => ensureToken(), [])

  const canStart = serverUrl.trim().length > 0

  return (
    <div className="min-h-[70vh] flex items-start justify-center py-10">
      <div className="w-full max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">実験開始</h1>
          <p className="mt-2 text-slate-600">
            条件:{' '}
            <span className="font-semibold text-slate-900">
              exp={exp} / ui={ui}
            </span>
          </p>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <div className="font-semibold text-slate-900">実験ID（自動発行）</div>
            <div className="mt-1 font-mono text-slate-700 break-all">{token}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Log Server URL
              </label>
              <input
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
              <p className="mt-2 text-xs text-slate-500">
                ※ 本番は .env の VITE_LOG_SERVER_URL を使う運用でもOK（この入力欄は消してもOK）
              </p>
            </div>

            <div className="pt-2">
              <button
                className={[
                  'w-full rounded-2xl px-5 py-4 text-base font-semibold transition',
                  canStart
                    ? 'bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-950'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                ].join(' ')}
                disabled={!canStart}
                onClick={() => {
                  if (!serverUrl.trim()) {
                    alert('Log Server URL を入力してください')
                    return
                  }

                  // 入力欄を使う運用なら保存
                  localStorage.setItem('log_server_url', serverUrl.trim())

                  // ✅ token を participantId として固定（匿名OK）
                  logger.configure({
                    participantId: token,
                    serverUrl: serverUrl.trim()
                  })

                  // ✅ session_start を1回だけ送る（開始時刻が必ず入る）
                  logger.sessionStartOnce(startHref)

                  nav(startHref)
                }}
              >
                実験を開始する
              </button>

              <div className="mt-4 text-xs text-slate-500">
                直接開く：{' '}
                <a className="underline hover:text-slate-700" href={startHref}>
                  {startHref}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-xs text-slate-500">
          実験ID（自動発行）はブラウザに保存されます。別ブラウザ/別端末だと実験IDが変わります。
        </div>
      </div>
    </div>
  )
}
