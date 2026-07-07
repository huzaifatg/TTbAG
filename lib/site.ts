// Central place for contact details and catalog content.
// Replace the phone number / handle with the real ones when ready.

export const WHATSAPP_NUMBER = '15551234567' // digits only, international format
export const INSTAGRAM_HANDLE = 'timelesstreasuresbyag'
export const CONTACT_EMAIL = 'hello@timelesstreasuresbyag.com'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const instagramLink = `https://instagram.com/${INSTAGRAM_HANDLE}`

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'Custom Orders', href: '/custom-orders' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Contact', href: '/contact' },
]

export type Product = {
  name: string
  description: string
  materials: string
  image: string
  collection: string
  customizable?: boolean
}

export const products: Product[] = [
  {
    name: 'Petal Beaded Bracelet',
    description:
      'A delicate strand of hand-strung glass and freshwater pearls, made to catch the light.',
    materials: 'Glass beads, freshwater pearls, elastic thread',
    image: '/images/product-beaded-bracelet.png',
    collection: 'Jewelry',
    customizable: true,
  },
  {
    name: 'Bloom Crochet Bag',
    description:
      'A soft, roomy tote crocheted flower by flower, ready for slow afternoons.',
    materials: 'Cotton yarn, cotton lining',
    image: '/images/product-crochet-bag.png',
    collection: 'Crochet',
    customizable: true,
  },
  {
    name: 'Pearl Whisper Necklace',
    description:
      'Tiny pearls and gold-tone beads gathered on a fine chain for everyday grace.',
    materials: 'Freshwater pearls, gold-plated beads',
    image: '/images/product-pearl-necklace.png',
    collection: 'Jewelry',
  },
  {
    name: 'Meadow Bucket Hat',
    description:
      'A cozy crochet hat in soft sage, worked in a gentle, breathable stitch.',
    materials: 'Merino blend yarn',
    image: '/images/product-bucket-hat.png',
    collection: 'Accessories',
    customizable: true,
  },
  {
    name: 'Little Charm Phone Beads',
    description:
      'A cheerful beaded phone strap to carry a little color wherever you go.',
    materials: 'Acrylic beads, nylon cord',
    image: '/images/product-phone-charm.png',
    collection: 'Accessories',
    customizable: true,
  },
  {
    name: 'Rosebud Keychain',
    description:
      'A tiny crochet flower that turns keys into a small, thoughtful keepsake.',
    materials: 'Cotton yarn, metal ring',
    image: '/images/product-crochet-flower.png',
    collection: 'Gifts',
    customizable: true,
  },
]

export type Collection = {
  slug: string
  title: string
  tagline: string
  story: string
  image: string
}

export const collections: Collection[] = [
  {
    slug: 'jewelry',
    title: 'Jewelry',
    tagline: 'Beaded, pearled, quietly luminous',
    story:
      'Each piece is strung by hand, one bead at a time, to feel personal from the very first wear.',
    image: '/images/collection-jewelry.png',
  },
  {
    slug: 'crochet',
    title: 'Crochet',
    tagline: 'Soft textures, made slowly',
    story:
      'Cozy bags and keepsakes crocheted stitch by stitch, each one carrying the warmth of the hands that made it.',
    image: '/images/collection-crochet.png',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    tagline: 'The little details you love',
    story:
      'Charms, clips, and hats that add a gentle note of color to the everyday moments.',
    image: '/images/collection-accessories.png',
  },
  {
    slug: 'gifts',
    title: 'Gifts',
    tagline: 'Thoughtful, from you to them',
    story:
      'Beautifully wrapped keepsakes made to celebrate the people who matter most.',
    image: '/images/collection-gifts.png',
  },
]
