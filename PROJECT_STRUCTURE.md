# Project Structure — Timeless Treasures by AG

A concise map of the codebase for future maintenance. This is a **Next.js (App Router)**
marketing site with no cart/checkout — every call to action leads to a conversation
(WhatsApp / Instagram / email).

## Architecture at a glance

- **Framework:** Next.js App Router + React, TypeScript.
- **Styling:** Tailwind CSS v4 with design tokens defined in `app/globals.css`
  (`@theme`). Warm ivory / cream / champagne-gold palette, serif headings
  (Cormorant Garamond) + sans body (Nunito Sans), configured in `app/layout.tsx`.
- **Content model:** Centralized in `lib/site.ts` (contact details, nav, products,
  collections). Pages and components read from there.
- **Motion:** Subtle scroll reveal via `components/reveal.tsx`.

## Folder guide

```
app/                     App Router routes (one folder per page)
  layout.tsx             Root layout: fonts, metadata, favicons, header/footer/WhatsApp shell
  page.tsx               Home page (composes components/home/*)
  globals.css            Design tokens, fonts, base styles, reveal animation
  collections/page.tsx   Collections page
  custom-orders/page.tsx Custom Orders page
  our-story/page.tsx     Our Story page
  contact/page.tsx       Contact page

components/              Reusable UI
  site-header.tsx        Global nav
  site-footer.tsx        Global footer
  whatsapp-float.tsx     Floating WhatsApp button
  page-hero.tsx          Shared sub-page hero (props: title, intro, ...)
  product-card.tsx       Product card
  conversation-cta.tsx   Shared "start a conversation" CTA band
  reveal.tsx             Scroll-reveal wrapper
  contact/               Contact-specific components (contact-form.tsx)
  home/                  Home-page sections (hero, featured-collections, best-sellers,
                         craftsmanship, custom-teaser, instagram-gallery, testimonials, faq,
                         why-handmade)
  ui/                    shadcn/ui primitives (button, etc.)

lib/
  site.ts                *** Single source of truth *** for contact info + catalog content
  utils.ts               cn() class-name helper

public/                  Static assets served at the site root
  images/                CURRENT AI-generated placeholder imagery (live on the site today)
  logo/                  → real brand logo (empty, ready)
  hero/                  → real hero photography (empty, ready)
  products/              → real product photography, by category (empty, ready)
    bracelets/ earrings/ phone-charms/ bag-charms/ keychains/ bookmarks/ crochet/
  branding/              → real branding assets (empty, ready)
    stickers/ thank-you-card/ packaging/
```

## Where things belong

| Need | Location |
| --- | --- |
| Brand logo | `public/logo/` |
| Favicons / app icons | `public/` (paths referenced in `app/layout.tsx`) |
| Hero photography | `public/hero/` |
| Product photography | `public/products/<category>/` |
| Branding (stickers, cards, packaging) | `public/branding/<type>/` |
| Contact info (WhatsApp / Instagram / email) | `lib/site.ts` |
| Global config (nav, products, collections) | `lib/site.ts` |
| Design tokens / colors / fonts | `app/globals.css` + `app/layout.tsx` |

## Adding a future collection

1. Add real photography to the relevant `public/products/<category>/` folder.
2. Add a `Collection` entry (and any `Product` entries) to `lib/site.ts`, pointing `image`
   to the new asset paths.
3. The Collections and Home pages render from that data automatically — no layout changes
   needed.

## Note on current imagery

The site currently displays AI-generated placeholders from `public/images/`. They are
intentional and provide a complete, polished preview during demos. The empty folders above
exist so real product photography can be added later **without another structural refactor** —
see `PROJECT_PLACEHOLDERS.md` and `LAUNCH_CHECKLIST.md` for the replacement plan.
