import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaUpload } from 'react-icons/fa'
import { useToasts } from '../contexts/ToastContext'
import { artistService } from '../services/artistService'

type UploadSongFormValues = {
  title: string
  music: FileList
}

export function UploadSongPage() {
  const navigate = useNavigate()
  const { addToast } = useToasts()

  const [progress, setProgress] = useState(0)
  const [selectedMusicName, setSelectedMusicName] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<UploadSongFormValues>({
    defaultValues: { title: '' },
  })

  const musicFiles = watch('music')

  useEffect(() => {
    const file = musicFiles?.[0]
    setSelectedMusicName(file ? file.name : null)
  }, [musicFiles])

  const canSubmit = useMemo(() => {
    const hasMusic = !!musicFiles?.[0]
    const title = watch('title')?.trim()
    return hasMusic && !!title
  }, [musicFiles, watch])

  const onSubmit = handleSubmit(async (values) => {
    const music = values.music?.[0]
    if (!music) {
      addToast('error', 'Please select a music file.')
      return
    }

    const formData = new FormData()
    formData.append('title', values.title)
    formData.append('music', music)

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
        <p className="mt-1 text-sm text-neutral-400">Send your track to the music API using the required music field.</p>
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

          <div className="sm:col-span-2">
            <label className="block text-sm text-neutral-200">Music File</label>
            <input
              type="file"
              accept="audio/*"
              className="mt-2 w-full text-sm text-neutral-200"
              {...register('music', { required: 'Music file is required' })}
            />
            {errors.music ? <p className="mt-1 text-xs text-red-400">{errors.music.message}</p> : null}
            {selectedMusicName ? <p className="mt-2 text-xs text-neutral-400">Selected: {selectedMusicName}</p> : null}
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

