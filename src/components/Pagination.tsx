export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (nextPage: number) => void
}) {
  if (totalPages <= 1) return null

  const clampedPage = Math.max(1, Math.min(page, totalPages))
  const pages = []
  const start = Math.max(1, clampedPage - 2)
  const end = Math.min(totalPages, clampedPage + 2)
  for (let p = start; p <= end; p++) pages.push(p)

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-200 hover:bg-white/10 disabled:opacity-50"
        onClick={() => onPageChange(clampedPage - 1)}
        disabled={clampedPage <= 1}
      >
        Prev
      </button>
      {start > 1 ? (
        <button
          type="button"
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-200 hover:bg-white/10"
          onClick={() => onPageChange(1)}
        >
          1
        </button>
      ) : null}
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={[
            'rounded-lg border px-3 py-1 text-sm transition',
            p === clampedPage ? 'border-spotify-green/40 bg-spotify-green/15 text-neutral-100' : 'border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10',
          ].join(' ')}
        >
          {p}
        </button>
      ))}
      {end < totalPages ? (
        <button
          type="button"
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-200 hover:bg-white/10"
          onClick={() => onPageChange(totalPages)}
        >
          {totalPages}
        </button>
      ) : null}
      <button
        type="button"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-200 hover:bg-white/10 disabled:opacity-50"
        onClick={() => onPageChange(clampedPage + 1)}
        disabled={clampedPage >= totalPages}
      >
        Next
      </button>
    </div>
  )
}

