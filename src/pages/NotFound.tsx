// src/pages/NotFound.tsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="text-center space-y-4">
      <h2 className="text-2xl font-bold text-slate-800">404 Not Found</h2>
      <p className="text-sm text-slate-600">
        お探しのページは見つかりませんでした。
      </p>
      <Link
        to="/"
        className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        ホームに戻る
      </Link>
    </section>
  )
}
