export function CardHeader() {
  return (
    <header className="flex flex-col gap-2.5">
      <p
        aria-hidden="true"
        className="text-[clamp(2.75rem,12vw,4rem)] leading-none font-bold tracking-tighter text-primary"
      >
        Shuggy
      </p>
      <h1 className="text-lg font-semibold text-balance">
        Suganeshwara &ldquo;Shuggy&rdquo; Anand
      </h1>
      <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">
        MS in Artificial Intelligence student at Wayne State University
        &middot; BS in Computer Science, Minor in Mathematics, 2026
      </p>
    </header>
  )
}
