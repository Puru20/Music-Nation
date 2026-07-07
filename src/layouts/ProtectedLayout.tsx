import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { Sidebar } from '../components/layout/Sidebar'
import { Player } from '../components/player/Player'

export function ProtectedLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="lg:flex">
        <Sidebar
          mobileOpen={mobileOpen}
          onClose={() => {
            setMobileOpen(false)
          }}
        />

        <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
          <Navbar mobileOpen={mobileOpen} onMobileToggle={() => setMobileOpen((v) => !v)} />

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-[110px] lg:px-6">
            <Outlet />
          </main>

          <Footer />
        </div>
      </div>

      <Player />
    </div>
  )
}

