'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'There is no cart or checkout here, and that is intentional. Simply message us on WhatsApp or Instagram, tell us what caught your eye, and we will guide you gently through the rest.',
  },
  {
    q: 'Can I request a custom piece?',
    a: 'Absolutely, custom pieces are our favorite. Share your colors, sizes, or the feeling you want to capture, and we will craft something made only for you.',
  },
  {
    q: 'How long does a piece take to make?',
    a: 'Because everything is made by hand and to order, timing varies with each piece. We will always share a gentle, honest estimate when we chat.',
  },
  {
    q: 'Do you ship?',
    a: 'Yes, we carefully package and send our treasures. Message us with your location and we will happily share the details.',
  },
  {
    q: 'What materials do you use?',
    a: 'We work with quality yarns, glass and freshwater pearls, and gold-tone findings, always choosing pieces that feel lovely to wear and last.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mb-12 text-center md:mb-16">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
          Good to know
        </p>
        <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
          Questions, answered gently
        </h2>
      </Reveal>

      <Reveal className="divide-y divide-border/70 border-y border-border/70">
        {faqs.map((faq, i) => {
          const isOpen = open === i
          return (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-serif text-xl text-foreground">{faq.q}</span>
                <Plus
                  className={cn(
                    'h-5 w-5 shrink-0 text-gold transition-transform duration-300',
                    isOpen && 'rotate-45',
                  )}
                  strokeWidth={1.6}
                />
              </button>
              <div
                className={cn(
                  'grid overflow-hidden transition-all duration-500 ease-out',
                  isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                <p className="min-h-0 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </div>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
