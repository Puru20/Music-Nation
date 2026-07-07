import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { Song } from '../services/songService'
import { songService } from '../services/songService'
import { getApiErrorMessage } from '../services/apiClient'

type SongContextValue = {
  featured: Song[]
  trending: Song[]
  latest: Song[]
  recommended: Song[]
  searchResults: Song[]

  loading: boolean
  error: string | null

  fetchFeaturedSongs: () => Promise<void>
  fetchTrendingSongs: () => Promise<void>
  fetchLatestSongs: () => Promise<void>
  fetchRecommendedSongs: () => Promise<void>
  searchSongs: (query: string) => Promise<void>
  getSongDetails: (songId: string) => Promise<any>
}

const SongContext = createContext<SongContextValue | undefined>(undefined)

export function SongProvider({ children }: { children: React.ReactNode }) {
  const [featured, setFeatured] = useState<Song[]>([])
  const [trending, setTrending] = useState<Song[]>([])
  const [latest, setLatest] = useState<Song[]>([])
  const [recommended, setRecommended] = useState<Song[]>([])
  const [searchResults, setSearchResults] = useState<Song[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = useCallback(async (fn: () => Promise<any>) => {
    setLoading(true)
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError(getApiErrorMessage(e))
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const value = useMemo<SongContextValue>(
    () => ({
      featured,
      trending,
      latest,
      recommended,
      searchResults,
      loading,
      error,

      fetchFeaturedSongs: async () =>
        run(async () => {
          setFeatured(await songService.getFeaturedSongs())
        }),
      fetchTrendingSongs: async () =>
        run(async () => {
          setTrending(await songService.getTrendingSongs())
        }),
      fetchLatestSongs: async () =>
        run(async () => {
          setLatest(await songService.getLatestSongs())
        }),
      fetchRecommendedSongs: async () =>
        run(async () => {
          setRecommended(await songService.getRecommendedSongs())
        }),
      searchSongs: async (query: string) =>
        run(async () => {
          if (!query.trim()) {
            setSearchResults([])
            return
          }
          setSearchResults(await songService.searchSongs(query))
        }),
      getSongDetails: async (songId: string) => songService.getSongDetails(songId),
    }),
    [error, featured, latest, loading, recommended, run, searchResults, trending],
  )

  return <SongContext.Provider value={value}>{children}</SongContext.Provider>
}

export function useSongs() {
  const ctx = useContext(SongContext)
  if (!ctx) throw new Error('useSongs must be used within SongProvider')
  return ctx
}

