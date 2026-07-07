import { AnimatePresence, motion } from 'framer-motion'
import { useToasts } from '../contexts/ToastContext'

export function Toasts() {
  const { toasts } = useToasts()

  return (
    <div className="pointer-events-none fixed right-3 top-3 z-[9999] flex w-[calc(100vw-1.5rem)] flex-col gap-2 sm:w-[360px]">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto rounded-xl border border-white/10 bg-neutral-900/90 p-3 shadow-glow"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-2">
              <div
                className={[
                  'mt-1 h-2.5 w-2.5 rounded-full',
                  t.type === 'success' ? 'bg-spotify-green' : t.type === 'error' ? 'bg-red-500' : 'bg-neutral-400',
                ].join(' ')}
              />
              <p className="text-sm leading-5 text-neutral-100">{t.message}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

