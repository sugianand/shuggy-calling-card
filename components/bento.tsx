import { Reveal } from '@/components/reveal'
import { ProjectCard } from '@/components/project-card'
import { ContactCard } from '@/components/contact-card'

const projects = [
  {
    name: 'Movie in Three Clues',
    description: 'A real-time multiplayer movie guessing game',
    href: 'https://movie-in-three-clues.vercel.app',
    domain: 'movie-in-three-clues.vercel.app',
  },
  {
    name: 'LitMatrix',
    description: 'An AI literature-review matrix builder',
    href: 'https://litmatrix-1.ai.studio',
    domain: 'litmatrix-1.ai.studio',
  },
]

export function Bento() {
  return (
    <section aria-labelledby="projects-title" className="flex flex-col gap-5">
      <Reveal>
        <h2
          id="projects-title"
          className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase"
        >
          Recent projects
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {projects.map((project, i) => (
          <Reveal key={project.href} delay={i * 120}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
        <Reveal delay={240} className="md:col-span-2">
          <ContactCard />
        </Reveal>
      </div>
    </section>
  )
}
