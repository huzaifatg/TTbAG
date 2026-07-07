import { Reveal } from '@/components/reveal'

type Props = {
  eyebrow: string
  title: string
  intro?: string
}

export function PageHero({ eyebrow, title, intro }: Props) {
  return (
    <section className="border-b border-border/60 bg-secondary pt-20">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center md:px-10 md:py-28">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            <span className="h-px w-8 bg-gold" />
            {eyebrow}
            <span className="h-px w-8 bg-gold" />
          </p>
          <h1 className="mt-6 text-balance font-serif text-5xl font-light leading-[1.05] text-foreground md:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
