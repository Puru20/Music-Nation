import { api } from './apiClient'

const ENDPOINTS = {
  albums: '/music/album',
  details: (albumId: string) => `/music/album/${albumId}`,
} as const

const toArray = (payload: unknown): any[] => {
  if (Array.isArray(payload)) return payload
  if (!payload || typeof payload !== 'object') return []

  const maybe = payload as Record<string, unknown>
  if (Array.isArray(maybe.items)) return maybe.items as any[]
  if (Array.isArray(maybe.results)) return maybe.results as any[]
  if (Array.isArray(maybe.data)) return maybe.data as any[]
  if (Array.isArray(maybe.albums)) return maybe.albums as any[]
  return []
}

export type Album = {
  _id?: string
  id?: string
  title?: string
  name?: string
  artistName?: string
  artist?: string
  coverUrl?: string
  cover?: string
  releaseDate?: string
  release?: string
  description?: string
  songs?: any[]
  songList?: any[]
}

export const albumService = {
  getAlbums: () => api.get(ENDPOINTS.albums).then((r) => toArray(r.data)),
  getPopularAlbums: () => api.get(ENDPOINTS.albums).then((r) => toArray(r.data)),
  getAlbumDetails: (albumId: string) =>
    api.get(ENDPOINTS.details(albumId)).then((r) => r.data?.album ?? r.data),
}

