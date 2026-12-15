import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'

const projects = [
  {
    name: 'Movie in Three Clues',
    description: 'A real-time multiplayer movie guessing game',
    href: 'https://movie-in-three-clues.vercel.app',
  },
  {
    name: 'LitMatrix',
    description: 'An AI literature-review matrix builder',
    href: 'https://litmatrix-1.ai.studio',
  },
]

export function ProjectList() {
  return (
    <section aria-labelledby="projects">
      <SectionLabel id="projects">Recent projects</SectionLabel>
      <ul className="flex flex-col divide-y divide-border">
        {projects.map((project) => (
          <li key={project.href}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-md py-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span className="flex flex-col">
                <span className="font-semibold group-hover:text-primary group-focus-visible:text-primary">
                  {project.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {project.description}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
