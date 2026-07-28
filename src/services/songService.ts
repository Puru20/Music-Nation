import { api } from './apiClient'

const ENDPOINTS = {
  music: '/music/',
  album: '/music/album',
  albumDetails: (albumId: string) => `/music/album/${albumId}`,
  songDetails: (songId: string) => `/music/${songId}`,
} as const

const toArray = (payload: unknown): any[] => {
  if (Array.isArray(payload)) return payload
  if (!payload || typeof payload !== 'object') return []

  const maybe = payload as Record<string, unknown>
  if (Array.isArray(maybe.items)) return maybe.items as any[]
  if (Array.isArray(maybe.results)) return maybe.results as any[]
  if (Array.isArray(maybe.data)) return maybe.data as any[]
  if (Array.isArray(maybe.songs)) return maybe.songs as any[]
  if (Array.isArray(maybe.musics)) return maybe.musics as any[]
  return []
}

export type Song = {
  _id?: string
  id?: string
  title?: string
  name?: string
  artistName?: string
  duration?: number
  thumbnailUrl?: string
  thumbnail?: string
  audioUrl?: string
  audio?: string
  genre?: string
  createdAt?: string
  uploadDate?: string
}

export const songService = {
  getFeaturedSongs: () => api.get(ENDPOINTS.music).then((r) => toArray(r.data)),
  getTrendingSongs: () => api.get(ENDPOINTS.music).then((r) => toArray(r.data)),
  getLatestSongs: () => api.get(ENDPOINTS.music).then((r) => toArray(r.data)),
  getRecommendedSongs: () => api.get(ENDPOINTS.music).then((r) => toArray(r.data)),
  searchSongs: (query: string) => api.get(ENDPOINTS.music, { params: { q: query } }).then((r) => toArray(r.data)),
  getSongDetails: async (songId: string) => {
    const songs = await api.get(ENDPOINTS.music).then((r) => toArray(r.data))
    const match = songs.find((song: any) => String(song._id ?? song.id) === String(songId))
    if (match) return match
    throw new Error('Song not found')
  },
}

