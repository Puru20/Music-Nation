import { motion } from 'framer-motion'

export function Loader({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10">
      <motion.div
        className="h-6 w-6 animate-spin rounded-full border-2 border-spotify-green/40 border-t-spotify-green"
        aria-label={label ?? 'Loading'}
      />
      {label ? <span className="text-sm text-neutral-300">{label}</span> : null}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={`h-3 w-full animate-pulse rounded bg-white/10 ${className ?? ''}`} />
}

