import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ProductCard } from '@/components/product-card'
import { ConversationCTA } from '@/components/conversation-cta'
import { collections, products } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Collections — Timeless Treasures by AG',
  description:
    'Explore our handmade collections of jewelry, crochet, accessories, and gifts, each thoughtfully crafted and one of a kind.',
}

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Curated collections"
        title="Four little worlds to wander through"
        intro="Not endless aisles, but a small, considered gathering of handmade pieces, each one grouped by the feeling it carries."
      />

      {collections.map((collection, index) => {
        const items = products.filter((p) => p.collection === collection.title)
        const reversed = index % 2 === 1
        return (
          <section
            key={collection.slug}
            id={collection.slug}
            className={cn('scroll-mt-24', index % 2 === 1 && 'bg-secondary')}
          >
            <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(reversed && 'lg:order-2')}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                    <Image
                      src={collection.image || '/placeholder.svg'}
                      alt={`${collection.title} collection`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal className={cn(reversed && 'lg:order-1')} delay={120}>
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                    {collection.tagline}
                  </p>
                  <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
                    {collection.title}
                  </h2>
                  <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                    {collection.story}
                  </p>
                </Reveal>
              </div>

              {items.length > 0 && (
                <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((product, i) => (
                    <Reveal key={product.name} delay={i * 90}>
                      <ProductCard product={product} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
        )
      })}

      <ConversationCTA
        eyebrow="Found something?"
        title="Let&rsquo;s make it yours"
        body="Message us about any piece that caught your eye. We&rsquo;ll share availability, sizing, and everything in between, warmly and without pressure."
      />
    </>
  )
}
