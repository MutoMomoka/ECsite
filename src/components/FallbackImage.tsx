import { useEffect, useMemo, useState } from 'react'

type Props = {
  candidates: string[]
  alt?: string
  className?: string
}

export default function FallbackImage({ candidates, alt = '', className }: Props) {
  const list = useMemo(() => Array.from(new Set(candidates.filter(Boolean))), [candidates])

  const [idx, setIdx] = useState(0)

  // ✅ candidates が変わったら先頭から試し直す（これが超重要）
  useEffect(() => {
    setIdx(0)
  }, [list.join('|')])

  const src = list[idx] ?? '/images/placeholder.jpg'

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        // ✅ 連打や連続エラーでも安全な書き方（古い idx を踏まない）
        setIdx((prev) => (prev < list.length - 1 ? prev + 1 : 9999))
      }}
      draggable={false}
    />
  )
}
