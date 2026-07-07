import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Skeleton } from '../components/Loader'
import { SongCard } from '../components/SongCard'
import { EmptyState } from '../components/EmptyState'
import { useSongs } from '../contexts/SongContext'

export function TrendingSongsPage() {
  const navigate = useNavigate()
  const { trending, fetchTrendingSongs, loading } = useSongs()

  useEffect(() => {
    void fetchTrendingSongs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-neutral-50">Trending Songs</h2>
          <p className="mt-1 text-sm text-neutral-400">The most listened to right now.</p>
        </div>
        <button
          type="button"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10"
          onClick={() => navigate('/albums')}
        >
          Browse albums
        </button>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-3/4" />
            </div>
          ))}
        </div>
      ) : trending.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((s) => (
            <SongCard key={(s._id ?? s.id) as string} song={s} />
          ))}
        </div>
      ) : (
        <EmptyState title="No trending songs" description="Try again later or search for something else." />
      )}
    </div>
  )
}

