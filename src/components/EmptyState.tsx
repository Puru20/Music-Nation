import React from 'react'
import { MdOutlineSentimentDissatisfied } from 'react-icons/md'

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
        <MdOutlineSentimentDissatisfied className="h-6 w-6 text-neutral-200" />
      </div>
      <h3 className="text-base font-semibold text-neutral-100">{title}</h3>
      {description ? <p className="mt-1 text-sm text-neutral-300">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

