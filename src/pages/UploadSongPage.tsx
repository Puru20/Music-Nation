import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaUpload } from 'react-icons/fa'
import { useToasts } from '../contexts/ToastContext'
import { artistService } from '../services/artistService'
import { EmptyState } from '../components/EmptyState'

type UploadSongFormValues = {
  title: string
  thumbnail: FileList
  audio: FileList
  albumId?: string
  genre?: string
}

export function UploadSongPage() {
  const navigate = useNavigate()
  const { addToast } = useToasts()

  const [progress, setProgress] = useState(0)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [albums, setAlbums] = useState<any[]>([])
  const [albumsLoading, setAlbumsLoading] = useState(true)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<UploadSongFormValues>({
    defaultValues: { title: '', albumId: '', genre: '' } as any,
  })

  const thumbnailFiles = watch('thumbnail')

  useEffect(() => {
    const file = thumbnailFiles?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [thumbnailFiles])

  useEffect(() => {
    setAlbumsLoading(true)
    void (async () => {
      try {
        const data = await artistService.getMyAlbums({ page: 1, limit: 50 })
        const items = data?.items ?? data?.results ?? data?.data ?? []
        setAlbums(Array.isArray(items) ? items : [])
      } catch {
        setAlbums([])
      } finally {
        setAlbumsLoading(false)
      }
    })()
  }, [])

  const canSubmit = useMemo(() => {
    const hasThumb = !!thumbnailFiles?.[0]
    const audioFile = watch('audio')?.[0]
    return hasThumb && !!audioFile
  }, [thumbnailFiles, watch])

  const onSubmit = handleSubmit(async (values) => {
    const thumbnail = values.thumbnail?.[0]
    const audio = values.audio?.[0]
    if (!thumbnail || !audio) {
      addToast('error', 'Please select thumbnail and audio files.')
      return
    }

    const formData = new FormData()
    formData.append('title', values.title)
    formData.append('thumbnail', thumbnail)
    formData.append('audio', audio)
    if (values.genre?.trim()) formData.append('genre', values.genre.trim())
    if (values.albumId) formData.append('albumId', values.albumId)

    setProgress(0)
    try {
      await artistService.uploadSong(formData, (evt) => {
        const total = evt.total ?? 0
        if (!total) return
        const pct = Math.round((evt.loaded / total) * 100)
        setProgress(pct)
      })
      addToast('success', 'Song uploaded successfully.')
      navigate('/artist/my-songs')
    } catch (e) {
      addToast('error', (e as any)?.message ?? 'Upload failed.')
      setProgress(0)
    }
  })

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-50">Upload Song</h2>
        <p className="mt-1 text-sm text-neutral-400">Add a track with thumbnail + audio.</p>
      </div>

      <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm text-neutral-200">Song Title</label>
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('title', { required: 'Song title is required' })}
            />
            {errors.title ? <p className="mt-1 text-xs text-red-400">{errors.title.message}</p> : null}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Thumbnail</label>
            <input
              type="file"
              accept="image/*"
              className="mt-2 w-full text-sm text-neutral-200"
              {...register('thumbnail', { required: 'Thumbnail is required' })}
            />
            {errors.thumbnail ? <p className="mt-1 text-xs text-red-400">{errors.thumbnail.message}</p> : null}

            {previewUrl ? (
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-2">
                <img src={previewUrl} alt="Thumbnail preview" className="h-28 w-full object-cover" />
              </div>
            ) : null}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Audio File</label>
            <input
              type="file"
              accept="audio/*"
              className="mt-2 w-full text-sm text-neutral-200"
              {...register('audio', { required: 'Audio file is required' })}
            />
            {errors.audio ? <p className="mt-1 text-xs text-red-400">{errors.audio.message}</p> : null}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Album (optional)</label>
            {albumsLoading ? (
              <div className="mt-2 h-10 rounded-lg border border-white/10 bg-neutral-900/40" />
            ) : albums.length ? (
              <select
                className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
                defaultValue=""
                {...register('albumId')}
              >
                <option value="">No album</option>
                {albums.map((a) => {
                  const id = a._id ?? a.id
                  const name = a.title ?? a.name ?? 'Album'
                  return (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  )
                })}
              </select>
            ) : (
              <div className="mt-2">
                <EmptyState title="No albums found" description="Create an album first or upload without selecting one." />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm text-neutral-200">Genre</label>
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900/40 px-3 py-2 text-neutral-100 outline-none focus:border-spotify-green/40"
              {...register('genre')}
              placeholder="e.g. Pop, Hip-Hop, Rock..."
            />
          </div>
        </div>

        <div className="mt-6">
          <motion.button
            type="submit"
            className="w-full rounded-full bg-spotify-green px-6 py-3 text-sm font-semibold text-neutral-950 shadow-glow hover:brightness-105 disabled:opacity-60"
            disabled={!canSubmit}
            whileTap={{ scale: 0.99 }}
          >
            <div className="flex items-center justify-center gap-2">
              <FaUpload className="h-4 w-4" />
              Submit Upload
            </div>
          </motion.button>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Upload progress</span>
            <span>{progress ? `${progress}%` : '—'}</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full bg-spotify-green"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>
      </form>
    </div>
  )
}

