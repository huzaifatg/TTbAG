import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ConversationCTA } from '@/components/conversation-cta'

export const metadata: Metadata = {
  title: 'Our Story — Timeless Treasures by AG',
  description:
    'The story behind Timeless Treasures by AG: a small handmade studio built on patience, color, and the belief that things made slowly are made to last.',
}

const beliefs = [
  {
    title: 'Slowness',
    body: 'We make in small batches, by hand, letting each piece take the time it needs.',
  },
  {
    title: 'Feeling',
    body: 'A treasure should stir something. We design for emotion before anything else.',
  },
  {
    title: 'Care',
    body: 'From the first bead to the final wrap, everything is done with genuine attention.',
  },
]

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A small studio built on patience and color"
        intro="Timeless Treasures by AG began the way most lovely things do, quietly, with a pair of hands that could not stop making."
      />

      {/* Portrait + narrative */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="/images/story-portrait.png"
                alt="AG, the artisan, working in her sunlit studio surrounded by yarn and jewelry"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="font-serif text-3xl font-light leading-snug text-foreground md:text-4xl">
              Hi, I&apos;m AG.
            </p>
            <p>
              What started as an evening habit, a little crochet here, a handful of beads
              there, slowly became something I could not keep to myself. Friends began
              asking for pieces, then friends of friends, and a small boutique quietly took
              shape.
            </p>
            <p>
              I make everything myself, from my table, surrounded by yarn baskets and tiny
              dishes of beads. There is no factory, no rush, no shelf to fill. Just the
              gentle, meditative rhythm of making something with my hands.
            </p>
            <p>
              I believe the things we carry should mean something. A bracelet that reminds
              you of a friend. A bag in the exact color of a summer you loved. That is what
              I hope to make for you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Process imagery */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              The process
            </p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              Where the magic quietly happens
            </h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md">
                <Image
                  src="/images/craft-hands.png"
                  alt="Hands crocheting with soft pastel yarn"
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative aspect-[16/10] h-full overflow-hidden rounded-md md:aspect-auto">
                <Image
                  src="/images/craft-beads.png"
                  alt="Glass beads sorted in small dishes on a linen surface"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            What we believe
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
            Why handmade matters to us
          </h2>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {beliefs.map((belief, i) => (
            <Reveal key={belief.title} delay={i * 100} className="text-center md:text-left">
              <p className="font-serif text-sm uppercase tracking-[0.24em] text-gold">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 font-serif text-3xl text-foreground">{belief.title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {belief.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <ConversationCTA
        eyebrow="Let&rsquo;s be friends"
        title="I&rsquo;d love to hear from you"
        body="Whether you have a question, an idea, or simply want to say hello, my inbox is always open and warm."
        message="Hi AG! I just read your story and I\u2019d love to say hello."
      />
    </>
  )
}
