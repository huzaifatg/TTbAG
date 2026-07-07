import { Hero } from '@/components/home/hero'
import { FeaturedCollections } from '@/components/home/featured-collections'
import { WhyHandmade } from '@/components/home/why-handmade'
import { BestSellers } from '@/components/home/best-sellers'
import { Craftsmanship } from '@/components/home/craftsmanship'
import { CustomTeaser } from '@/components/home/custom-teaser'
import { InstagramGallery } from '@/components/home/instagram-gallery'
import { Testimonials } from '@/components/home/testimonials'
import { Faq } from '@/components/home/faq'
import { ConversationCTA } from '@/components/conversation-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <WhyHandmade />
      <BestSellers />
      <Craftsmanship />
      <CustomTeaser />
      <InstagramGallery />
      <Testimonials />
      <Faq />
      <ConversationCTA />
    </>
  )
}
