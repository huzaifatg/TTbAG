# Launch Checklist — Timeless Treasures by AG

Practical tasks to complete before going live. See `PROJECT_PLACEHOLDERS.md` for exact
file paths of everything that needs replacing.

## Branding & icons
- [ ] Add the real logo to `public/logo/`
- [ ] Replace favicon — add `/icon-light-32x32.png`, `/icon-dark-32x32.png`, `/icon.svg` (referenced in `app/layout.tsx`)
- [ ] Add Apple touch icon `/apple-icon.png`

## Photography
- [ ] Replace hero photography (`public/images/hero.png` → `public/hero/`)
- [ ] Replace collection photography (4 collection covers)
- [ ] Replace product photography (6 product images → `public/products/*`)
- [ ] Replace Our Story / craft imagery (`story-portrait`, `craft-hands`, `craft-beads`)
- [ ] Replace Instagram gallery images (`gallery-1` … `gallery-4`)
- [ ] Add packaging photography (`public/branding/packaging/`)

## Content
- [ ] Replace placeholder product names, descriptions, and materials in `lib/site.ts`
- [ ] Confirm collection taglines and stories in `lib/site.ts`
- [ ] Review testimonials, FAQ, and Our Story copy for accuracy

## Contact details (`lib/site.ts`)
- [ ] Verify / replace WhatsApp number (`WHATSAPP_NUMBER`)
- [ ] Verify Instagram handle (`INSTAGRAM_HANDLE`)
- [ ] Verify email address (`CONTACT_EMAIL`)
- [ ] Click through the floating WhatsApp button, contact form, and footer links to confirm they open correctly

## Responsive QA
- [ ] Test on desktop
- [ ] Test on tablet
- [ ] Test on mobile

## Technical
- [ ] Optimize / compress all real images before upload
- [ ] Run a production build (`pnpm build`) and confirm no errors
- [ ] Deploy to Vercel
- [ ] Connect the custom domain
- [ ] Final QA pass on the live site (links, images, forms, metadata, social preview)
