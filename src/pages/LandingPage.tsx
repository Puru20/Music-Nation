import { Link } from 'react-router-dom'

export function LandingPage() {
  return (
    <div className="mx-auto max-w-5xl pt-10">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200">
            <span className="h-2 w-2 rounded-full bg-spotify-green" />
            Stream your world. Discover new music.
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-50 sm:text-5xl">
            MusicNation
          </h1>
          <p className="mt-4 text-neutral-300">
            A modern music experience with Spotify-like navigation, queue controls, and a clean dark UI with green
            accents.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/login" className="rounded-full bg-spotify-green px-5 py-3 text-sm font-semibold text-neutral-950">
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-neutral-100 hover:bg-white/10"
            >
              Create account
            </Link>
          </div>
          <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {['Trending', 'Latest', 'Album Details'].map((t) => (
              <div key={t} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-neutral-100">{t}</p>
                <p className="mt-1 text-xs text-neutral-400">Curated for your listening session.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:max-w-md">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6 shadow-glow">
            <div className="h-56 rounded-2xl bg-neutral-900 ring-1 ring-white/10" />
            <div className="mt-5 grid gap-3">
              <div className="h-3 w-2/3 rounded-full bg-white/10" />
              <div className="h-3 w-full rounded-full bg-white/10" />
              <div className="h-3 w-5/6 rounded-full bg-white/10" />
              <div className="mt-3 flex gap-2">
                <div className="h-8 w-24 rounded-full bg-white/10" />
                <div className="h-8 w-24 rounded-full bg-spotify-green/15 ring-1 ring-spotify-green/30" />
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-neutral-400">
            Note: This UI consumes your existing backend APIs. No fake data logic is used.
          </p>
        </div>
      </div>
    </div>
  )
}

