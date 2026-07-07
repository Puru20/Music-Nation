import { useNavigate } from 'react-router-dom'
import { FiMenu, FiSearch } from 'react-icons/fi'
import { useAuth } from '../../contexts/AuthContext'

export function Navbar({ mobileOpen, onMobileToggle }: { mobileOpen: boolean; onMobileToggle: () => void }) {
  const { user, role, loading } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-[500] border-b border-white/10 bg-neutral-950/70 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10 lg:hidden"
            onClick={onMobileToggle}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <FiMenu className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/5"
            onClick={() => navigate('/home')}
          >
            <div className="h-9 w-9 rounded-xl bg-spotify-green/15 ring-1 ring-spotify-green/30" />
            <span className="hidden text-sm font-semibold text-neutral-50 sm:inline">MusicNation</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-neutral-200 hover:bg-white/10 md:inline-flex"
          >
            <FiSearch className="h-4 w-4 text-spotify-green" />
            Search
          </button>

          <div className="flex items-center gap-2">
            {loading ? null : (
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                  <span className="text-xs font-semibold text-neutral-100">{(user?.name ?? '').slice(0, 1).toUpperCase()}</span>
                </div>
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-medium text-neutral-100">{user?.name ?? 'Account'}</p>
                  <p className="text-[11px] text-neutral-400">{role ?? ''}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

