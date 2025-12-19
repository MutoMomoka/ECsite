// src/components/LoadingUI.tsx
import Spinner from './Spinner'

type Props = {
  type?: 'progress' | 'spinner' | 'text' | 'progress-text'
  progress?: number

  // ✅ 追加：固定表示用（例：5000ms → 「あと5秒で切り替わります」）
  totalMs?: number

  message?: string
}

export default function LoadingUI({
  type = 'spinner',
  progress = 0,
  totalMs = 0,
  message,
}: Props) {
  // ✅ カウントダウンしない：最初に決まった総時間から固定文言を作る
  const fixedSec = Math.max(0, Math.round(totalMs / 1000))

  return (
    <div className="w-[340px] max-w-[90vw] bg-white rounded-2xl shadow-md p-8 flex flex-col items-center gap-6">
      {/* progress-text（固定表示） */}
      {type === 'progress-text' && (
        <p className="text-lg font-medium text-slate-700 text-center">
          あと{fixedSec}秒で切り替わります
        </p>
      )}

      {/* progress */}
      {type === 'progress' && (
        <div className="w-full space-y-3">
          <div className="w-full max-w-[280px] mx-auto h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2f80ed] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-slate-500 text-center">
            {Math.round(progress)}%
          </p>
        </div>
      )}

      {/* spinner */}
      {type === 'spinner' && (
        <div className="scale-150">
          <Spinner />
        </div>
      )}

      {/* text */}
      {type === 'text' && (
        <p className="text-lg font-medium text-slate-700 text-center">
          {message || '画面の準備をしています...'}
        </p>
      )}
    </div>
  )
}
