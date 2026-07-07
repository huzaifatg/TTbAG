import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import {
  navLinks,
  instagramLink,
  whatsappLink,
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
} from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl text-foreground">Timeless Treasures</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              by AG
            </p>
            <p className="mt-5 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Handmade jewelry and crochet, thoughtfully crafted to celebrate life&apos;s
              little moments. Every piece begins with a conversation.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Let&apos;s talk
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-foreground/80 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-foreground/80 transition-colors hover:text-gold"
                >
                  <FaInstagram className="h-4 w-4" strokeWidth={1.6} />
                  @{INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-3 text-foreground/80 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-7 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Timeless Treasures by AG. Made by hand, with love.</p>
          <p>Handmade to order &middot; No two pieces alike</p>
        </div>
      </div>
    </footer>
  )
}
