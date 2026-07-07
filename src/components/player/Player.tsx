import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaBackwardStep,
  FaForwardStep,
  FaPause,
  FaPlay,
  FaRepeat,
} from 'react-icons/fa6'
import { FaRandom, FaRedo, FaVolumeDown, FaVolumeMute } from 'react-icons/fa'
import type { Song } from '../../services/songService'
import { usePlayer } from '../../contexts/PlayerContext'
import { formatDuration } from '../../utils/format'

function getSongThumbnail(song: Song | null) {
  if (!song) return null
  return song.thumbnailUrl ?? song.thumbnail
}

function getSongTitle(song: Song | null) {
  if (!song) return ''
  return song.title ?? song.name ?? ''
}

function getSongArtist(song: Song | null) {
  if (!song) return ''
  return song.artistName ?? (song as any).artist?.name ?? (song as any).artist ?? ''
}

function repeatIcon(mode: 'off' | 'one' | 'all') {
  if (mode === 'off') return <FaRepeat className="h-4 w-4" />
  if (mode === 'one') return <FaRedo className="h-4 w-4" />
  return <FaRepeat className="h-4 w-4" />
}

export function Player() {
  const {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    loading,
    currentTime,
    duration,
    volume,
    shuffle,
    repeatMode,
    togglePlayPause,
    next,
    prev,
    seekTo,
    setVolume,
    toggleShuffle,
    setRepeatMode,
    setQueueIndex,
  } = usePlayer()

  const [queueOpen, setQueueOpen] = useState(false)

  const seekPercent = useMemo(() => {
    if (!duration) return 0
    return Math.min(100, Math.max(0, (currentTime / duration) * 100))
  }, [currentTime, duration])

  const thumb = getSongThumbnail(currentSong)
  const title = getSongTitle(currentSong)
  const artist = getSongArtist(currentSong)

  const volumeIcon = volume === 0 ? <FaVolumeMute className="h-4 w-4" /> : <FaVolumeDown className="h-4 w-4" />

  return (
    <div className="fixed inset-x-0 bottom-0 z-[900] border-t border-white/10 bg-neutral-950/80 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60">
      <div className="mx-auto flex h-[92px] max-w-7xl items-center gap-3 px-4 lg:px-6">
        <div className="hidden min-w-[240px] flex-1 items-center gap-3 sm:flex">
          <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-neutral-800">
            {thumb ? (
              <img src={thumb} alt={title} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-neutral-800" />
            )}
            {loading ? <div className="absolute inset-0 bg-black/30" /> : null}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-neutral-100">{title || 'Nothing playing'}</p>
            <p className="truncate text-xs text-neutral-400">{artist || 'Queue will appear when you press Play'}</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center gap-3 sm:flex-none sm:justify-start">
          <button
            type="button"
            onClick={prev}
            className="rounded-full p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Previous"
            disabled={!queue.length}
          >
            <FaBackwardStep className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-spotify-green text-neutral-950 shadow-glow hover:brightness-105"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            disabled={!currentSong}
          >
            {isPlaying ? <FaPause className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={next}
            className="rounded-full p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Next"
            disabled={!queue.length}
          >
            <FaForwardStep className="h-4 w-4" />
          </button>
        </div>

        <div className="hidden flex-1 flex-col items-center gap-1 sm:flex">
          <div className="flex w-full items-center gap-2">
            <span className="w-[42px] text-[11px] text-neutral-400">{formatDuration(currentTime)}</span>
            <div className="flex-1">
              <input
                type="range"
                min={0}
                max={Math.max(0, duration || 0)}
                step={0.1}
                value={Math.min(currentTime, duration || 0)}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="w-full accent-spotify-green"
                aria-label="Seek"
              />
            </div>
            <span className="w-[52px] text-[11px] text-neutral-400 text-right">{formatDuration(duration)}</span>
          </div>

          <div className="h-1 w-full rounded bg-white/5" aria-hidden="true">
            <div className="h-full rounded bg-spotify-green" style={{ width: `${seekPercent}%` }} />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={toggleShuffle}
            className={['rounded-lg p-2 border border-white/10 bg-white/5', shuffle ? 'border-spotify-green/40 bg-spotify-green/10' : ''].join(' ')}
            aria-label="Shuffle"
          >
            <FaRandom className={['h-4 w-4', shuffle ? 'text-spotify-green' : 'text-neutral-200'].join(' ')} />
          </button>

          <button
            type="button"
            onClick={() => setRepeatMode(repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off')}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-neutral-200 hover:bg-white/10"
            aria-label="Repeat"
          >
            {repeatIcon(repeatMode)}
          </button>

          <button
            type="button"
            onClick={() => setQueueOpen((v) => !v)}
            className="hidden rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-neutral-200 hover:bg-white/10 sm:inline-flex"
          >
            Queue ({queue.length})
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            {volumeIcon}
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-24 accent-spotify-green"
              aria-label="Volume"
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {queueOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="border-t border-white/10 bg-neutral-950 p-3 sm:p-4"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-neutral-100">Up next</p>
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200 hover:bg-white/10"
                onClick={() => setQueueOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="max-h-[260px] overflow-auto pr-1">
              {queue.length ? (
                <div className="flex flex-col gap-1">
                  {queue.map((s, idx) => {
                    const id = s._id ?? s.id
                    const active = idx === currentIndex
                    const sTitle = s.title ?? s.name ?? 'Untitled'
                    const sArtist = s.artistName ?? (s as any).artist?.name ?? ''
                    return (
                      <button
                        key={id ?? idx}
                        type="button"
                        onClick={() => setQueueIndex(idx)}
                        className={[
                          'flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition',
                          active ? 'border-spotify-green/40 bg-spotify-green/10' : 'border-white/10 bg-white/5 hover:bg-white/10',
                        ].join(' ')}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-neutral-100">{sTitle}</p>
                          <p className="truncate text-xs text-neutral-400">{sArtist}</p>
                        </div>
                        {active ? <div className="text-xs text-spotify-green">Now playing</div> : null}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <p className="text-sm text-neutral-400">Queue is empty.</p>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

