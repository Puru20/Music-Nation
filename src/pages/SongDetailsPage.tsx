import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSongs } from '../contexts/SongContext'
import { usePlayer } from '../contexts/PlayerContext'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { formatDuration } from '../utils/format'

export function SongDetailsPage() {
  const { songId } = useParams()
  const { getSongDetails } = useSongs()
  const { playSong } = usePlayer()
  const navigate = useNavigate()

  const [song, setSong] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!songId) return
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const s = await getSongDetails(songId)
        setSong(s)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load song.')
      } finally {
        setLoading(false)
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [songId])

  const thumbnail = song?.thumbnailUrl ?? song?.thumbnail
  const title = song?.title ?? song?.name ?? 'Song'
  const artist = song?.artistName ?? song?.artist ?? 'Unknown Artist'
  const duration = song?.duration ?? song?.lengthSeconds

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-5">
            <Skeleton className="h-28 w-28 rounded-xl" />
            <div className="space-y-3">
              <Skeleton className="h-4 w-64" />
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return <EmptyState title="Could not load song" description={error} action={<button className="mt-4 rounded-full bg-spotify-green px-5 py-2 text-sm font-semibold text-neutral-950" onClick={() => navigate('/home')}>Go Home</button>} />
  }

  if (!song) {
    return <EmptyState title="Song not found" description="Try again later." action={<button className="mt-4 rounded-full bg-spotify-green px-5 py-2 text-sm font-semibold text-neutral-950" onClick={() => navigate('/home')}>Go Home</button>} />
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="h-28 w-28 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10 sm:h-32 sm:w-32">
            {thumbnail ? <img src={thumbnail} alt={title} className="h-full w-full object-cover" /> : <div className="h-full w-full bg-neutral-900" />}
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-neutral-50">{title}</h1>
            <p className="mt-2 text-sm text-neutral-400">{artist}</p>
            {duration != null ? <p className="mt-2 text-xs text-neutral-500">Duration: {formatDuration(Number(duration))}</p> : null}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => playSong(song)}
              disabled={!song}
              className="rounded-full bg-spotify-green px-6 py-3 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105"
            >
              Play
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-neutral-200 hover:bg-white/10"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

