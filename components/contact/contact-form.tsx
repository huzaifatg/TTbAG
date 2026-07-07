'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/site'

const interests = [
  'A piece from the collections',
  'A custom order',
  'A gift',
  'Just saying hello',
]

export function ContactForm() {
  const [name, setName] = useState('')
  const [interest, setInterest] = useState(interests[0])
  const [message, setMessage] = useState('')

  const composed = [
    `Hi Timeless Treasures! My name is ${name || '...'}.`,
    `I'm reaching out about: ${interest}.`,
    message ? `\n${message}` : '',
  ]
    .filter(Boolean)
    .join(' ')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    window.open(whatsappLink(composed), '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Amara"
            className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="interest" className="text-sm font-medium text-foreground">
            What can we help with?
          </label>
          <select
            id="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-ring"
          >
            {interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-medium text-foreground">
            Your message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Tell us a little about what you have in mind..."
            className="resize-none rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-ring"
          />
        </div>

        <Button type="submit" size="lg" className="mt-1 gap-2">
          <MessageCircle className="size-4" />
          Send via WhatsApp
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          This opens WhatsApp with your message ready to send. Nothing is stored here.
        </p>
      </div>
    </form>
  )
}
