import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { logger } from '../logger.ts'

function guessDefaultServerUrl() {
  return localStorage.getItem('log_server_url') ?? 'http://localhost:3001'
}

function ensureToken() {
  const key = 'exp_token'
  const existing = localStorage.getItem(key)
  if (existing) return existing
  const token = crypto?.randomUUID?.() ?? `t_${Math.random().toString(16).slice(2)}_${Date.now()}`
  localStorage.setItem(key, token)
  return token
}

export default function StartPage() {
  const nav = useNavigate()
  const [sp] = useSearchParams()
  const ui = sp.get('ui') ?? 'spinner'

  // 参加者に入力させるID（任意）
  const [participantId, setParticipantId] = useState(localStorage.getItem('participant_id') ?? '')

  // ログ送信先
  const [serverUrl, setServerUrl] = useState(guessDefaultServerUrl())

  // 実験の主キー（自動発行）
  const token = useMemo(() => ensureToken(), [])

  const startHref = useMemo(() => `/?ui=${encodeURIComponent(ui)}`, [ui])

  // オンライン運用では participantId は任意なので必須条件に入れない
  const canStart = serverUrl.trim().length > 0

  return (
    <div className="min-h-[70vh] flex items-start justify-center py-10">
      <div className="w-full max-w-2xl">
        {/* タイトル */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">実験開始</h1>
          <p className="mt-2 text-slate-600">
            UI条件: <span className="font-semibold text-slate-900">{ui}</span>
          </p>

          {/* 実験ID（自動） */}
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <div className="font-semibold text-slate-900">実験ID（自動発行）</div>
            <div className="mt-1 font-mono text-slate-700 break-all">{token}</div>
          </div>
        </div>

        {/* カード */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-6 space-y-6">
            {/* 被験者ID（任意） */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                被験者ID（任意）
              </label>
              <input
                value={participantId}
                onChange={(e) => setParticipantId(e.target.value)}
                placeholder="例：P01（入力しなくても進めます）"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
              <p className="mt-2 text-xs text-slate-500">
                ※ オンライン実験では「実験ID（自動）」で照合するため、未入力でも問題ありません。
              </p>
            </div>

            {/* サーバURL */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Log Server URL
              </label>
              <input
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                placeholder="例：https://your-log-server.example.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />

              {/* いまはオンライン想定なので文言を更新 */}
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <div className="font-semibold mb-1">注意</div>
                <div className="leading-relaxed">
                  オンライン実験では <span className="font-mono">HTTPS</span> のログサーバURLを使うのがおすすめです（例：
                  Render / Fly.io など）。ローカルサーバの場合は環境によって送信できないことがあります。
                </div>
              </div>
            </div>

            {/* 開始ボタン */}
            <div className="pt-2">
              <button
                className={[
                  'w-full rounded-2xl px-5 py-4 text-base font-semibold transition',
                  canStart
                    ? 'bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-950'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                ].join(' ')}
                onClick={() => {
                  console.log('[StartPage] clicked', { token, participantId, serverUrl, ui })

                  if (!serverUrl.trim()) {
                    alert('Log Server URL を入力してください')
                    return
                  }

                  // 任意IDは保存（未入力でもOK）
                  localStorage.setItem('participant_id', participantId.trim())
                  localStorage.setItem('log_server_url', serverUrl.trim())

                  // ⭐重要：ログの主キーは token（= participantId として logger に渡す）
                  logger.configure({ participantId: token, serverUrl: serverUrl.trim(), ui })
                  logger.sessionStart(startHref)

                  nav(startHref)
                }}
                disabled={!canStart}
              >
                実験を開始する
              </button>

              <div className="mt-4 text-xs text-slate-500">
                直接開く（ログなしの可能性あり）：{' '}
                <a className="underline hover:text-slate-700" href={startHref}>
                  {startHref}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 補足 */}
        <div className="mt-6 text-xs text-slate-500">
          実験ID（自動発行）はブラウザに保存されます。別ブラウザ/別端末だと実験IDが変わるので、同じ端末でアンケートまで進めてください。
        </div>
      </div>
    </div>
  )
}
