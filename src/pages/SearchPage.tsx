import { useEffect, useMemo, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { SongCard } from '../components/SongCard'
import { useSongs } from '../contexts/SongContext'

export function SearchPage() {
  const { searchResults, searchSongs, loading } = useSongs()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 450)

  const hasQuery = useMemo(() => debouncedQuery.trim().length > 0, [debouncedQuery])

  useEffect(() => {
    void (async () => {
      if (!hasQuery) return
      await searchSongs(debouncedQuery)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-neutral-50">Search</h2>
          <p className="mt-1 text-sm text-neutral-400">Search songs in real time.</p>
        </div>

        <div className="w-full sm:max-w-lg">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a song title or artist..."
            className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-spotify-green/40"
          />
        </div>
      </div>

      {loading && hasQuery ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Skeleton className="aspect-square h-auto w-full" />
              <Skeleton className="mt-3 h-3 w-3/4" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>
          ))}
        </div>
      ) : hasQuery && searchResults.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {searchResults.map((s) => (
            <SongCard key={(s._id ?? s.id) as string} song={s} />
          ))}
        </div>
      ) : hasQuery ? (
        <EmptyState title="No matches" description="Try a different search query." />
      ) : (
        <div className="mt-10 text-center">
          <p className="text-sm text-neutral-400">
            Start typing to search. We’ll debounce requests to keep things fast.
          </p>
        </div>
      )}
    </div>
  )
}

