'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import { cn } from '@/lib/utils'
import { navLinks, instagramLink, whatsappLink } from '@/lib/site'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border/60'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="group flex flex-col leading-none" aria-label="Timeless Treasures by AG, home">
          <span className="font-serif text-xl tracking-tight text-foreground md:text-2xl">
            Timeless Treasures
          </span>
          <span className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-gold">
            by AG
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground',
                  active && 'text-foreground',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300',
                    active ? 'w-full' : 'w-0',
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on Instagram"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground sm:flex"
          >
            <FaInstagram className="h-5 w-5" strokeWidth={1.6} />
          </a>
          <a
            href={whatsappLink('Hi AG! I found your boutique and would love to chat.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 sm:inline-flex"
          >
            Say hello
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-md transition-[max-height,opacity] duration-500 lg:hidden',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'border-b border-border/40 py-3.5 font-serif text-xl text-foreground/85 transition-colors last:border-0 hover:text-gold',
                pathname === link.href && 'text-gold',
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappLink('Hi AG! I found your boutique and would love to chat.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Say hello on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
