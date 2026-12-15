'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  timeZone: 'America/Detroit',
})

export function LocalClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="glass flex items-center gap-3 rounded-full! px-4 py-2 font-mono text-xs">
      <span className="text-muted-foreground">Detroit, MI</span>
      <span aria-hidden="true" className="h-3 w-px bg-glass-border" />
      <time className="min-w-[8.5ch] text-right text-foreground tabular-nums">
        {time ?? '--:--:--'}
      </time>
    </div>
  )
}
