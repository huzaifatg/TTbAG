import type { Metadata } from 'next'
import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ConversationCTA } from '@/components/conversation-cta'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Custom Orders — Timeless Treasures by AG',
  description:
    'Dream up something made just for you. Share your colors, sizes, and ideas, and we will lovingly bring your custom handmade piece to life.',
}

const steps = [
  {
    number: '01',
    title: 'Say hello',
    body: 'Send us a message on WhatsApp or Instagram with the idea living in your head, however small or half-formed.',
  },
  {
    number: '02',
    title: 'Dream together',
    body: 'We gently talk through colors, materials, sizing, and the feeling you want your piece to hold.',
  },
  {
    number: '03',
    title: 'Made by hand',
    body: 'Once it feels just right, we begin crafting your one-of-a-kind treasure, keeping you close along the way.',
  },
  {
    number: '04',
    title: 'Yours to keep',
    body: 'Your finished piece is carefully wrapped and sent, ready to be worn, gifted, and loved.',
  },
]

const ideas = [
  'A bracelet in your best friend\u2019s favorite colors',
  'A crochet bag to match a special outfit',
  'A name or initial woven into a keepsake',
  'A matching set for you and someone you love',
  'A gift that captures an inside joke or memory',
  'Something you sketched and always wished existed',
]

export default function CustomOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom orders"
        title="Made only, and entirely, for you"
        intro="The most meaningful treasures often begin as a feeling. Share yours, and we will help it become something you can hold."
      />

      {/* Intro editorial */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="/images/craft-beads.png"
                alt="A jewelry maker selecting beads for a custom piece"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              No forms, no rush, just a warm conversation
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              We believe the loveliest things are made together. There is no rigid order
              form here, only a gentle chat where your ideas are welcome exactly as they
              are, half-finished thoughts and all.
            </p>
            <a
              href={whatsappLink('Hi AG! I have an idea for a custom piece I\u2019d love to talk through.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              Share your idea
            </a>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              How it works
            </p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              From a feeling to something you can hold
            </h2>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 100}>
                <p className="font-serif text-4xl text-accent">{step.number}</p>
                <h3 className="mt-4 font-serif text-2xl text-foreground">{step.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ideas */}
      <section className="mx-auto max-w-4xl px-5 py-20 md:px-10 md:py-28">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            A little inspiration
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Here are a few ideas others have loved. Yours can be anything at all.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {ideas.map((idea, i) => (
            <Reveal key={idea} delay={i * 70}>
              <div className="flex items-start gap-3 rounded-md bg-card p-5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <p className="text-pretty leading-relaxed text-foreground">{idea}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ConversationCTA
        eyebrow="Ready when you are"
        title="Tell us what you&rsquo;re dreaming of"
        body="There is no idea too small or too specific. Send us a message and let&rsquo;s create something that could only ever be yours."
        message="Hi AG! I\u2019d love to start a custom order. Here\u2019s what I have in mind..."
      />
    </>
  )
}
