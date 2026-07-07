import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { EmptyState } from '../components/EmptyState'

export function UserProfilePage() {
  const { user, role, logout, loading } = useAuth()
  const navigate = useNavigate()

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">Loading...</div>
      </div>
    )
  }

  if (!user) return <EmptyState title="No user session" description="Please login again." />

  const avatar = (user as any).avatarUrl ?? (user as any).image
  const joinedAt = user.joinedAt

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
              {avatar ? <img src={avatar} alt={user.name ?? 'User'} className="h-full w-full object-cover" /> : null}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-neutral-50">{user.name ?? 'User'}</h1>
              <p className="mt-1 text-sm text-neutral-400">{user.email ?? ''}</p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-xs text-neutral-400">Role</p>
              <p className="mt-1 text-sm font-semibold text-neutral-100">{role ?? user.role ?? 'User'}</p>
            </div>
            {joinedAt ? (
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <p className="text-xs text-neutral-400">Joined</p>
                <p className="mt-1 text-sm font-semibold text-neutral-100">{new Date(joinedAt).toLocaleDateString()}</p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={async () => {
              await logout()
              navigate('/login')
            }}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-neutral-200 hover:bg-white/10"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

