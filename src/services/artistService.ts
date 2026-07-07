import type { AxiosProgressEvent } from 'axios'
import { api } from './apiClient'

const ENDPOINTS = {
  // Artist dashboard + profile
  dashboard: '/artist/dashboard',
  profile: (artistId: string) => `/artists/${artistId}`,
  // Artist-owned resources
  mySongs: '/artist/songs',
  myAlbums: '/artist/albums',
  uploadSong: '/artist/upload-song',
  createAlbum: '/artist/create-album',
} as const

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
  getDashboardStats: () => api.get(ENDPOINTS.dashboard).then((r) => r.data),
  getMySongs: (params?: { page?: number; limit?: number }) =>
    api.get(ENDPOINTS.mySongs, { params }).then((r) => r.data),
  getMyAlbums: (params?: { page?: number; limit?: number }) =>
    api.get(ENDPOINTS.myAlbums, { params }).then((r) => r.data),

  uploadSong: (formData: FormData, onUploadProgress?: (progressEvent: AxiosProgressEvent) => void) =>
    api
      .post(ENDPOINTS.uploadSong, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data),

  createAlbum: (formData: FormData) =>
    api.post(ENDPOINTS.createAlbum, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
}

