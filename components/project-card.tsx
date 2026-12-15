'use client'

import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

type ProjectCardProps = {
  name: string
  description: string
  href: string
  domain: string
}

const MAX_TILT = 6

export function ProjectCard({ name, description, href, domain }: ProjectCardProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--ry', `${(px - 0.5) * MAX_TILT * 2}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * MAX_TILT * 2}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="glass tilt-card group flex min-h-72 flex-col justify-between gap-10 p-6 md:min-h-80 md:p-8"
    >
      <div className="relative flex items-start justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-live/25 bg-live/10 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-live uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />
          Live
        </span>
        <span
          aria-hidden="true"
          className="relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-glass-border bg-foreground/5 text-foreground transition-colors duration-300 group-hover:border-primary-soft/50 group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:-translate-y-6" />
          <ArrowUpRight className="absolute size-5 -translate-x-6 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </div>

      <div className="relative flex flex-col gap-2">
        <h3 className="text-balance text-3xl font-bold tracking-[-0.03em] text-foreground md:text-4xl">
          {name}
        </h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
        <p className="pt-3 font-mono text-xs text-primary-soft">{domain}</p>
      </div>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
