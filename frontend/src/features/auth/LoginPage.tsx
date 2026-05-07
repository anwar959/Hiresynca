import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import useAuth from './useAuth'
import {
  Eye,
  EyeOff,
  ShieldUserIcon,
  SquareArrowRightEnter,
} from 'lucide-react'

const LoginPage = () => {
  const { login, isLoading, error, clearError } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' })
  const isSubmitDisabled =
    isLoading || !email.trim() || !password.trim()

  useEffect(() => {
    if (error) {
      toast.error(error.message || 'Username atau password salah. Silakan coba lagi.')
    }
  }, [error])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = {
      email: email.trim() ? '' : 'Email wajib diisi.',
      password: password.trim() ? '' : 'Password wajib diisi.',
    }
    setFieldErrors(nextErrors)
    try {
      const response = await login(email, password)
      console.log('Login berhasil:', response?.message ?? 'OK')
      navigate('/', { replace: true })
    } catch (loginError) {
      console.error('Login gagal:', loginError)
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-sky-100 p-6 text-stone-900 sm:p-10">
      <div className="pointer-events-none absolute -left-20 top-24 h-64 w-64 rounded-full bg-blue-200/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-200/70 blur-3xl" />
      <form
        className="relative grid w-full max-w-md gap-5 rounded-2xl border border-white/70 bg-white/80 p-8 shadow-[0_30px_70px_rgba(15,82,186,0.18)] backdrop-blur"
        onSubmit={handleSubmit}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10">
            <ShieldUserIcon className="h-8 w-8 text-blue-700" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-500">
            Secure HR Access
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-stone-900">
            Hiresynca
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Manajemen akses tenaga kerja dengan sekali masuk.
          </p>
        </div>
        <label className="grid gap-2 text-sm text-stone-600">
          <span className="text-xs font-medium">Email Address</span>
          <input
            type="email"
            value={email}
            onChange={(event) => {
              clearError()
              setFieldErrors((prev) => ({ ...prev, email: '' }))
              setEmail(event.target.value)
            }}
            required
            className="rounded-xl border border-stone-900/10 bg-white/90 px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          {fieldErrors.email ? (
            <span className="text-xs text-red-500">{fieldErrors.email}</span>
          ) : null}
        </label>
        <label className="grid gap-2 text-sm text-stone-600">
          <span className="text-xs font-medium">Password</span>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => {
                clearError()
                setFieldErrors((prev) => ({ ...prev, password: '' }))
                setPassword(event.target.value)
              }}
              required
              className="w-full rounded-xl border border-stone-900/10 bg-white/90 px-4 py-3 pr-12 text-sm text-stone-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-500 transition hover:text-stone-700"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {fieldErrors.password ? (
            <span className="text-xs text-red-500">{fieldErrors.password}</span>
          ) : null}
        </label>
        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          type="submit"
          disabled={isSubmitDisabled}
        >
          {isLoading ? 'Memproses...' : 'Masuk'}
          <SquareArrowRightEnter className="ml-2 h-4 w-4" />
        </button>
      </form>
    </main>
  )
}

export default LoginPage
