import { Reveal } from '@/components/reveal'

const headline = 'Shuggy'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="flex flex-col items-start gap-6">
      <h1
        id="hero-title"
        className="-ml-1 text-[clamp(5rem,24vw,13.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
      >
        <span className="sr-only">{headline}</span>
        <span aria-hidden="true">
          {headline.split('').map((letter, i) => (
            <span
              key={i}
              className="kinetic-letter"
              style={{ '--i': i } as React.CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      </h1>

      <Reveal delay={600}>
        <a
          href="https://github.com/sugianand"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full border border-primary-soft/30 bg-primary/15 px-3.5 py-1.5 text-sm font-medium text-foreground shadow-[0_0_24px_-4px_var(--primary)] transition-colors hover:border-primary-soft/60 hover:bg-primary/25"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-live" />
          </span>
          Now on GitHub
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>

      <Reveal delay={720} className="flex max-w-2xl flex-col gap-3">
        <p className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Suganeshwara {'"Shuggy"'} Anand
        </p>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          MS in Artificial Intelligence student at Wayne State University · BS in Computer
          Science, Minor in Mathematics, 2026
        </p>
        <p className="text-balance pt-2 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          I build web apps and{' '}
          <span className="bg-linear-to-r from-primary-soft to-cyan bg-clip-text text-transparent">
            AI tools.
          </span>
        </p>
      </Reveal>
    </section>
  )
}
