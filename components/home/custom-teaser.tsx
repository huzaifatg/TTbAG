import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function CustomTeaser() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[26rem] md:min-h-[32rem]">
        <Image
          src="/images/collection-gifts.png"
          alt="A handmade gift set wrapped with soft ribbon"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/45" />
        <div className="relative mx-auto flex min-h-[26rem] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center md:min-h-[32rem]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent">
              Custom orders
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-tight text-background md:text-6xl">
              Dreaming of something made just for you?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-background/80">
              Your favorite colors, a name, a feeling to capture. Share your idea and we
              will gently bring it to life, stitch by stitch.
            </p>
            <Link
              href="/custom-orders"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              Start a custom piece
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
