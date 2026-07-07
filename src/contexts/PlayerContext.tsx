import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { Song } from '../services/songService'

type RepeatMode = 'off' | 'one' | 'all'

type PlayerContextValue = {
  queue: Song[]
  currentIndex: number
  currentSong: Song | null
  isPlaying: boolean
  loading: boolean

  currentTime: number
  duration: number
  volume: number
  shuffle: boolean
  repeatMode: RepeatMode

  playQueue: (songs: Song[], index?: number) => void
  playSong: (song: Song, queue?: Song[]) => void
  togglePlayPause: () => void
  next: () => void
  prev: () => void
  seekTo: (timeSeconds: number) => void
  setVolume: (vol: number) => void
  toggleShuffle: () => void
  setRepeatMode: (mode: RepeatMode) => void
  setQueueIndex: (index: number) => void
  repeatLabel: (mode: RepeatMode) => string
}

const PlayerContext = createContext<PlayerContextValue | undefined>(undefined)

function getSongId(song: Song) {
  return (song._id ?? song.id) as string | undefined
}

function getAudioUrl(song: Song) {
  return song.audioUrl ?? song.audio ?? (song as any).audioUrlResolved ?? (song as any).url
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const nextRef = useRef<() => void>(() => {})
  const repeatModeRef = useRef<RepeatMode>('off')

  const [queue, setQueue] = useState<Song[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [loading, setLoading] = useState(false)

  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const [volume, setVolumeState] = useState(0.9)
  const [shuffle, setShuffle] = useState(false)
  const [repeatMode, setRepeatModeState] = useState<RepeatMode>('off')

  const currentSong = useMemo(() => {
    return queue[currentIndex] ?? null
  }, [currentIndex, queue])

  const repeatLabel = useCallback((mode: RepeatMode) => {
    if (mode === 'off') return 'Repeat Off'
    if (mode === 'one') return 'Repeat One'
    return 'Repeat All'
  }, [])

  const setVolume = useCallback((vol: number) => {
    const v = Math.max(0, Math.min(1, vol))
    setVolumeState(v)
    if (audioRef.current) audioRef.current.volume = v
  }, [])

  const syncAudio = useCallback(async () => {
    const audio = audioRef.current
    const track = currentSong
    if (!audio || !track) return

    const src = getAudioUrl(track)
    if (!src) return

    setLoading(true)
    if (audio.src !== src) {
      audio.src = src
    }

    audio.volume = volume

    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      // Autoplay may fail; UI can still show the paused state.
      setIsPlaying(false)
    } finally {
      setLoading(false)
    }
  }, [currentSong, volume])

  useEffect(() => {
    repeatModeRef.current = repeatMode
  }, [repeatMode])

  useEffect(() => {
    audioRef.current = new Audio()
    const audio = audioRef.current
    audio.preload = 'metadata'

    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onLoaded = () => setDuration(audio.duration || 0)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => {
      if (repeatModeRef.current === 'one') {
        audio.currentTime = 0
        void audio.play()
        return
      }
      nextRef.current()
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.pause()
      audio.src = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const next = useCallback(() => {
    if (!queue.length) return

    if (shuffle) {
      const currentId = getSongId(currentSong ?? queue[currentIndex])
      const candidates = queue.filter((_, idx) => idx !== currentIndex)
      if (!candidates.length) return
      let pick = candidates[Math.floor(Math.random() * candidates.length)]
      // Avoid picking same track when IDs exist.
      const pickId = getSongId(pick)
      if (currentId && pickId && currentId === pickId && candidates.length > 1) {
        pick = candidates[(Math.floor(Math.random() * candidates.length) + 1) % candidates.length]
      }
      const nextIdx = queue.findIndex((s) => getSongId(s) === getSongId(pick))
      if (nextIdx >= 0) setCurrentIndex(nextIdx)
      return
    }

    if (currentIndex + 1 < queue.length) {
      setCurrentIndex((i) => i + 1)
      return
    }

    if (repeatMode === 'all') setCurrentIndex(0)
  }, [currentIndex, currentSong, queue, repeatMode, shuffle])

  useEffect(() => {
    nextRef.current = next
  }, [next])

  const prev = useCallback(() => {
    if (!queue.length) return
    // If we're early in the track, "previous" jumps to start; else go to previous track.
    if ((audioRef.current?.currentTime ?? 0) > 3) {
      if (audioRef.current) audioRef.current.currentTime = 0
      return
    }

    if (currentIndex - 1 >= 0) {
      setCurrentIndex((i) => i - 1)
      return
    }

    if (repeatMode === 'all') setCurrentIndex(queue.length - 1)
  }, [currentIndex, queue.length, repeatMode])

  useEffect(() => {
    if (!currentSong) return
    void syncAudio()
  }, [currentSong, currentIndex, syncAudio])

  const playQueue = useCallback(
    (songs: Song[], index = 0) => {
      const safeIndex = Math.max(0, Math.min(index, Math.max(0, songs.length - 1)))
      setQueue(songs)
      setCurrentIndex(safeIndex)
    },
    [],
  )

  const playSong = useCallback(
    (song: Song, queueOverride?: Song[]) => {
      const q = queueOverride ?? queue
      const index = q.findIndex((s) => (s._id ?? s.id) && (song._id ?? song.id) && (s._id ?? s.id) === (song._id ?? song.id))
      const i = index >= 0 ? index : 0
      if (!q.length) playQueue([song], 0)
      else playQueue(q, i)
    },
    [playQueue, queue],
  )

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void audio.play()
    } else {
      audio.pause()
    }
  }, [])

  const seekTo = useCallback((timeSeconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    const t = Math.max(0, Math.min(timeSeconds, duration || Infinity))
    audio.currentTime = t
    setCurrentTime(t)
  }, [duration])

  const toggleShuffle = useCallback(() => setShuffle((v) => !v), [])
  const setRepeatMode = useCallback((mode: RepeatMode) => setRepeatModeState(mode), [])
  const setQueueIndex = useCallback((index: number) => setCurrentIndex(index), [])

  const value = useMemo<PlayerContextValue>(
    () => ({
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
      playQueue,
      playSong,
      togglePlayPause,
      next,
      prev,
      seekTo,
      setVolume,
      toggleShuffle,
      setRepeatMode,
      setQueueIndex,
      repeatLabel,
    }),
    [
      queue,
      currentIndex,
      currentSong,
      duration,
      currentTime,
      isPlaying,
      loading,
      next,
      prev,
      playQueue,
      playSong,
      repeatLabel,
      repeatMode,
      seekTo,
      setQueueIndex,
      setRepeatMode,
      setVolume,
      shuffle,
      togglePlayPause,
      toggleShuffle,
      volume,
    ],
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}

