import { Outlet } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <main className="mx-auto w-full max-w-7xl px-4 py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

