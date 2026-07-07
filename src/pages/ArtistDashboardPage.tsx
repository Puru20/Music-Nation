import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { artistService, type ArtistDashboardStats } from '../services/artistService'

export function ArtistDashboardPage() {
  const [stats, setStats] = useState<ArtistDashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const data = await artistService.getDashboardStats()
        setStats(data)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load dashboard.')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const totalSongs = stats?.totalSongs ?? 0
  const totalAlbums = stats?.totalAlbums ?? 0
  const recentUploads = stats?.recentUploads ?? []

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="mt-3 h-10 w-28" />
              <Skeleton className="mt-2 h-3 w-full" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error || !stats) {
    return <EmptyState title="Could not load dashboard" description={error ?? 'Unknown error'} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">Artist Dashboard</h2>
        <p className="mt-1 text-sm text-neutral-400">Manage uploads and releases.</p>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-neutral-400">Total Songs</p>
          <p className="mt-3 text-3xl font-semibold text-neutral-50">{totalSongs}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-neutral-400">Total Albums</p>
          <p className="mt-3 text-3xl font-semibold text-neutral-50">{totalAlbums}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-neutral-400">Recent Uploads</p>
          <p className="mt-3 text-3xl font-semibold text-neutral-50">{recentUploads.length}</p>
          <p className="mt-2 text-xs text-neutral-500">Most recent changes to your catalog.</p>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <Link to="/artist/upload-song" className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
          <p className="text-sm font-semibold text-neutral-50">Upload Song</p>
          <p className="mt-1 text-sm text-neutral-400">Add new tracks with audio + thumbnail.</p>
        </Link>
        <Link to="/artist/create-album" className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
          <p className="text-sm font-semibold text-neutral-50">Create Album</p>
          <p className="mt-1 text-sm text-neutral-400">Group your tracks into an album.</p>
        </Link>
        <Link to="/artist/my-songs" className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
          <p className="text-sm font-semibold text-neutral-50">My Songs</p>
          <p className="mt-1 text-sm text-neutral-400">See your uploaded songs with actions.</p>
        </Link>
        <Link to="/artist/my-albums" className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition md:col-span-2">
          <p className="text-sm font-semibold text-neutral-50">My Albums</p>
          <p className="mt-1 text-sm text-neutral-400">Browse your releases.</p>
        </Link>
      </section>
    </div>
  )
}

