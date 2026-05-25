import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../api/client.js'
import { useStore } from '../hooks/useStore.jsx'

export default function AdminLoginPage() {
  const { setAdminToken } = useStore()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const result = await adminLogin(username, password)
      setAdminToken(result.token)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-slate-900">ចូលគ្រប់គ្រងហាង</h2>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="ឈ្មោះអ្នកប្រើ"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          type="password"
          placeholder="លេខសម្ងាត់"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        <button type="submit" className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          ចូលប្រព័ន្ធ
        </button>
      </form>
    </main>
  )
}
