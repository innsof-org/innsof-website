# Innsof Website v2 — Rebuild & Redesign Plan

> **Goal:** Replace the current ASP.NET Core MVC marketing site (`C:\Users\walee\Documents\Innsof`, live at https://innsof.com) with a modern, fast, content-managed **Next.js** site, with a full visual redesign, while keeping every page's content, URL equity and SEO.
>
> **Prepared:** 21 Dec 2026 · **Updated:** 22 Dec 2026 (redesign direction) · **Status:** Design approved, build in progress

**Companion docs in this repo**

| File | What it holds |
|---|---|
| [`DESIGN.md`](DESIGN.md) | The design system: colours, type, components, page recipes, motion, Tailwind theme. **If this plan and `DESIGN.md` differ on design, `DESIGN.md` wins** |
| [`docs/design-preview/`](docs/design-preview/) | The current design as working pages: Home (English and Arabic) and Medcare (English). Open `home.html`. Earlier versions are in `docs/design-preview-v1` to `-v5` |
| [`docs/content/01-core-pages.md`](docs/content/01-core-pages.md) | Verbatim content inventory: global layout, Home, About, Team, Careers, Contact, Services, Profile, Auth, Privacy, plus backend behaviour |
| [`docs/content/02-products-part1.md`](docs/content/02-products-part1.md) | Products index, Pharma, Medcare, HRMS, E-commerce, POS, and the shared product template |
| [`docs/content/03-products-part2-modules-assets.md`](docs/content/03-products-part2-modules-assets.md) | EMR, Financials, RIS, LIMS, the four Module pages, and the full asset inventory |
| [`docs/screenshots/current-site/`](docs/screenshots/current-site/) | Full-page screenshots of the live site (16 desktop pages at 1440px, 3 mobile pages at 390px) |

---

## 1. Current site at a glance

| Item | Today |
|---|---|
| Tech | ASP.NET Core MVC (Razor), Bootstrap 5.2, Swiper 11, a little jQuery, IIS hosting |
| Content | All hard-coded in about 30 `.cshtml` views (13.6k lines). No CMS, no database |
| Pages | 25 routed pages: 9 products, 4 modules, plus core pages |
| Backend | Contact form only: SMTP email to info@ and sales@ with reCAPTCHA v2. The SMS (Ooredoo / ExpertTexting) and WhatsApp helpers exist but are never called |
| Blog | `/blog` returns a 404. The 8 articles live on LinkedIn Pulse and are linked from the Home page |
| Auth | Sign-in and Sign-up are UI mock-ups with no backend |
| Assets | 74 MB of images (many are multi-MB PNG/JPG files), a 171 MB `hms.mp4`, and 5 brochure PDFs |
| Analytics | Google Tag Manager `GTM-N7QV3X56` |

### Screenshots of the current site

| Page | Desktop | Mobile |
|---|---|---|
| Home | ![](docs/screenshots/current-site/01-home.jpg) | ![](docs/screenshots/current-site/01-home-mobile.jpg) |
| About | ![](docs/screenshots/current-site/02-about.jpg) | |
| Products index | ![](docs/screenshots/current-site/03-products.jpg) | |
| Pharma | ![](docs/screenshots/current-site/04-product-pharma.jpg) | ![](docs/screenshots/current-site/04-product-pharma-mobile.jpg) |
| Medcare | ![](docs/screenshots/current-site/05-product-medcare.jpg) | |
| HRMS | ![](docs/screenshots/current-site/06-product-hrms.jpg) | |
| E-commerce | ![](docs/screenshots/current-site/07-product-ecommerce.jpg) | |
| Retail POS | ![](docs/screenshots/current-site/08-product-pos.jpg) | |
| Doctor EMR | ![](docs/screenshots/current-site/09-product-emr.jpg) | |
| Financials | ![](docs/screenshots/current-site/10-product-financial.jpg) | |
| RIS | ![](docs/screenshots/current-site/11-product-rims.jpg) | |
| LIMS | ![](docs/screenshots/current-site/12-product-lims.jpg) | |
| Services | ![](docs/screenshots/current-site/13-services.jpg) | |
| Careers | ![](docs/screenshots/current-site/14-careers.jpg) | |
| Contact | ![](docs/screenshots/current-site/15-contact.jpg) | ![](docs/screenshots/current-site/15-contact-mobile.jpg) |
| Sign Up | ![](docs/screenshots/current-site/16-signup.jpg) | |

> The screenshots were captured from https://innsof.com on 21 Dec 2026 with headless Chrome. Some on-scroll animations appear half-faded.

---

## 2. Content carried over from the old app (summary)

The full verbatim copy is in `docs/content/`. This section is the migration checklist.

### 2.1 Global
- **Navigation:**
  - Home
  - About
  - Product (dropdown with 9 products)
  - Services
  - Careers
  - Contact
  - Blog
  - "Sign Up" button
- **Footer:**
  - Tagline
  - Social links: Facebook, Instagram, LinkedIn (fix the admin `/mycompany` URL) and YouTube
  - Company, Products and Services columns
  - Terms and Privacy
- **Offices** (currently copy-pasted into 4 views; becomes one shared component):

  | Country | Address | Phone |
  |---|---|---|
  | India (HQ) | 2420, Hilite Business Park, 4th Floor, Tower 2, Calicut, Kerala 673014 | +91 77364 43777 |
  | Qatar | PO Box 30442, Office 2, Bldg 28, St 840, Zone 24, Rawdhat Al Khail, Doha | +974 3332 4468 |
  | UAE | PO Box 331131, Sharjah | +971 50 972 7479 |
  | Kuwait | Office 6, Nader Al Dabbous Bldg, next to Center Point, Fahaheel | +965 5025 2575 |
  | Saudi Arabia | Jeddah | +966 59 088 4490 |

  All offices use info@innsof.com. *Confirm the exact phone numbers: the source formatting is inconsistent.*
- **Stats:** 20+ years · 1000+ happy users · 10+ products · 5+ countries.
  - The module pages also have a commented-out set: 24 hrs support · 12+ yrs · 100+ customers.
  - *Confirm the current figures.*
- **Testimonials (5 unique):**
  - Raf Healthcare (Pharma)
  - Wellcare Pharmacy Qatar (Pharma, 10+ yrs)
  - Oxotronix (ERP, medical equipment)
  - Allevia Clinic (Medcare)
  - Raf Pharmacy (Pharma)
  - *Today they are reused on unrelated products. In v2, map each one to the right product and get real logos and photos.*
- **Brochures:** `profile.pdf`, `pharma.pdf`, `medcare.pdf`, `hrms.pdf`, `lims.pdf`. There is also a YouTube company video, `8jCzuZhK4Dc`.

### 2.2 Pages

| Page | Old route | Key content to keep | Problems to fix |
|---|---|---|---|
| Home | `/` | 3 hero slides, product teaser (Pharma/Medcare), About + values (Innovation, Excellence, Expertise, Personalized, Ethics), Vision/Mission, "Cutting Edge" (6 pillars), 4 Specialties, testimonials, 4 services, stats, 6 ERP benefits, 8 blog cards, offices + CTA | "Gets Started" buttons link to `#`; there is a duplicate id; the blog cards link out to LinkedIn |
| About | `/aboutus` | Who we are, Vision/Mission, leadership (Anvar M K, Director & COO; Shamsudheen K, Project Manager) | The Chairman and CTO entries are commented out. *Ask whether they come back.* |
| Team | `/teampage` | 2 management bios plus a 17-person team carousel | The roster is probably stale and 2 entries use placeholder avatars; there is a dead inline form |
| Products index | `/product` | ERP group (Pharma, Medcare) and Other (HRMS, E-commerce, POS, EMR, Financials, RIS, LIMS) | The Pharma blurb describes e-commerce instead |
| Product × 9 | `/product/{pharma,medcare,hrms,ecommerce,pos,emr,financial,rims,lims}` | Hero (H1, tagline, intro), device screenshot, 6–8 module/feature cards, 4–6 FAQs, testimonial | Canonicals point to `/pharma` and similar, which 404. Pricing is lorem ipsum, so **do not migrate it**. Pharma and Medcare CTAs go to innsofpharma.com and innsofmedcare.com (check these are live) |
| Module × 4 | `/module/{asset,finance,inventory,procurement}-management` | Hero, icon feature grid (8/14/10/6 items), screenshot zig-zag, inventory diagram, "Request a Demo" CTA | No meta tags and no H1; not in the sitemap; Procurement icons 404 |
| Services | `/service` | 4 services (ERP Consulting, Web Apps, Mobile Apps, Data Analytics) plus a module link list | The service cards link to `#` and two card images are swapped |
| Careers | `/careers` | 4 openings (BDE, Support Engineer, SQL Dev, Flutter Dev), apply by mailto | Jobs are hard-coded, with no descriptions and no application form |
| Contact | `/contactus` | Offices, plus a form: first name, last name, email, mobile, company, subject (Enquiry/Demo/Queries/Suggestion/Concern/Others), message, captcha | Hidden SEO H1; HTML-injection risk in the email; no auto-reply |
| Profile | `/profile` | Brochure hub: PDF flipbooks (FlowPaper), downloads, video | Depends on third-party FlowPaper |
| Medcare video | `/medcare-video` | Single video page (QR-code landing) | 171 MB MP4 |
| Privacy | `/privacy` | — | ASP.NET template text. **Needs a real policy** |
| Sign in / up | `/signin`, `/signup` | — | Mock-ups with no backend |
| Service details | `/service/details` | Generic cloud-ERP article | Placeholder by "Mr. John Don". Convert it into a blog post |
| Blog | `/blog` | — | 404s today |

---

## 3. New information architecture

```
/                               Home
/about                          About, with a "Meet the team" section (no separate Team page)
/products                       Products overview
/products/[slug]                pharma · medcare · hrms · ecommerce · pos · emr · financials · ris · lims
/solutions/[slug]               asset-management · finance-management · inventory-management · procurement-management
/services                       Services overview
/services/[slug]                erp-consulting · web-applications · mobile-apps · data-analytics   (new detail pages)
/industries/[slug]              (optional, phase 2: pharmacies, clinics, labs, radiology, retail)
/customers                      Testimonials and case studies (new)
/blog, /blog/[slug]             On-site blog (migrate the 8 LinkedIn articles plus the cloud-ERP article)
/careers, /careers/[slug]       Job listings plus an application form with CV upload
/contact                        Contact form and offices
/demo                           "Request a demo" (replaces the "Sign Up" CTA)
/resources                      Brochures and videos (replaces /profile)
/privacy, /terms                Real legal pages
/ar/...                         Arabic (RTL) mirror of everything above (if approved)
```

### 3.1 Redirect map (301), to preserve SEO

| Old | New |
|---|---|
| `/aboutus` | `/about` |
| `/teampage` | `/about#team` |
| `/product` | `/products` |
| `/product/:slug` | `/products/:slug` (and `rims` → `ris`, `financial` → `financials`) |
| `/pharma`, `/medcare`, `/hrms`, `/ecommerce`, `/pos`, `/emr`, `/financial`, `/rims`, `/lims` (old canonicals) | `/products/:slug` |
| `/module/:slug` | `/solutions/:slug` |
| `/service` | `/services` |
| `/service/details` | `/blog/cloud-erp-benefits` |
| `/contactus` | `/contact` |
| `/signup`, `/signin`, `/logout` | `/demo` |
| `/profile` | `/resources` |
| `/medcare-video` | `/resources/medcare-video` (**keep it working**: printed QR codes may point at it) |
| `/index`, `/Home/*` | `/` |

These redirects live in `next.config.ts` under `redirects()`. A test asserts that every URL in the old `sitemap.xml` returns 200 or 301.

---

## 4. Suggested stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, React Server Components, Partial Prerendering, Cache Components) | 16.x is the Active LTS line. Pin the exact patch version from npm at scaffold time |
| UI runtime | **React 19** with the React Compiler | |
| Language | **TypeScript** (strict) | |
| Package manager | **pnpm** | |
| Styling | **Tailwind CSS v4.3** | CSS-first `@theme` tokens; logical properties (`ms-*`, `pe-*`) so RTL works |
| Components | **shadcn/ui** (Radix primitives) | Accordion (FAQ), NavigationMenu (mega menu), Sheet (mobile nav), Dialog, Form |
| Animation | **React Bits**, adapted in `src/components/react-bits/` | Reveals, lit cards, headline and counters, on CSS and the browser's own animations, with no animation library. See `DESIGN.md` section 8. Honour `prefers-reduced-motion` |
| Carousels | **Embla Carousel** (shadcn Carousel) | Replaces Swiper. The current design has no carousels, so install it only if a page needs one; never autoplay |
| Icons | **Lucide** plus the nine product icons, converted to React components with SVGR | Use the recoloured icons in `docs/design-preview/img/`, not the old ones |
| Fonts | `next/font`: **Onest**, plus **IBM Plex Sans Arabic** | Self-hosted, no layout shift |
| CMS | **Payload CMS 3** (runs inside the same Next.js app at `/admin`) | Open-source and self-hostable; the marketing team edits products, blog, jobs and testimonials without developers |
| Database | **PostgreSQL** (Neon/Supabase, or your own server) | Your team already runs Postgres |
| Media storage | Payload upload adapter to **Cloudflare R2** or S3 | |
| Video | **Mux**, Cloudflare Stream or YouTube | Do not ship the 171 MB MP4 from `/public` |
| i18n | **next-intl** (English + Arabic with RTL) | Payload localisation for CMS content |
| Forms | **Zod**, submitted through one **Server Action** (`src/actions/enquiry.ts`) | One Zod schema shared by client and server. React's own form state was enough, so no form library. The forms also work without JavaScript |
| Email | **Resend** | Plain text to the addresses in `ENQUIRIES_TO`. Sends nothing until the settings in `.env.example` are filled. The auto-reply to the visitor is not built |
| Spam / abuse | Hidden trap field, and five enquiries per visitor in ten minutes | Counted in the server's memory. Before launch: add **Cloudflare Turnstile** (needs an account), and a shared store if the host runs several servers |
| Lead storage | Form submissions saved in a Payload collection | Optionally push to a CRM or WhatsApp later |
| SEO | Metadata API, `sitemap.ts`, `robots.ts`, `next/og` dynamic OG images, JSON-LD (Organization, LocalBusiness ×5, Product/SoftwareApplication, FAQPage, JobPosting, BlogPosting, BreadcrumbList) | |
| Images | `next/image` (AVIF/WebP) | Re-export the 74 MB image set at about 1/10 the size |
| PDF viewer | `react-pdf`, or the browser's native viewer | Replaces FlowPaper |
| Analytics | GTM/GA4 (keep the container) + **Vercel Analytics / Speed Insights** or Plausible | Load it through `@next/third-parties` |
| Monitoring | **Sentry** | |
| Lint / format | **Biome** | |
| Testing | **Vitest** (unit), **Playwright** (end-to-end, visual and redirect tests), **axe** (accessibility) | |
| CI/CD | GitHub Actions: lint, typecheck, test, build, preview deploy | |
| Hosting | **Vercel**, or **Docker (`output: 'standalone'`) on your own VPS behind Cloudflare** | Decision needed (see §10) |

---

## 5. Project structure

```
innsof-website-v2/
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ (site)/
│  │  │  │  ├─ page.tsx                     # Home
│  │  │  │  ├─ about/
│  │  │  │  ├─ products/ · products/[slug]/
│  │  │  │  ├─ solutions/[slug]/
│  │  │  │  ├─ services/ · services/[slug]/
│  │  │  │  ├─ blog/ · blog/[slug]/
│  │  │  │  ├─ careers/ · careers/[slug]/
│  │  │  │  ├─ contact/ · demo/ · resources/
│  │  │  │  └─ privacy/ · terms/
│  │  │  └─ layout.tsx                      # html lang/dir, header, footer
│  │  ├─ (payload)/admin/...                # Payload admin
│  │  ├─ sitemap.ts · robots.ts · opengraph-image.tsx
│  ├─ components/
│  │  ├─ ui/                                # shadcn primitives
│  │  ├─ sections/                          # Hero, BackgroundThreads, SectionLinks, ProductTiles, StackedModules, PinnedVisit, Testimonial, FAQ, Offices, Closing ...
│  │  ├─ product-screens/                   # live HTML product screens (ProductScreen), used in heroes, tiles and panels
│  │  └─ layout/                            # Header, MegaMenu, MobileNav, Footer, LocaleSwitcher
│  ├─ collections/                          # Payload: Products, Modules, Services, Posts, Jobs, Testimonials, Team, Offices, Leads, Media, Pages
│  ├─ globals/                              # Payload: SiteSettings, Navigation, Footer, Stats
│  ├─ lib/                                  # email, ratelimit, seo/jsonld, utils
│  ├─ actions/                              # contact.ts, demo.ts, apply.ts (Server Actions)
│  ├─ i18n/                                 # next-intl config and messages/{en,ar}.json
│  └─ styles/globals.css                    # Tailwind v4 @theme tokens
├─ scripts/migrate/                         # one-off scripts that seed the CMS from docs/content and old wwwroot
├─ docs/                                    # this plan, content inventory, screenshots
├─ tests/                                   # Playwright: redirects, forms, a11y, visual
└─ payload.config.ts · next.config.ts · biome.json
```

### 5.1 Content model (Payload collections)

| Collection | Fields (main ones) |
|---|---|
| **Products** | slug, name, category (`erp` or `other`), icon, cardBlurb, hero {h1, tagline, intro, cta}, showcaseImage, showcaseText, features[] {title, subtitle, body, image}, faqs[] {q, a (rich text)}, testimonials (relation), brochure (PDF), externalUrl, seo |
| **Modules** (solutions) | slug, title, intro, illustration, iconFeatures[] {icon, title, body}, screens[] {image, title, subtitle, body}, diagram, ctaHeading, seo |
| **Services** | slug, title, summary, body, image, relatedModules, seo |
| **Testimonials** | client, logo, person, role, quote, rating, products (relation) |
| **Team** | name, role, photo, bio, group (`leadership` or `team`), order, visible |
| **Offices** | country, flag, address, mapUrl, phone (E.164), email, isHQ |
| **Posts** | title, slug, excerpt, cover, body (Lexical), author, category, publishedAt, originalUrl (LinkedIn) |
| **Jobs** | title, slug, location, type, experience, description, requirements, isOpen, postedAt |
| **Leads** | type (contact, demo or application), form data, CV upload, source page, UTM params, status |
| **Globals** | Navigation, Footer, Stats, SiteSettings (GTM id, socials, default SEO) |

One `ProductPage` template renders all 9 products from data, and one `ModulePage` template renders the 4 modules. This removes about 9,000 lines of copy-pasted Razor.

---

## 6. Redesign direction

**Brand inputs to keep:** the Innsof logo, its own blues, cyan and orange, and real product UI screens (decided 22 December 2026; the old purple and magenta are retired); `DESIGN.md` holds the exact palette and fonts.

**Direction** (changed 24 December 2026): Home presents the company, as the old site did: who Innsof is, its vision and mission, products and services, specialties and values, clients, leaders. Product, solution and service pages stay a product showcase: large, sharp product screens on white, with one field of curves in the logo's colours. `DESIGN.md` has the exact rules; this is the summary.

**Design principles**
1. **Company on Home, software on product pages.** Product screens carry the product pages. No stock photos, device frames or browser frames. The bright yellow benefits band goes.
2. **The logo's colours, gathered in one place.** Threads in blue and orange run behind the screens at the top, with light blue threads on dark blue at the close. Orange buttons mean "Request a demo" only. Pharma is deep blue and Medcare a lighter blue; the other products have no colour of their own.
3. **Let visitors try it.** In the products section of Home, adding a medicine in Medcare adds it to the Pharma bill and updates the total.
4. **Only real proof.** Real quotes matched to the right product, and confirmed numbers only. No count-ups.
5. **One clear conversion path.** "Request a demo" is the primary CTA in the header, heroes and closing section. "Talk to sales" (WhatsApp click-to-chat) is secondary.
6. **Bilingual-first.** Layouts use logical CSS so the Arabic RTL version mirrors correctly. Product screens stay in English.
7. **Motion with purpose.** Screens rise, stack or change as the visitor scrolls. No parallax, and nothing plays by itself.

**Key components** (specified in `DESIGN.md` section 5)
- Mega menu, with products grouped into "Healthcare ERP" (Pharma, Medcare, EMR, LIMS, RIS) and "Business suite" (HRMS, Financials, POS, E-commerce), plus Solutions
- Hero with the threads and product screens; on Home the two screens work together
- Product screens built as live HTML, so they stay sharp and adapt to phones
- Tiles for all nine products
- Stacked module panels on a dark section
- Pinned patient visit on the Medcare page
- FAQ accordion with FAQPage JSON-LD
- Offices list in the closing section, with addresses linked to Google Maps
- Testimonials, article cards, job cards with filters, multi-step demo form

**Status (22 December 2026)**
- The design is approved, and the Next.js build has started.
- Built: the app's foundation (design tokens, header, menus, footer, English and Arabic, redirects, tests, CI), Home, the Products page, all nine product pages, the four solutions, Services with its four pages, About, Customers, Contact, Request a demo, Careers with a page for each role, the Blog, and Resources with the Medcare visit, in both languages. Privacy and Terms are English drafts for the lawyer. The team is a section on About, with the names and photos of the old site; Innsof must confirm the list. On the live site, a client quote shows only after `approved` is set to true for that client in `src/content/clients.ts`; with none approved, the Customers page is hidden. Until launch, search engines are blocked and drafts and unconfirmed content show for review.
- Not built: all other pages, the CMS and the database. The CMS and hosting wait for decisions 1 and 2. The forms work but cannot send until someone chooses who receives enquiries and sets up the email service. shadcn/ui and Motion will be added when something needs them.
- Not designed as previews: all other pages. `DESIGN.md` section 6 has a recipe for each.
- Needed before launch: the product team's check of the redrawn screens (or real captures), a screen for low-stock alerts, a native speaker's review of the Arabic, and the open decisions below.

---

## 7. Content and SEO clean-up (fix during migration)

- [ ] Fix typos: "Gets Started" → "Get Started", "Lets Work Together" → "Let's Work Together", "What Our Clients Says", "All Right Reserved", "applicaation", "retailpos", "integratedthird-party", "Recommenced", "Calicut, kerala".
- [ ] Give every page exactly one visible H1. Drop the hidden H1 on Contact, the `meta keywords` tags, and the keyword-stuffed alt text.
- [ ] Rewrite page titles and descriptions consistently: `{Page} | Innsof — Healthcare ERP for Pharmacies & Clinics`.
- [ ] Make the canonical always the page's own new URL.
- [ ] Match each testimonial to its correct product. Write unique testimonial headings for non-healthcare products (HRMS, POS, E-commerce).
- [ ] Fix the Products index Pharma blurb, the swapped service images, and the RIS label/slug mismatch.
- [ ] Finish the footer product list: EMR, RIS and LIMS are missing.
- [ ] Have a lawyer finish the **Privacy policy** and **Terms** drafts in `src/content/policies.ts`, then translate them into Arabic and set `approved`. **Do not launch the forms before the privacy policy is approved.** The forms collect personal data, which matters for GCC and Indian DPDP rules.
- [ ] Migrate the 8 LinkedIn articles to on-site posts, keeping the LinkedIn link as "originally published on". Waiting for their text from Innsof; until then their cards lead to LinkedIn. Add each text as `body` in `src/content/articles.ts`.
- [x] Convert the cloud-ERP placeholder into a real post.
- [ ] Do **not** migrate: lorem-ipsum pricing (QAR 400/800/1200), lorem FAQs, the "Kadin Calzoni" testimonials, or the "Mr. John Don" article meta.
- [ ] Rename assets to kebab-case (no spaces or parentheses) and compress them. Move the videos out of `/images`.
- [ ] Normalise phone numbers to E.164 for `tel:` links, and link addresses to Google Maps.

---

## 8. Security and ops items

- **Credentials:** the old repo contains plaintext SMTP, SMS-gateway and reCAPTCHA credentials (`appsettings.json`, `HomeController.cs`). **Rotate all of them.** v2 keeps secrets only in environment variables (`.env.local`, and the host's secret store); none are committed.
- **Form safety:** server-side Zod validation, HTML-escaping in email templates (React Email), a Turnstile check, rate limiting per IP, and a honeypot field.
- **HTTP headers:** CSP, HSTS, `X-Frame-Options`/`frame-ancestors` and `Referrer-Policy` are set in `next.config.ts`. A new outside service must be added to the CSP there.
- **Server stops:** during one crowded local test run the server process ended without a message (Windows code 0xC0000409, cause unknown). It did not happen again in two more runs or under 19,000 requests. The host must restart the site by itself and report when it does.
- **Rate limit:** it trusts the first address in `x-forwarded-for`, which a visitor can fake unless the host overwrites that header. Check this once hosting is chosen; Turnstile covers the rest.
- **Admin access:** the Payload admin uses strong auth and role-based access (admin, editor), and can be restricted by IP or Cloudflare Access.
- **Backups:** daily Postgres dumps (extend the existing `backup_postgres.ps1` approach) and versioned R2 media.
- **Take `/videos/hms.mp4` off the live site.** The recording shows saved usernames, a "password found in a data breach" warning, autofill lists and a computer's file folder. The new site shows the same visit as five steps instead. Change the passwords of the accounts it shows, and record a new video with demo data in a clean browser.
- **Brochures:** update them. They give a different Qatar phone number from the website (+974 5005 6900, not +974 3332 4468), and the company profile says "over 20+ years", which is not confirmed.

---

## 9. Delivery phases

| Phase | Scope | Output |
|---|---|---|
| **0. Setup** (week 1) | Scaffold Next 16, TS, Tailwind 4, shadcn, Biome, Vitest/Playwright, CI, preview deploys; Payload + Postgres; next-intl skeleton | Running skeleton with `/admin` |
| **1. Design system** (weeks 1–2) | Turn the tokens in `DESIGN.md` and the two preview pages into React: Button, Header/MegaMenu, MobileNav, Footer, ProductScreen, BackgroundThreads, ProductTile and the page sections | Storybook-style `/dev/components` page, approved key screens |
| **2. Content model and migration** (week 2) | Payload collections and globals; `scripts/migrate` seeds products, modules, testimonials, team, offices, jobs and posts from `docs/content`; asset optimisation pipeline | CMS filled with all old content |
| **3. Core pages** (weeks 3–4) | Home, About, Team, Products index + `[slug]` template (×9), Solutions template (×4), Services | All marketing pages at parity with the old site |
| **4. Conversion and dynamic pages** (week 5) | Contact, Demo, Careers + apply (CV upload), Blog index/post, Resources (PDFs, video), Privacy, Terms; Resend emails; Leads collection | Working forms with notifications |
| **5. SEO, performance, a11y** (week 6) | Metadata, JSON-LD, sitemap/robots, OG images, 301 map and tests, Lighthouse ≥ 95, WCAG 2.2 AA (axe), GTM | Audit report |
| **6. Arabic / RTL** (week 7, if approved) | Arabic translations of UI strings and CMS content, RTL QA, `hreflang` | `/ar` live |
| **7. Launch** (week 8) | Content freeze, UAT, DNS cutover, Search Console sitemap submit, 404 monitoring, rotate old secrets, retire IIS | innsof.com on v2 |

**Acceptance criteria:**
- Every old URL resolves (200 or 301).
- All content in `docs/content` is either present or deliberately dropped (§7).
- Lighthouse scores are 95 or higher (Performance, Accessibility, Best Practices, SEO) on mobile.
- Forms deliver email and store the lead.
- The CMS editor can publish a blog post and a job without a developer.

---

## 10. Open decisions (need your input)

1. **Hosting:** Vercel, or your own VPS with Docker behind Cloudflare?
2. **CMS:** Payload (recommended: self-hosted, in the same app, Postgres) or Sanity (hosted SaaS)?
3. **Arabic/RTL:** at launch, or in phase 2?
4. **Sign Up:** do customers actually need accounts? *The recommendation is to replace it with "Request a demo".* Or should it link to the product apps (innsofpharma.com / innsofmedcare.com)?
5. **Leadership and team:** restore the Chairman (Ashraf K P) and CTO entries? Supply the current team roster and photos.
6. **Stats:** confirm 20+ years / 1000+ users. Products (9) and countries (5) are counted from the content; the old site said 10+ and 5+.
7. **Pricing:** show any pricing, or stay "contact for quote"?
8. **Client logos:** do you have permission to show client logos (Raf, Wellcare, Oxotronix, Allevia), and to name and quote Raf Healthcare and Allevia Clinic?
9. **Notifications:** keep email-only, or also send SMS/WhatsApp alerts for new leads (the old Ooredoo integration)?
10. **Design:** ~~approve the current preview so the Next.js build can start.~~ Approved on 22 December 2026.
11. **WhatsApp:** which number should "Talk to sales" open: one for everyone, or one per country?
12. **Product screens:** who will check the redrawn screens or supply real ones?
13. **Arabic review:** which native speaker will check the Arabic?
