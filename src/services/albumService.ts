import { api } from './apiClient'

const ENDPOINTS = {
  albums: '/albums',
  popular: '/albums/popular',
  details: (albumId: string) => `/albums/${albumId}`,
} as const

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
  getAlbums: () => api.get(ENDPOINTS.albums).then((r) => r.data),
  getPopularAlbums: () => api.get(ENDPOINTS.popular).then((r) => r.data),
  getAlbumDetails: (albumId: string) => api.get(ENDPOINTS.details(albumId)).then((r) => r.data),
}

