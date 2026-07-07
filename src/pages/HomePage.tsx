import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAlbums } from '../contexts/AlbumContext'
import { useSongs } from '../contexts/SongContext'
import { Skeleton } from '../components/Loader'
import { SongCard } from '../components/SongCard'
import { AlbumCard } from '../components/AlbumCard'

export function HomePage() {
  const navigate = useNavigate()
  const { featured, latest, recommended, fetchFeaturedSongs, fetchLatestSongs, fetchRecommendedSongs, loading: songsLoading } = useSongs()
  const { popularAlbums, fetchPopularAlbums, loading: albumsLoading } = useAlbums()

  useEffect(() => {
    void (async () => {
      await Promise.all([fetchFeaturedSongs(), fetchLatestSongs(), fetchRecommendedSongs(), fetchPopularAlbums()])
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isLoading = songsLoading || albumsLoading

  return (
    <div className="space-y-8">
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-neutral-50">Featured Songs</h2>
            <p className="mt-1 text-sm text-neutral-400">Curated picks for your vibe.</p>
          </div>
          <button type="button" className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 md:inline-flex" onClick={() => navigate('/trending')}>
            Explore
          </button>
        </div>

        {isLoading ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="mt-3 h-3 w-4/5" />
                <Skeleton className="mt-2 h-3 w-2/3" />
              </div>
            ))}
          </div>
        ) : featured.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 9).map((s) => (
              <SongCard key={(s._id ?? s.id) as string} song={s} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-neutral-400">No featured songs found.</p>
        )}
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-neutral-50">Recently Added</h2>
            <p className="mt-1 text-sm text-neutral-400">Fresh uploads to keep you moving.</p>
          </div>
          <button type="button" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10" onClick={() => navigate('/latest')}>
            View all
          </button>
        </div>

        {isLoading ? null : latest.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {latest.slice(0, 9).map((s) => (
              <SongCard key={(s._id ?? s.id) as string} song={s} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-neutral-400">No recent songs found.</p>
        )}
      </section>

      <section>
        <div>
          <h2 className="text-xl font-semibold text-neutral-50">Recommended Songs</h2>
          <p className="mt-1 text-sm text-neutral-400">Because you might like these.</p>
        </div>

        {isLoading ? null : recommended.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.slice(0, 9).map((s) => (
              <SongCard key={(s._id ?? s.id) as string} song={s} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-neutral-400">No recommendations yet.</p>
        )}
      </section>

      <section>
        <div>
          <h2 className="text-xl font-semibold text-neutral-50">Popular Albums</h2>
          <p className="mt-1 text-sm text-neutral-400">Hand-picked albums you can explore.</p>
        </div>

        {isLoading ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Skeleton className="aspect-square h-auto w-full" />
                <Skeleton className="mt-3 h-3 w-4/5" />
                <Skeleton className="mt-2 h-3 w-2/3" />
              </div>
            ))}
          </div>
        ) : popularAlbums.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {popularAlbums.slice(0, 8).map((a) => (
              <AlbumCard key={(a._id ?? a.id) as string} album={a} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-neutral-400">No popular albums found.</p>
        )}
      </section>
    </div>
  )
}

