import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'
import { artistService } from '../services/artistService'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'

type CreateAlbumFormValues = {
  albumName: string
  cover: FileList
  description: string
}

export function CreateAlbumPage() {
  const navigate = useNavigate()

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateAlbumFormValues>({
    defaultValues: { albumName: '', description: '' } as any,
  })

  const coverFiles = watch('cover')
  const [coverPreview, setCoverPreview] = useState<string | null>(null)

  const [songs, setSongs] = useState<any[]>([])
  const [songsLoading, setSongsLoading] = useState(true)
  const [selectedSongIds, setSelectedSongIds] = useState<string[]>([])

  useEffect(() => {
    const file = coverFiles?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setCoverPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [coverFiles])

  useEffect(() => {
    setSongsLoading(true)
    void (async () => {
      try {
        const data = await artistService.getMySongs({ page: 1, limit: 200 })
        const items = data?.items ?? data?.results ?? data?.data ?? []
        setSongs(Array.isArray(items) ? items : [])
      } catch {
        setSongs([])
      } finally {
        setSongsLoading(false)
      }
    })()
  }, [])

  const selectedCount = selectedSongIds.length
  const canSubmit = useMemo(() => {
    return selectedCount > 0 && !!coverFiles?.[0] && !!(watch('albumName')?.trim?.() ?? watch('albumName'))
  }, [coverFiles, selectedCount, watch])

  const onSubmit = handleSubmit(async (values) => {
    const coverFile = values.cover?.[0]
    if (!coverFile) return

    const formData = new FormData()
    formData.append('albumName', values.albumName)
    formData.append('description', values.description ?? '')
    formData.append('cover', coverFile)
    selectedSongIds.forEach((id) => formData.append('songIds', id))

    try {
      await artistService.createAlbum(formData)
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
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm text-neutral-200">Album Name</label>
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('albumName', { required: 'Album name is required' })}
            />
            {errors.albumName ? <p className="mt-1 text-xs text-red-400">{errors.albumName.message}</p> : null}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Cover Image</label>
            <input type="file" accept="image/*" className="mt-2 w-full text-sm text-neutral-200" {...register('cover', { required: 'Cover image is required' })} />
            {errors.cover ? <p className="mt-1 text-xs text-red-400">{errors.cover.message}</p> : null}

            {coverPreview ? (
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-2">
                <img src={coverPreview} alt="Cover preview" className="h-28 w-full object-cover" />
              </div>
            ) : null}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Description</label>
            <textarea
              className="mt-2 min-h-[110px] w-full resize-none rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('description')}
              placeholder="Tell listeners about this release..."
            />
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

