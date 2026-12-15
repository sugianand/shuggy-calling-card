import { LocalClock } from '@/components/local-clock'

export function TopBar() {
  return (
    <header className="flex items-center justify-between pt-6">
      <a
        href="#top"
        aria-label="Suganeshwara Anand, home"
        className="glass flex size-11 items-center justify-center rounded-xl! font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary-soft"
      >
        SA
      </a>
      <LocalClock />
    </header>
  )
}
