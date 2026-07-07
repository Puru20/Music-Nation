import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { Skeleton } from '../components/Loader'
import { artistService, type ArtistProfile } from '../services/artistService'
import { formatDate } from '../utils/format'

export function ArtistProfilePage() {
  const { artistId } = useParams()

  const [profile, setProfile] = useState<ArtistProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!artistId) return
    setLoading(true)
    setError(null)
    void (async () => {
      try {
        const data = await artistService.getArtistProfile(artistId)
        setProfile(data)
      } catch (e) {
        setError((e as any)?.message ?? 'Failed to load artist.')
      } finally {
        setLoading(false)
      }
    })()
  }, [artistId])

  const cover = (profile as any)?.avatarUrl ?? (profile as any)?.image
  const name = profile?.name ?? 'Artist'
  const bio = (profile as any)?.artistBio ?? (profile as any)?.bio

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <Skeleton className="h-10 w-56" />
          <div className="mt-6 flex gap-5">
            <Skeleton className="h-28 w-28 rounded-2xl" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return <EmptyState title="Artist not found" description={error ?? 'No data returned.'} />
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10">
              {cover ? (
                <img src={cover} alt={name} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-neutral-900" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-neutral-50">{name}</h1>
              {profile?.joinedAt ? <p className="mt-1 text-xs text-neutral-500">Joined {formatDate(profile.joinedAt)}</p> : null}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
            <p className="text-xs text-neutral-400">Role</p>
            <p className="mt-1 text-sm font-semibold text-neutral-100">{profile?.role ?? 'Artist'}</p>
          </div>
        </div>

        {bio ? <p className="mt-5 text-sm text-neutral-300">{bio}</p> : <p className="mt-5 text-sm text-neutral-400">No bio provided.</p>}
      </div>
    </div>
  )
}

