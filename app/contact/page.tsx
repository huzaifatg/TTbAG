import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ContactForm } from '@/components/contact/contact-form'
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  instagramLink,
  whatsappLink,
} from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Say hello to Timeless Treasures by AG. Message us on WhatsApp or Instagram to order, customize, or just chat about handmade jewelry and crochet.',
}

const channels = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us directly',
    href: whatsappLink('Hi Timeless Treasures! I found you online and would love to chat.'),
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    value: `@${INSTAGRAM_HANDLE}`,
    href: instagramLink,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say hello"
        title="Let's start a conversation"
        intro="Every treasure begins with a message. Reach out however feels easiest, and we'll help you find or create something you'll love."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-28">
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl text-foreground">Ways to reach us</h2>
            <p className="leading-relaxed text-muted-foreground">
              We read every message ourselves and usually reply within a day. There&apos;s
              no cart and no checkout here, just a friendly chat to make sure your piece is
              exactly right.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-sm border border-border bg-card p-5 shadow-sm transition-colors hover:border-accent"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{label}</span>
                    <span className="text-sm text-muted-foreground">{value}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="rounded-sm border border-border bg-secondary/60 p-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Studio hours.</span> Messages
              are answered Monday through Saturday. Custom pieces are made slowly and with
              care, so timelines are shared personally when you reach out.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  )
}
