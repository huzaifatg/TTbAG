import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { collections } from '@/lib/site'

export function FeaturedCollections() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Curated collections
            </p>
            <h2 className="mt-4 max-w-lg text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              Four little worlds, each made by hand
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex w-fit items-center gap-2 border-b border-foreground/25 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            View all collections
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection, i) => (
            <Reveal key={collection.slug} delay={i * 90}>
              <Link
                href={`/collections#${collection.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                  <Image
                    src={collection.image || '/placeholder.svg'}
                    alt={`${collection.title} collection`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-70" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif text-2xl text-background">
                      {collection.title}
                    </h3>
                    <p className="mt-1 text-sm text-background/80">
                      {collection.tagline}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
