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
          <div className="fixed inset-0 bg-white/70 backdrop-blur-[1px] z-50" />
          {uiType !== 'none' && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center">
              <LoadingUI
                type={uiType}
                progress={progress}
                totalMs={delayMs}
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
