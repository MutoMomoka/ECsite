import { useTransition } from '../context/TransitionContext'

export function useDelayedNavigate() {
  const { startTransition } = useTransition()
  return startTransition
}
