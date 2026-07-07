import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { Album } from '../services/albumService'
import { albumService } from '../services/albumService'
import { getApiErrorMessage } from '../services/apiClient'

type AlbumContextValue = {
  albums: Album[]
  popularAlbums: Album[]
  albumDetails: any | null

  loading: boolean
  error: string | null

  fetchAlbums: () => Promise<void>
  fetchPopularAlbums: () => Promise<void>
  getAlbumDetails: (albumId: string) => Promise<any>
}

const AlbumContext = createContext<AlbumContextValue | undefined>(undefined)

export function AlbumProvider({ children }: { children: React.ReactNode }) {
  const [albums, setAlbums] = useState<Album[]>([])
  const [popularAlbums, setPopularAlbums] = useState<Album[]>([])
  const [albumDetails, setAlbumDetails] = useState<any | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = useCallback(async (fn: () => Promise<any>) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fn()
      return result
    } catch (e) {
      setError(getApiErrorMessage(e))
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const value = useMemo<AlbumContextValue>(
    () => ({
      albums,
      popularAlbums,
      albumDetails,
      loading,
      error,

      fetchAlbums: async () =>
        run(async () => {
          setAlbums(await albumService.getAlbums())
        }),
      fetchPopularAlbums: async () =>
        run(async () => {
          setPopularAlbums(await albumService.getPopularAlbums())
        }),
      getAlbumDetails: async (albumId: string) =>
        run(async () => {
          const details = await albumService.getAlbumDetails(albumId)
          setAlbumDetails(details)
          return details
        }),
    }),
    [albums, albumDetails, error, loading, popularAlbums, run],
  )

  return <AlbumContext.Provider value={value}>{children}</AlbumContext.Provider>
}

export function useAlbums() {
  const ctx = useContext(AlbumContext)
  if (!ctx) throw new Error('useAlbums must be used within AlbumProvider')
  return ctx
}

