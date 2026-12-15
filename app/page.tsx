import { BackgroundLayers } from '@/components/background-layers'
import { TopBar } from '@/components/top-bar'
import { Hero } from '@/components/hero'
import { Bento } from '@/components/bento'
import { LanguageMarquee } from '@/components/language-marquee'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <BackgroundLayers />
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-5xl flex-col px-5 md:px-8">
        <TopBar />
        <main className="flex flex-col gap-14 pt-12 pb-16 md:gap-20 md:pt-20">
          <Hero />
          <Bento />
          <LanguageMarquee />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
