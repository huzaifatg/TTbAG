import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Craftsmanship() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            The craft
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
            Hours of quiet work, held in the palm of your hand
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            It begins with yarn and beads gathered on a sunlit table. Then comes the slow,
            steady rhythm of making, one loop, one thread, one small decision at a time.
            What you receive carries all of that quiet attention within it.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-6">
            <div>
              <p className="font-serif text-3xl text-foreground">100%</p>
              <p className="mt-1 text-sm text-muted-foreground">Handmade, never mass produced</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-foreground">One&nbsp;by&nbsp;one</p>
              <p className="mt-1 text-sm text-muted-foreground">Crafted individually, just for you</p>
            </div>
          </div>
          <Link
            href="/our-story"
            className="mt-9 inline-flex items-center gap-2 border-b border-foreground/25 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            Read our story
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </Reveal>

        <Reveal className="order-1 grid grid-cols-2 gap-4 lg:order-2" delay={120}>
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-md">
            <Image
              src="/images/craft-hands.png"
              alt="Hands crocheting with soft pastel yarn in a sunlit studio"
              fill
              sizes="(max-width: 1024px) 50vw, 28vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-md">
            <Image
              src="/images/craft-beads.png"
              alt="A jewelry-making workspace with glass beads sorted in small dishes"
              fill
              sizes="(max-width: 1024px) 50vw, 28vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
