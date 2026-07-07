import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-12">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-neutral-50">404</h1>
        <p className="mt-2 text-neutral-300">The page you’re looking for doesn’t exist.</p>
        <Link to="/home" className="mt-5 inline-flex rounded-full bg-spotify-green px-5 py-2 text-sm font-semibold text-neutral-950">
          Go Home
        </Link>
      </div>
    </div>
  )
}

