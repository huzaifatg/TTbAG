import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import type { Product } from '@/lib/site'
import { whatsappLink } from '@/lib/site'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-card">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        {product.customizable && (
          <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
            Made to order
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl text-foreground">{product.name}</h3>
          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {product.collection}
          </span>
        </div>
        <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <p className="mt-3 text-sm text-foreground/60">
          <span className="text-foreground/45">Materials &middot; </span>
          {product.materials}
        </p>
        <a
          href={whatsappLink(`Hi AG! I\u2019m interested in the "${product.name}". Could you tell me more?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-2 border-b border-foreground/25 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  )
}
