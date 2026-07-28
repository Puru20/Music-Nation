import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'
import { artistService } from '../services/artistService'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'

type CreateAlbumFormValues = {
  title: string
}

export function CreateAlbumPage() {
  const navigate = useNavigate()

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateAlbumFormValues>({
    defaultValues: { title: '' },
  })

  const [songs, setSongs] = useState<any[]>([])
  const [songsLoading, setSongsLoading] = useState(true)
  const [selectedSongIds, setSelectedSongIds] = useState<string[]>([])

  useEffect(() => {
    setSongsLoading(true)
    void (async () => {
      try {
        const data = await artistService.getMySongs({ page: 1, limit: 200 })
        setSongs(Array.isArray(data) ? data : [])
      } catch {
        setSongs([])
      } finally {
        setSongsLoading(false)
      }
    })()
  }, [])

  const selectedCount = selectedSongIds.length
  const canSubmit = useMemo(() => {
    return selectedCount > 0 && !!(watch('title')?.trim?.() ?? watch('title'))
  }, [selectedCount, watch])

  const onSubmit = handleSubmit(async (values) => {
    try {
      await artistService.createAlbum({ title: values.title, musics: selectedSongIds })
      navigate('/artist/my-albums')
    } catch (e) {
      // The upload/create APIs should throw on non-2xx; surface a readable message later via Toast.
      // For now, let the page fail visibly.
      // eslint-disable-next-line no-console
      console.error(e)
      alert('Failed to create album.')
    }
  })

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">Create Album</h2>
        <p className="mt-1 text-sm text-neutral-400">Select existing songs and group them into a new release.</p>
      </div>

      <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow">
        <div className="grid gap-5">
          <div>
            <label className="block text-sm text-neutral-200">Album Title</label>
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('title', { required: 'Album title is required' })}
            />
            {errors.title ? <p className="mt-1 text-xs text-red-400">{errors.title.message}</p> : null}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-neutral-100">Select Existing Songs</h3>
            <span className="text-xs text-neutral-400">{selectedCount} selected</span>
          </div>

          <div className="mt-3 max-h-72 overflow-auto rounded-xl border border-white/10 bg-neutral-950/30 p-3">
            {songsLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-3 w-48" />
                      <Skeleton className="mt-2 h-3 w-32" />
                    </div>
                    <Skeleton className="h-4 w-10 rounded" />
                  </div>
                ))}
              </div>
            ) : songs.length ? (
              <div className="grid gap-2">
                {songs.map((s) => {
                  const id = s._id ?? s.id
                  const title = s.title ?? s.name ?? 'Untitled'
                  const artist = s.artistName ?? (s as any).artist?.name ?? ''
                  const thumb = s.thumbnailUrl ?? s.thumbnail
                  const checked = selectedSongIds.includes(String(id))
                  return (
                    <label
                      key={id}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 hover:bg-white/10"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          setSelectedSongIds((prev) => {
                            const sid = String(id)
                            if (prev.includes(sid)) return prev.filter((x) => x !== sid)
                            return [...prev, sid]
                          })
                        }}
                      />
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-neutral-900">
                        {thumb ? <img src={thumb} alt={title} className="h-full w-full object-cover" /> : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-neutral-100">{title}</p>
                        <p className="truncate text-xs text-neutral-400">{artist}</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            ) : (
              <EmptyState title="No songs yet" description="Upload songs first, then create an album." />
            )}
          </div>
        </div>

        <div className="mt-6">
          <motion.button
            type="submit"
            whileTap={{ scale: 0.99 }}
            disabled={!canSubmit}
            className="w-full rounded-full bg-spotify-green px-6 py-3 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105 disabled:opacity-60"
          >
            <div className="flex items-center justify-center gap-2">
              <FaPlus className="h-4 w-4" />
              Create Album
            </div>
          </motion.button>
        </div>
      </form>
    </div>
  )
}

