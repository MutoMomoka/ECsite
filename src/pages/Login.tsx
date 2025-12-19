// src/pages/Login.tsx
export default function Login() {
  return (
    <section className="space-y-4 max-w-md">
      <h2 className="text-lg font-semibold text-slate-800">ログイン</h2>
      <div className="space-y-2">
        <label className="block text-sm text-slate-700">
          メールアドレス
          <input
            type="email"
            className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm text-slate-700">
          パスワード
          <input
            type="password"
            className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </label>
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full">
        ログイン（モック）
      </button>
    </section>
  )
}
