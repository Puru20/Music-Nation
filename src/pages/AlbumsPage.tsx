import { useEffect } from 'react'
import { useAlbums } from '../contexts/AlbumContext'
import { AlbumCard } from '../components/AlbumCard'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'

export function AlbumsPage() {
  const { albums, fetchAlbums, loading } = useAlbums()

  useEffect(() => {
    void fetchAlbums()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">Albums</h2>
        <p className="mt-1 text-sm text-neutral-400">Explore full-length releases.</p>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Skeleton className="aspect-square w-full" />
              <Skeleton className="mt-3 h-3 w-4/5" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>
          ))}
        </div>
      ) : albums.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {albums.map((a) => (
            <AlbumCard key={(a._id ?? a.id) as string} album={a} />
          ))}
        </div>
      ) : (
        <EmptyState title="No albums found" description="Try uploading songs as an Artist or check back later." />
      )}
    </div>
  )
}

