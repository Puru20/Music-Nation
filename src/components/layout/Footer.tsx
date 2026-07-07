export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950/50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-6 text-xs text-neutral-400 lg:px-6">
        <span>MusicNation © {new Date().getFullYear()}</span>
        <span className="hidden sm:inline">Dark theme with green accents. Built for browsing and streaming.</span>
      </div>
    </footer>
  )
}

