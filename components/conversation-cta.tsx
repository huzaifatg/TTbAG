import { MessageCircle } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import { Reveal } from '@/components/reveal'
import { whatsappLink, instagramLink } from '@/lib/site'

type Props = {
  eyebrow?: string
  title?: string
  body?: string
  message?: string
}

export function ConversationCTA({
  eyebrow = 'Begin a conversation',
  title = 'Every treasure starts with a hello',
  body = 'Tell us what you have in mind, or simply say hi. We would love to help you find or create something that feels entirely yours.',
  message = 'Hi AG! I\u2019d love to start a conversation about your handmade pieces.',
}: Props) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center md:px-10 md:py-32">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent">
            {eyebrow}
          </p>
          <h2 className="mt-6 text-balance font-serif text-4xl font-light leading-[1.1] md:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-primary-foreground/70">
            {body}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              Message on WhatsApp
            </a>
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:border-primary-foreground/70"
            >
              <FaInstagram className="h-4 w-4" strokeWidth={1.8} />
              Visit our Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
