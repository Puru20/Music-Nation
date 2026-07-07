import { Link } from 'react-router-dom'
import type { Album } from '../services/albumService'
import { formatDate } from '../utils/format'

function getAlbumId(album: Album) {
  return album._id ?? album.id
}

function getCover(album: Album) {
  return album.coverUrl ?? album.cover
}

function getArtist(album: Album) {
  return album.artistName ?? album.artist
}

export function AlbumCard({ album, className }: { album: Album; className?: string }) {
  const id = getAlbumId(album)

  const cover = getCover(album)
  const title = album.title ?? album.name ?? 'Untitled'
  const artist = getArtist(album) ?? 'Unknown Artist'
  const releaseDate = formatDate(album.releaseDate ?? album.release)

  // Note: albums in list views intentionally do not render song lists.
  return (
    <Link
      to={id ? `/albums/${id}` : '#'}
      className={[
        'group block rounded-xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10',
        className ?? '',
      ].join(' ')}
    >
      <div className="relative">
        <div className="aspect-square overflow-hidden rounded-lg bg-neutral-800">
          {cover ? (
            <img
              src={cover}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.08]"
            />
          ) : (
            <div className="h-full w-full bg-neutral-800" />
          )}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/10 bg-black/30 px-2 py-1 text-xs text-neutral-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          Album
        </div>
      </div>
      <div className="mt-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-neutral-100">{title}</h3>
        <p className="mt-1 text-xs text-neutral-400">{artist}</p>
        {releaseDate ? <p className="mt-1 text-[11px] text-neutral-500">{releaseDate}</p> : null}
      </div>
    </Link>
  )
}

