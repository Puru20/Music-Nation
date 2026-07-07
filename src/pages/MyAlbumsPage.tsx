import { useEffect, useState } from 'react'
import { artistService } from '../services/artistService'
import { AlbumCard } from '../components/AlbumCard'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { Pagination } from '../components/Pagination'

const PAGE_SIZE = 8

export function MyAlbumsPage() {
  const [page, setPage] = useState(1)
  const [albums, setAlbums] = useState<any[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const data = await artistService.getMyAlbums({ page, limit: PAGE_SIZE })
        const items = data?.items ?? data?.results ?? data?.data ?? []
        const total = data?.total ?? data?.totalItems
        const pages =
          data?.pages ?? data?.totalPages ?? (typeof total === 'number' ? Math.max(1, Math.ceil(total / PAGE_SIZE)) : 1)
        setAlbums(Array.isArray(items) ? items : [])
        setTotalPages(typeof pages === 'number' ? pages : 1)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load albums.')
      } finally {
        setLoading(false)
      }
    })()
  }, [page])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">My Albums</h2>
        <p className="mt-1 text-sm text-neutral-400">Albums you created as an artist.</p>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Skeleton className="aspect-square w-full" />
              <Skeleton className="mt-3 h-3 w-4/5" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        <EmptyState title="Could not load your albums" description={error} />
      ) : albums.length ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {albums.map((a) => (
              <AlbumCard key={a._id ?? a.id} album={a} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState title="No albums yet" description="Create an album to start organizing your songs." />
      )}
    </div>
  )
}

