// src/components/ExperimentInit.tsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initExperimentFromUrlOnce } from '../utils/experimentFlow'

export default function ExperimentInit() {
  const loc = useLocation()

  // URLの ?study=...&seq=... を踏んだ瞬間に sessionStorage を初期化
  // 入口リンク以外でも trial が無ければ保険で作る
  useEffect(() => {
    initExperimentFromUrlOnce()
  }, [loc.search])

  return null
}
