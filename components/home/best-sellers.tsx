import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/site'

export function BestSellers() {
  const featured = products.slice(0, 4)
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Loved by many
            </p>
            <h2 className="mt-4 max-w-lg text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              A few pieces close to our heart
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex w-fit items-center gap-2 border-b border-foreground/25 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            See everything
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </Reveal>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <Reveal key={product.name} delay={i * 90}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
