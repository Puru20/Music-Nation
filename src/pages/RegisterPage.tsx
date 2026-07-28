import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FaUserPlus } from 'react-icons/fa'
import { useAuth } from '../contexts/AuthContext'
import { getApiErrorMessage } from '../services/apiClient'
import { useToasts } from '../contexts/ToastContext'

type RegisterFormValues = {
  username?: string
  name?: string
  email: string
  password: string
  role?: string
}

export function RegisterPage() {
  const { register: registerUser, loading } = useAuth()
  const { addToast } = useToasts()
  const navigate = useNavigate()

  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ defaultValues: { username: '', name: '', email: '', password: '', role: 'user' } })

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true)
    try {
      await registerUser({
        username: values.username || values.name,
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role || 'user',
      })
      navigate('/home', { replace: true })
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
            <FaUserPlus className="h-5 w-5 text-spotify-green" />
          </div>
          <h1 className="text-xl font-semibold text-neutral-50">Create account</h1>
        </div>

        <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit}>
          <div>
            <label className="text-sm text-neutral-200" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('username', { required: 'Username is required' })}
            />
            {errors.username ? <p className="mt-1 text-xs text-red-400">{errors.username.message}</p> : null}
          </div>

          <div>
            <label className="text-sm text-neutral-200" htmlFor="name">
              Display Name (optional)
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('name')}
            />
            {errors.name ? <p className="mt-1 text-xs text-red-400">{errors.name.message}</p> : null}
          </div>

          <div>
            <label className="text-sm text-neutral-200" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('email', { required: 'Email is required' })}
            />
            {errors.email ? <p className="mt-1 text-xs text-red-400">{errors.email.message}</p> : null}
          </div>

          <div>
            <label className="text-sm text-neutral-200" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('password', { required: 'Password is required' })}
            />
            {errors.password ? <p className="mt-1 text-xs text-red-400">{errors.password.message}</p> : null}
          </div>

          <div>
            <label className="text-sm text-neutral-200" htmlFor="role">
              Role
            </label>
            <select
              id="role"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('role')}
            >
              <option value="user">User</option>
              <option value="artist">Artist</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || submitting}
            className="mt-2 rounded-full bg-spotify-green px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105 disabled:opacity-60"
          >
            {submitting ? 'Creating...' : 'Create account'}
          </button>

          <p className="text-center text-xs text-neutral-400">
            Already have an account?{' '}
            <Link className="text-spotify-green hover:underline" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

