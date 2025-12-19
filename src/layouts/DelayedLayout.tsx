// src/layouts/DelayedLayout.tsx
import { Outlet } from 'react-router-dom'
import { useExperimentParams } from '../hooks/useExperimentParams'
import { useTransition } from '../context/TransitionContext'
import LoadingUI from '../components/LoadingUI'

export default function DelayedLayout() {
  const { uiType } = useExperimentParams()
  const { isTransitioning, progress, delayMs } = useTransition()

  return (
    <div className="relative min-h-screen">
      {isTransitioning && (
        <>
          {/* 白レイヤー：Aの上に固定で被せる */}
          <div className="fixed inset-0 bg-white/70 backdrop-blur-[1px] z-50" />

          {/* UI条件のみ表示（noneは絶対に出さない） */}
          {uiType !== 'none' && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center">
              <LoadingUI
                type={uiType}
                progress={progress}
                totalMs={delayMs} // 固定「あと◯秒」表示用
                message="画面の準備をしています..."
              />
            </div>
          )}
        </>
      )}

      <Outlet />
    </div>
  )
}
