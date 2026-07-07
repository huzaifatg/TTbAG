import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Handmade jewelry &amp; crochet
          </p>
          <h1 className="mt-7 text-balance font-serif text-5xl font-light leading-[1.05] text-foreground md:text-7xl">
            Thoughtfully handcrafted to celebrate life&apos;s little moments
          </h1>
          <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            A small boutique of beaded jewelry and crochet keepsakes, made slowly and
            with intention. Each piece is one of a kind, waiting to become part of your
            story.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/collections"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              Explore the collections
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
            <a
              href={whatsappLink('Hi AG! I just discovered your boutique and I love it.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              Say hello
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[5/5]">
            <Image
              src="/images/hero.png"
              alt="An editorial arrangement of handmade beaded jewelry and colorful crochet pieces on soft ivory linen"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden max-w-[13rem] rounded-md bg-card p-5 shadow-sm md:block">
            <p className="font-serif text-lg leading-snug text-foreground">
              &ldquo;Made by hand, never in a hurry.&rdquo;
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold">
              The AG promise
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
