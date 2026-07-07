import { api } from './apiClient'

const ENDPOINTS = {
  songs: '/songs',
  trending: '/songs/trending',
  latest: '/songs/latest',
  featured: '/songs/featured',
  recommended: '/songs/recommended',
  search: '/songs/search',
  details: (songId: string) => `/songs/${songId}`,
} as const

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
  getFeaturedSongs: () => api.get(ENDPOINTS.featured).then((r) => r.data),
  getTrendingSongs: () => api.get(ENDPOINTS.trending).then((r) => r.data),
  getLatestSongs: () => api.get(ENDPOINTS.latest).then((r) => r.data),
  getRecommendedSongs: () => api.get(ENDPOINTS.recommended).then((r) => r.data),
  searchSongs: (query: string) => api.get(ENDPOINTS.search, { params: { q: query } }).then((r) => r.data),
  getSongDetails: (songId: string) => api.get(ENDPOINTS.details(songId)).then((r) => r.data),
}

