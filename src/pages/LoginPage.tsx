import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FaLock } from 'react-icons/fa'
import { useAuth } from '../contexts/AuthContext'
import { getApiErrorMessage } from '../services/apiClient'
import { useToasts } from '../contexts/ToastContext'

type LoginFormValues = {
  usernameOrEmail: string
  password: string
}

export function LoginPage() {
  const { login, loading } = useAuth()
  const { addToast } = useToasts()
  const navigate = useNavigate()
  const location = useLocation()

  const [submitting, setSubmitting] = useState(false)

  const from = (location.state as any)?.from ?? '/home'
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { usernameOrEmail: '', password: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true)
    try {
      const payload = {
        password: values.password,
        ...(values.usernameOrEmail.includes('@') ? { email: values.usernameOrEmail } : { username: values.usernameOrEmail }),
      }
      await login(payload)
      navigate(from, { replace: true })
    } catch (e) {
      addToast('error', getApiErrorMessage(e))
    } finally {
      setSubmitting(false)
    }
  })

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-spotify-green/15 ring-1 ring-spotify-green/30">
            <FaLock className="h-5 w-5 text-spotify-green" />
          </div>
          <h1 className="text-xl font-semibold text-neutral-50">Login</h1>
        </div>

        <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit}>
          <div>
            <label className="text-sm text-neutral-200" htmlFor="usernameOrEmail">
              Username or Email
            </label>
            <input
              id="usernameOrEmail"
              type="text"
              autoComplete="username"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('usernameOrEmail', { required: 'Username or email is required' })}
            />
            {errors.usernameOrEmail ? <p className="mt-1 text-xs text-red-400">{errors.usernameOrEmail.message}</p> : null}
          </div>

          <div>
            <label className="text-sm text-neutral-200" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('password', { required: 'Password is required' })}
            />
            {errors.password ? <p className="mt-1 text-xs text-red-400">{errors.password.message}</p> : null}
          </div>

          <button
            type="submit"
            disabled={loading || submitting}
            className="mt-2 rounded-full bg-spotify-green px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105 disabled:opacity-60"
          >
            {submitting ? 'Logging in...' : 'Login'}
          </button>

          <p className="text-center text-xs text-neutral-400">
            No account?{' '}
            <Link className="text-spotify-green hover:underline" to="/register">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

