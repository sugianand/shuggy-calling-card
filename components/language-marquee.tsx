import { Reveal } from '@/components/reveal'

const languages = ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'C#', 'SQL', 'Swift']

function LanguageRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {languages.map((language) => (
        <li key={language} className="flex items-center">
          <span className="px-6 font-mono text-sm tracking-wide text-foreground/85 md:text-base">
            {language}
          </span>
          <span aria-hidden="true" className="size-1 rounded-full bg-primary-soft/60" />
        </li>
      ))}
    </ul>
  )
}

export function LanguageMarquee() {
  return (
    <Reveal>
      <section aria-label="Languages" className="glass marquee overflow-hidden rounded-full! py-4">
        <div className="fade-edges overflow-hidden">
          <div className="marquee-track flex w-max">
            <LanguageRow />
            <LanguageRow hidden />
          </div>
        </div>
      </section>
    </Reveal>
  )
}
