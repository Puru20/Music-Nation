import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAlbums } from '../contexts/AlbumContext'
import { usePlayer } from '../contexts/PlayerContext'
import { Skeleton } from '../components/Loader'
import { SongCard } from '../components/SongCard'
import { formatDate } from '../utils/format'
import { EmptyState } from '../components/EmptyState'

export function AlbumDetailsPage() {
  const { albumId } = useParams()
  const { getAlbumDetails } = useAlbums()
  const { playQueue } = usePlayer()
  const navigate = useNavigate()

  const [details, setDetails] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!albumId) return
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const d = await getAlbumDetails(albumId)
        setDetails(d)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load album.')
      } finally {
        setLoading(false)
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [albumId])

  const songs = useMemo(() => {
    return details?.songs ?? details?.songList ?? []
  }, [details])

  const cover = details?.coverUrl ?? details?.cover
  const title = details?.title ?? details?.name ?? 'Album'
  const artist = details?.artistName ?? details?.artist ?? 'Unknown Artist'
  const releaseDate = details?.releaseDate ?? details?.release

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="h-36 w-36 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10 sm:h-44 sm:w-44">
            {cover ? (
              <img src={cover} alt={title} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-neutral-900" />
            )}
          </div>
          <div className="pt-1">
            <h1 className="text-2xl font-semibold text-neutral-50 sm:text-3xl">{title}</h1>
            <p className="mt-1 text-sm text-neutral-400">{artist}</p>
            {releaseDate ? <p className="mt-2 text-xs text-neutral-500">{formatDate(releaseDate)}</p> : null}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => playQueue(songs, 0)}
            disabled={!songs?.length}
            className="rounded-full bg-spotify-green px-6 py-3 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105 disabled:opacity-60"
          >
            Play All
          </button>
          <button
            type="button"
            onClick={() => navigate('/albums')}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-neutral-200 hover:bg-white/10"
          >
            Back
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Skeleton className="h-16 w-16 rounded-lg" />
              <Skeleton className="mt-3 h-3 w-3/4" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        <EmptyState title="Could not load album" description={error} action={<button className="mt-4 rounded-full bg-spotify-green px-5 py-2 text-sm font-semibold text-neutral-950" onClick={() => navigate('/albums')}>Try again</button>} />
      ) : songs?.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {songs.map((s: any) => (
            <SongCard
              key={s._id ?? s.id}
              song={s}
              onPlay={(song) => {
                const idx = songs.findIndex((x: any) => (x._id ?? x.id) === (song._id ?? song.id))
                playQueue(songs, Math.max(0, idx))
              }}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No songs in this album" description="This album doesn’t have a track list yet." />
      )}
    </div>
  )
}

