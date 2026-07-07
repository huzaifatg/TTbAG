import { Heart, Sparkles, Gift } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const values = [
  {
    icon: Heart,
    title: 'Made with care',
    body: 'Every stitch and bead is placed by hand, unhurried, the way treasured things should be.',
  },
  {
    icon: Sparkles,
    title: 'One of a kind',
    body: 'No two pieces are ever quite the same, so what you carry is entirely, only yours.',
  },
  {
    icon: Gift,
    title: 'Made for meaning',
    body: 'Created to mark moments and gift feelings, not to fill a shelf or chase a trend.',
  },
]

export function WhyHandmade() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
          Why handmade
        </p>
        <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
          There is a quiet luxury in things made slowly
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
        {values.map((value, i) => (
          <Reveal key={value.title} delay={i * 100} className="text-center md:text-left">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-gold">
              <value.icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-6 font-serif text-2xl text-foreground">{value.title}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {value.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
