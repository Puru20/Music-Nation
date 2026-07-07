import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa'
import type { Song } from '../services/songService'
import { formatDuration } from '../utils/format'
import { usePlayer } from '../contexts/PlayerContext'

function getSongId(song: Song) {
  return song._id ?? song.id
}

function getThumbnail(song: Song) {
  return song.thumbnailUrl ?? song.thumbnail
}

function getArtistName(song: Song) {
  return song.artistName ?? (song as any).artist?.name ?? (song as any).artist
}

export function SongCard({
  song,
  onPlay,
  size = 'md',
  className,
}: {
  song: Song
  onPlay?: (song: Song) => void
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const { playSong } = usePlayer()

  const id = getSongId(song)
  const title = song.title ?? song.name ?? 'Untitled'
  const artistName = getArtistName(song) ?? 'Unknown Artist'
  const duration = formatDuration(song.duration ?? (song as any).lengthSeconds ?? undefined)
  const thumbnail = getThumbnail(song)

  return (
    <div
      className={[
        'group relative rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:bg-white/10',
        size === 'sm' ? 'flex gap-3' : '',
        className ?? '',
      ].join(' ')}
    >
      <div className="relative">
        <Link to={id ? `/songs/${id}` : '#'} className="block">
          <div className="aspect-square w-20 overflow-hidden rounded-lg bg-neutral-800">
            {thumbnail ? (
              <img src={thumbnail} alt={title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.06]" />
            ) : (
              <div className="h-full w-full bg-neutral-800" />
            )}
          </div>
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            if (onPlay) onPlay(song)
            else playSong(song)
          }}
          className="absolute bottom-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-spotify-green text-neutral-950 shadow-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          aria-label={`Play ${title}`}
        >
          <FaPlay className="h-4 w-4" />
        </button>
      </div>

      <div className={size === 'sm' ? 'flex flex-1 flex-col justify-center' : 'mt-3'}>
        <Link to={id ? `/songs/${id}` : '#'} className="block">
          <h3 className="line-clamp-2 text-sm font-semibold text-neutral-100">{title}</h3>
        </Link>
        <p className="mt-1 text-xs text-neutral-400">{artistName}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-neutral-500">{duration}</span>
          <span className="text-xs text-spotify-green opacity-0 transition-opacity duration-200 group-hover:opacity-100">Play</span>
        </div>
      </div>
    </div>
  )
}

