export function SectionLabel({
  id,
  children,
}: {
  id?: string
  children: React.ReactNode
}) {
  return (
    <h2
      id={id}
      className="mb-2.5 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase"
    >
      {children}
    </h2>
  )
}
