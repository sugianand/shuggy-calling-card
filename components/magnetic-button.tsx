'use client'

import { useRef } from 'react'

type MagneticButtonProps = {
  href: string
  children: React.ReactNode
}

const PULL = 0.35

export function MagneticButton({ href, children }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const innerRef = useRef<HTMLSpanElement>(null)

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const button = buttonRef.current
    const inner = innerRef.current
    if (!button || !inner || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = button.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    button.style.transform = `translate3d(${dx * PULL}px, ${dy * PULL}px, 0)`
    inner.style.transform = `translate3d(${dx * PULL * 0.4}px, ${dy * PULL * 0.4}px, 0)`
  }

  const handleLeave = () => {
    if (buttonRef.current) buttonRef.current.style.transform = ''
    if (innerRef.current) innerRef.current.style.transform = ''
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={handleLeave} className="-m-6 p-6">
      <a
        ref={buttonRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--primary)] transition-[transform,background-color,box-shadow] duration-300 ease-out hover:bg-primary-hover hover:shadow-[0_0_56px_-6px_var(--primary)]"
      >
        <span
          ref={innerRef}
          className="inline-flex items-center gap-2.5 transition-transform duration-300 ease-out"
        >
          {children}
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  )
}
