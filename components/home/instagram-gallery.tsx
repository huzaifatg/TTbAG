import Image from 'next/image'
import { FaInstagram } from 'react-icons/fa'
import { Reveal } from '@/components/reveal'
import { instagramLink, INSTAGRAM_HANDLE } from '@/lib/site'

const gallery = [
  { src: '/images/gallery-1.png', alt: 'A young woman wearing a handmade beaded bracelet and holding a crochet bag' },
  { src: '/images/gallery-2.png', alt: 'A flatlay of handmade jewelry and crochet on an open book' },
  { src: '/images/gallery-3.png', alt: 'Crochet flowers in a vase beside handmade jewelry' },
  { src: '/images/gallery-4.png', alt: 'A hand wearing stacked handmade beaded rings and bracelets' },
]

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
          From the studio
        </p>
        <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
          Follow along on Instagram
        </h2>
        <a
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-opacity hover:opacity-80"
        >
          <FaInstagram className="h-4 w-4" strokeWidth={1.7} />
          @{INSTAGRAM_HANDLE}
        </a>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {gallery.map((item, i) => (
          <Reveal key={item.src} delay={i * 80}>
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-md"
            >
              <Image
                src={item.src || '/placeholder.svg'}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 text-background opacity-0 transition-all duration-300 group-hover:bg-foreground/30 group-hover:opacity-100">
                <FaInstagram className="h-6 w-6" strokeWidth={1.5} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
