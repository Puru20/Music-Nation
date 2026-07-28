import type { AxiosProgressEvent } from 'axios'
import { api } from './apiClient'

const ENDPOINTS = {
  dashboard: '/music/',
  profile: (artistId: string) => `/artists/${artistId}`,
  mySongs: '/music/',
  myAlbums: '/music/album',
  uploadSong: '/music/upload',
  createAlbum: '/music/album',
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
  if (Array.isArray(maybe.albums)) return maybe.albums as any[]
  return []
}

export type ArtistProfile = {
  _id?: string
  id?: string
  name?: string
  email?: string
  role?: string
  avatarUrl?: string
  joinedAt?: string
  artistBio?: string
}

export type ArtistDashboardStats = {
  totalSongs?: number
  totalAlbums?: number
  recentUploads?: any[]
}

export type PaginatedResponse<T> = {
  items?: T[]
  results?: T[]
  data?: T[]
  total?: number
  totalItems?: number
  page?: number
  pages?: number
}

export type UploadSongPayload = {
  title: string
  thumbnailFile: File
  audioFile: File
  genre?: string
  albumId?: string
}

export const artistService = {
  getArtistProfile: (artistId: string) => api.get(ENDPOINTS.profile(artistId)).then((r) => r.data),
  getDashboardStats: async () => {
    const [songs, albums] = await Promise.all([
      api.get(ENDPOINTS.mySongs).then((r) => toArray(r.data)),
      api.get(ENDPOINTS.myAlbums).then((r) => toArray(r.data)),
    ])

    return {
      totalSongs: songs.length,
      totalAlbums: albums.length,
      recentUploads: songs.slice(0, 3),
    }
  },
  getMySongs: (params?: { page?: number; limit?: number }) =>
    api.get(ENDPOINTS.mySongs, { params }).then((r) => toArray(r.data)),
  getMyAlbums: (params?: { page?: number; limit?: number }) =>
    api.get(ENDPOINTS.myAlbums, { params }).then((r) => toArray(r.data)),

  uploadSong: (formData: FormData, onUploadProgress?: (progressEvent: AxiosProgressEvent) => void) =>
    api
      .post(ENDPOINTS.uploadSong, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data),

  createAlbum: (payload: { title: string; musics: string[] }) => api.post(ENDPOINTS.createAlbum, payload).then((r) => r.data),
}

