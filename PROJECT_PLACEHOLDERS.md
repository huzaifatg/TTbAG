# Project Placeholders — Replacement Checklist

This document lists every piece of temporary / placeholder content currently in the
project. **Nothing here has been changed** — this is a reference list to work through
when real branding, photography, and copy become available.

The site intentionally ships with AI-generated placeholder imagery so it looks polished
during demos. Replace items below with real assets when ready.

Legend: 🖼️ image · ✍️ copy · 🔗 contact/handle · ⚙️ config/metadata

---

## 1. Imagery (AI-generated placeholders)

All live images currently sit flat in `public/images/`. Each row lists the file, where it
appears, and the future home for the real asset (folders already created under `public/`).

### Hero
| File | Used in | Recommended replacement location |
| --- | --- | --- |
| 🖼️ `public/images/hero.png` | `components/home/hero.tsx` | `public/hero/` |

### Collection covers
| File | Used in | Recommended replacement location |
| --- | --- | --- |
| 🖼️ `public/images/collection-jewelry.png` | `lib/site.ts` → Collections; Home & Collections pages | `public/products/` (representative jewelry shot) |
| 🖼️ `public/images/collection-crochet.png` | `lib/site.ts` → Collections | `public/products/crochet/` |
| 🖼️ `public/images/collection-accessories.png` | `lib/site.ts` → Collections | `public/products/` |
| 🖼️ `public/images/collection-gifts.png` | `lib/site.ts` → Collections; `components/home/custom-teaser.tsx` | `public/branding/packaging/` or `public/products/` |

### Product photography
| File | Product (in `lib/site.ts`) | Recommended replacement location |
| --- | --- | --- |
| 🖼️ `public/images/product-beaded-bracelet.png` | Petal Beaded Bracelet | `public/products/bracelets/` |
| 🖼️ `public/images/product-crochet-bag.png` | Bloom Crochet Bag | `public/products/crochet/` |
| 🖼️ `public/images/product-pearl-necklace.png` | Pearl Whisper Necklace | `public/products/` (necklaces) |
| 🖼️ `public/images/product-bucket-hat.png` | Meadow Bucket Hat | `public/products/crochet/` |
| 🖼️ `public/images/product-phone-charm.png` | Little Charm Phone Beads | `public/products/phone-charms/` |
| 🖼️ `public/images/product-crochet-flower.png` | Rosebud Keychain | `public/products/keychains/` |

### Craft / story imagery
| File | Used in | Recommended replacement location |
| --- | --- | --- |
| 🖼️ `public/images/craft-hands.png` | `components/home/craftsmanship.tsx`, `app/our-story/page.tsx` | `public/branding/` (behind-the-scenes) |
| 🖼️ `public/images/craft-beads.png` | `components/home/craftsmanship.tsx`, `app/our-story/page.tsx`, `app/custom-orders/page.tsx` | `public/branding/` |
| 🖼️ `public/images/story-portrait.png` | `app/our-story/page.tsx` | `public/branding/` (maker portrait) |

### Instagram gallery
| File | Used in | Recommended replacement location |
| --- | --- | --- |
| 🖼️ `public/images/gallery-1.png` … `gallery-4.png` | `components/home/instagram-gallery.tsx` | Real lifestyle / IG photos (any folder) |

---

## 2. Favicons & app icons (⚙️ referenced but not yet added)

`app/layout.tsx` references icon files that **do not exist in the project yet**. They do
not affect the visible page layout, but they should be added before launch so browser tabs
and mobile bookmarks show the real brand mark.

| Referenced path | Purpose |
| --- | --- |
| ⚙️ `/icon-light-32x32.png` | Favicon (light color scheme) |
| ⚙️ `/icon-dark-32x32.png` | Favicon (dark color scheme) |
| ⚙️ `/icon.svg` | Scalable favicon |
| ⚙️ `/apple-icon.png` | Apple touch icon |

Add these to `public/` (or `app/`) and drop the master logo into `public/logo/`.

---

## 3. Contact details (🔗 in `lib/site.ts`)

| Value | Current | Status |
| --- | --- | --- |
| 🔗 `WHATSAPP_NUMBER` | `15551234567` | **Placeholder** — replace with the real WhatsApp number (digits only, international format) |
| 🔗 `INSTAGRAM_HANDLE` | `timelesstreasuresbyag` | Verify this is the final handle |
| 🔗 `CONTACT_EMAIL` | `timelesstreasuresbyag@gmail.com` | Verify this is the final address |

---

## 4. Catalog copy (✍️ in `lib/site.ts`)

Product names, descriptions, materials, and collection stories are illustrative starter
copy. Review and confirm the real catalog before launch.

- ✍️ **Products:** Petal Beaded Bracelet, Bloom Crochet Bag, Pearl Whisper Necklace,
  Meadow Bucket Hat, Little Charm Phone Beads, Rosebud Keychain — names, descriptions,
  and `materials` fields.
- ✍️ **Collections:** Jewelry, Crochet, Accessories, Gifts — taglines and stories.
- ✍️ **Testimonials / FAQ / Our Story copy:** review the text in
  `components/home/testimonials.tsx`, `components/home/faq.tsx`, and `app/our-story/page.tsx`
  to confirm it reflects the real brand voice and true details.

---

## 5. Fallback reference

- 🖼️ `components/product-card.tsx`, `components/home/instagram-gallery.tsx`,
  `components/home/featured-collections.tsx`, and `app/collections/page.tsx` fall back to
  `/placeholder.svg` if an image is missing. No `placeholder.svg` file exists, but the
  fallback is never hit today because every item has an image. Add a real
  `public/placeholder.svg` if you want a graceful fallback in the future.
