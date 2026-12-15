import { Spotlight } from '@/components/spotlight'

export function BackgroundLayers() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="aurora" />
      <div className="dot-grid" />
      <Spotlight />
      <div className="grain" />
    </div>
  )
}
