import { CardHeader } from '@/components/card-header'
import { ProjectList } from '@/components/project-list'
import { ContactLink } from '@/components/contact-link'

export default function Page() {
  return (
    <div className="flex min-h-svh items-center justify-center px-4 py-6">
      <main className="animate-rise flex w-full max-w-xl flex-col gap-7 rounded-2xl border border-t-[6px] border-border border-t-primary bg-card px-7 pt-9 pb-7">
        <CardHeader />
        <p className="leading-relaxed">I build web apps and AI tools.</p>
        <ProjectList />
        <ContactLink />
      </main>
    </div>
  )
}
