import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa'
import { artistService } from '../services/artistService'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { Pagination } from '../components/Pagination'
import { usePlayer } from '../contexts/PlayerContext'

const PAGE_SIZE = 10

export function MySongsPage() {
  const { playQueue } = usePlayer()

  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [songs, setSongs] = useState<any[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const data = await artistService.getMySongs({ page, limit: PAGE_SIZE })
        const items = data?.items ?? data?.results ?? data?.data ?? []
        const total = data?.total ?? data?.totalItems
        const pages =
          data?.pages ?? data?.totalPages ?? (typeof total === 'number' ? Math.max(1, Math.ceil(total / PAGE_SIZE)) : 1)
        setSongs(Array.isArray(items) ? items : [])
        setTotalPages(typeof pages === 'number' ? pages : 1)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load songs.')
      } finally {
        setLoading(false)
      }
    })()
  }, [page])

  const normalizeAlbum = (s: any) => s?.albumName ?? s?.album?.title ?? s?.album?.name ?? '—'
  const normalizeThumb = (s: any) => s?.thumbnailUrl ?? s?.thumbnail

  const uploadDate = (s: any) => s?.uploadDate ?? s?.createdAt

  const canPlay = songs.length > 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">My Songs</h2>
        <p className="mt-1 text-sm text-neutral-400">Your uploaded tracks with quick actions.</p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="grid gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-52" />
                  <div className="mt-2 flex gap-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="h-10 w-20 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <EmptyState title="Could not load your songs" description={error} />
      ) : songs.length ? (
        <>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <table className="w-full border-collapse">
              <thead className="bg-white/5 text-left text-xs text-neutral-300">
                <tr>
                  <th className="px-4 py-3 font-medium">Thumbnail</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Album</th>
                  <th className="px-4 py-3 font-medium">Upload Date</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {songs.map((s, idx) => {
                  const id = s._id ?? s.id
                  const title = s.title ?? s.name ?? 'Untitled'
                  const thumb = normalizeThumb(s)
                  const album = normalizeAlbum(s)
                  const date = uploadDate(s)
                  const prettyDate = date ? new Date(date).toLocaleDateString() : '—'
                  return (
                    <tr key={id ?? idx} className="border-t border-white/5 hover:bg-white/5">
                      <td className="px-4 py-3">
                        <div className="h-10 w-10 overflow-hidden rounded-lg bg-neutral-900 ring-1 ring-white/10">
                          {thumb ? <img src={thumb} alt={title} className="h-full w-full object-cover" /> : null}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="min-w-0">
                          <Link to={id ? `/songs/${id}` : '#'} className="truncate font-semibold text-neutral-100 hover:underline">
                            {title}
                          </Link>
                          <p className="mt-1 text-xs text-neutral-400">{s.artistName ?? s.artist?.name ?? ''}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-neutral-300">{album}</td>
                      <td className="px-4 py-3 text-neutral-300">{prettyDate}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (!canPlay) return
                              playQueue(songs, idx)
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-neutral-200 hover:bg-white/10 disabled:opacity-60"
                            disabled={!canPlay}
                            aria-label={`Play ${title}`}
                          >
                            <FaPlay className="h-3.5 w-3.5 text-spotify-green" />
                            Play
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState title="No songs uploaded yet" description="Upload your first track to see it here." />
      )}
    </div>
  )
}

