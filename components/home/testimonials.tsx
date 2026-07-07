import { Reveal } from '@/components/reveal'

const testimonials = [
  {
    quote:
      'It felt like opening a little love letter. The bracelet was even more beautiful in person, and you can feel the care in it.',
    name: 'Maya',
    detail: 'Gifted to her best friend',
  },
  {
    quote:
      'AG made me a crochet bag in my exact colors. Chatting on WhatsApp felt so warm and personal, like talking to a friend.',
    name: 'Sofia',
    detail: 'Custom order',
  },
  {
    quote:
      'I get compliments every single time I wear my necklace. Knowing it is one of a kind makes it so much more special.',
    name: 'Leah',
    detail: 'Pearl Whisper Necklace',
  },
]

export function Testimonials() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Kind words
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
            Little notes that make it all worthwhile
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-md bg-card p-8">
                <span className="font-serif text-5xl leading-none text-accent" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-pretty font-serif text-xl font-light leading-relaxed text-foreground">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-border/60 pt-5">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{t.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
