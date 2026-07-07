import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FaHome,
  FaChartLine,
  FaClock,
  FaSearch,
  FaCompactDisc,
  FaUserCircle,
  FaUpload,
  FaCrown,
  FaMusic,
} from 'react-icons/fa'
import { useAuth } from '../../contexts/AuthContext'

type SidebarProps = {
  mobileOpen?: boolean
  onClose?: () => void
}

function SidebarLink({
  to,
  label,
  icon,
  end,
}: {
  to: string
  label: string
  icon: React.ReactNode
  end?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition',
          isActive ? 'bg-white/10 text-neutral-50' : 'text-neutral-300 hover:bg-white/5 hover:text-neutral-50',
        ].join(' ')
      }
    >
      <span className="text-spotify-green transition group-hover:scale-105">{icon}</span>
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { role, logout, user } = useAuth()

  const nav = [
    { to: '/home', label: 'Home', icon: <FaHome /> },
    { to: '/trending', label: 'Trending', icon: <FaChartLine /> },
    { to: '/latest', label: 'Latest', icon: <FaClock /> },
    { to: '/albums', label: 'Albums', icon: <FaCompactDisc /> },
    { to: '/search', label: 'Search', icon: <FaSearch /> },
    { to: '/profile', label: 'Profile', icon: <FaUserCircle /> },
  ]

  const artistNav =
    role === 'Artist'
      ? [
          { to: '/artist/dashboard', label: 'Artist Dashboard', icon: <FaCrown /> },
          { to: '/artist/upload-song', label: 'Upload Song', icon: <FaUpload /> },
          { to: '/artist/my-songs', label: 'My Songs', icon: <FaMusic /> },
          { to: '/artist/my-albums', label: 'My Albums', icon: <FaCompactDisc /> },
        ]
      : []

  const content = (
    <div className="flex h-full flex-col gap-3">
      <div className="px-3 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-spotify-green/15 ring-1 ring-spotify-green/30" />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-neutral-50">MusicNation</p>
            <p className="text-[11px] text-neutral-400">{user?.role ? `Logged in as ${user.role}` : ' '}</p>
          </div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-2">
        {[...nav, ...artistNav].map((item) => (
          <SidebarLink key={item.to} to={item.to} label={item.label} icon={item.icon} />
        ))}
      </nav>

      <div className="px-2 pb-4">
        <button
          type="button"
          onClick={() => {
            void logout()
            onClose?.()
          }}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-neutral-200 hover:bg-white/10"
        >
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside
        className={[
          'fixed left-0 top-0 z-[1000] h-full w-72 -translate-x-full transform bg-neutral-950/95 transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto lg:w-72 lg:bg-transparent',
          mobileOpen ? 'translate-x-0' : '',
        ].join(' ')}
        aria-hidden={!mobileOpen}
      >
        {content}
      </aside>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-[999] bg-black/40 lg:hidden"
          onClick={() => onClose?.()}
          aria-hidden="true"
        />
      ) : null}
    </>
  )
}

