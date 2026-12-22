# Innsof v2 design system: Quiet

Read this before any UI work. It overrides every design skill. Change it on purpose; do not work around it.
Sources: `plan.md`, `docs/content/`, old `wwwroot` logo. Copy marked **TO CONFIRM** is not approved.

Reference build: `docs/design-preview/` (home, Medcare). Where a size is unclear, match it. The earlier system is in `docs/design-preview-v3/DESIGN.v3.md`.

**Idea:** one large photograph, one line of type exactly as wide, and almost nothing else. The software appears as real screens, one at a time.
**Kept from the old brand:** the logo only. Product purple, magenta and the orange button are retired on the website.
**Actions:** primary "Request a demo", secondary "Talk to sales" (WhatsApp). Same words everywhere.

## 1. Principles

1. **One thing per screen.** Do: one picture or one statement, then space. Don't: put a second idea beside it, or pass about 80 visible words.
2. **Colour comes from the photographs.** Do: warm white ground, near-black text, one teal button. Don't: use teal for headings, icons or decoration, or add a coloured band.
3. **Size, not weight.** Do: set headings large at weight 400. Don't: use bold headings, tracked capitals or labels above headings.
4. **Lines before boxes.** Separate with space, then a 1px line. Don't: use cards, card shadows or icon tiles.
5. **Real people, real screens.** Do: show hands, places and readable screen crops. Don't: use handshakes, laptops, posed smiles or a photo as proof of a client.
6. **State facts.** Do: "Track batches and expiry dates". Don't: "seamless", "cutting-edge", or any number, client, quote or price not in `docs/content/`.
7. **Both directions from day one.** Do: logical properties (`ms-4`, `text-start`). Don't: `ml-4`, `text-left`.
8. **The visitor moves things.** Don't: autoplay carousels or fade the hero in.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `background` | `#FBFAF6` | page, header, footer |
| `muted` | `#E7E4DF` | the one grey band behind the matched rows; disabled fill |
| `foreground` | `#13110F` | headings and text |
| `muted-foreground` | `#5E5A53` | second lines, captions, field and secondary button borders |
| `border` | `#E0DCD4` | 1px dividers only |
| `primary` | `#035F5C` | the filled button; the marker drawn on a screen |
| `primary-hover` | `#002B2B` | filled button hover and pressed |
| `ring` | `#007974` | focus outline |
| `destructive` / `success` | `#A32A20` / `#1A6B3C` | form messages only |

At most one grey band per page. No dark sections. Products have no colour of their own: they are told apart by name.

### Contrast (computed; ratios are rounded down)

| Pair | Values | Ratio | Needs |
|---|---|---|---|
| `foreground` on `background` | `#13110F` / `#FBFAF6` | 18.03 | 4.5 |
| `foreground` on `muted` | `#13110F` / `#E7E4DF` | 14.85 | 4.5 |
| `muted-foreground` on `background` | `#5E5A53` / `#FBFAF6` | 6.56 | 4.5 |
| `muted-foreground` on `muted` | `#5E5A53` / `#E7E4DF` | 5.40 | 4.5 |
| `primary-foreground` on `primary` | `#FAF8F4` / `#035F5C` | 7.08 | 4.5 |
| `primary-foreground` on `primary-hover` | `#FAF8F4` / `#002B2B` | 14.34 | 4.5 |
| `primary` fill on `background` | `#035F5C` / `#FBFAF6` | 7.19 | 3 |
| `primary` marker on a white screen | `#035F5C` / `#FFFFFF` | 7.51 | 3 |
| `input` border on `background` | `#5E5A53` / `#FBFAF6` | 6.56 | 3 |
| `ring` on `background` | `#007974` / `#FBFAF6` | 5.04 | 3 |
| `ring` on `muted` | `#007974` / `#E7E4DF` | 4.15 | 3 |
| `destructive` on `background` | `#A32A20` / `#FBFAF6` | 6.91 | 4.5 |
| `success` on `background` | `#1A6B3C` / `#FBFAF6` | 6.25 | 4.5 |

## 3. Typography

**Instrument Sans** for headings (400 only), **Figtree** for text (400, 500), **IBM Plex Sans Arabic** for both in Arabic (400, 500). Self-hosted with `next/font`, `display: swap`. No italics.

| Role | 390px | 1440px | Weight | Latin line height / tracking | Arabic line height |
|---|---|---|---|---|---|
| `fit` (home h1) | 44px | 81px, 6.15% of the column | 400 | 1.12 / -0.035em | 1.3 |
| `display` (closing h2) | 44px | 84px | 400 | 1.05 / -0.035em | 1.35 |
| `display-s` (quotes) | 28px | 60px | 400 | 1.14 / -0.035em | 1.35 |
| `h1` (inner pages) | 44px | 72px | 400 | 1.05 / -0.035em | 1.35 |
| `h2` | 32px | 52px | 400 | 1.05 / -0.035em | 1.35 |
| `name` (product index) | 28px | 48px | 400 | 1.1 / -0.035em | 1.45 |
| `h3` | 20px | 25px | 400 | 1.2 / -0.035em | 1.45 |
| `lead` | 18px | 21px | 400 | 1.45 / 0 | 1.75 |
| `body`, nav | 16px | 16px | 400 | 1.55 / 0 | 1.75 |
| `label`, buttons | 16px | 16px | 500 | 1.2 / 0 | 1.6 |
| `small` (legal, credits) | 14px | 14px | 400 | 1.55 / 0 | 1.75 |

- **Arabic: `letter-spacing: 0` at every size.** Tracking breaks the joins between letters.
- `fit` is set in container units so the line is as wide as the photograph from 768px up. **New words need a new number:** measure it, English 6.15cqi, Arabic 8.5cqi. Below 768 it wraps at `display` size.
- Measures: h2 30ch, quotes 26ch, lead 52ch, body 62ch. `balance` on headings, `pretty` on paragraphs.
- Sentence case everywhere. Curly quotes, `…` for ellipsis. Phone numbers use `tabular-nums`.

## 4. Space, grid, shape

- **Base unit 4px.** Use 4, 8, 12, 16, 24, 40, 64, 96, 144.
- **Between sections:** 144px at 1440, 72px at 390; 176px / 96px around quotes and the close. Heading to content 64px.
- **Container:** 1312px content width, centred. Gutters 64px (960+), 24px (640 to 959), 16px below.
- **Grid:** 12 columns, 32px gap (16px below 640). Image tracks use `minmax(0, 1fr)`.
- **Breakpoints:** 1024 desktop nav, 960 two columns, 768 hero on one line.
- **Radius:** photographs 20px, screens and fields 6px, buttons full pill.
- **Borders:** 1px `border`; markers 2px `primary`. **Shadows:** none; a screen gets a 1px outline.

## 5. Components

Shared states unless a row says otherwise:
- **Focus:** 2px `ring` outline, 2px offset, appears instantly.
- **Disabled:** 50% opacity, native `disabled` attribute.
- **Loading:** a `muted` block at the final size, no shimmer. Text ends in `…`.
- **Error:** `destructive` text plus a 20px Lucide `circle-alert` icon.
- **Hover:** only inside `@media (hover: hover) and (pointer: fine)`. Text links underline; nothing lifts or grows.

### Button
| Variant | Rest | Hover | Pressed |
|---|---|---|---|
| Primary | `primary` fill, light text | `primary-hover` | moves down 1px |
| Secondary | no fill, 1px `muted-foreground` border, dark text | `muted` fill | moves down 1px |

52px tall, 24px side padding; 44px in the header. One primary per screen height; the header button is secondary. Loading: width locked, 16px spinner, "Sending…", `aria-busy`. "Talk to sales" opens `wa.me` in a new tab. Number **TO CONFIRM**.

### Header
Page colour, no line, sticky, 80px (72px on phones). Logo at the start (123px, 104px on phones); Products, Services, Company, Blog, language and "Request a demo" at the end. Under 1024: logo, "Request a demo", menu button (44x44). Under 360 the header button is hidden; the hero has it.

### MegaMenu
Opens on click, Enter or Space. Full width, page colour, one line below. Three columns: **Healthcare ERP**, **Business suite**, **Solutions**. Item: name at 20px, one grey line, min height 56px. No icons. Escape closes and returns focus; outside click closes.

### MobileNav (under 1024)
Full-screen sheet in the page colour. Rows 52px, names at 25px. Products (open) and Solutions fold; then Services, Company, Blog. Language link last. Both actions stay pinned at the bottom, padded by `env(safe-area-inset-bottom)`. Focus is trapped, the page behind is `inert`.

### Footer
Large logo (300px) on columns 1-5; four rows of links on 6-12, group name then links, 44px high. Then © line and photo credits.

### Hero
- **Home:** photograph across the container, the h1 below it at exactly the same width, then one sentence at the start and two actions at the end. Photo height `clamp(300px, 100svh - 356px, 600px)`. All visible at 1280x800.
- **Product:** text on columns 1-5, a photograph from column 6 to the edge of the window. Page links (Overview, Modules, Clients, Questions) sit under the actions.
- **Other pages:** h1 and one sentence, no picture.
- The h1 has at most 7 words. The image is the LCP: `priority`, width and height set. At 390 the home photo is 5:4 and comes first; on product pages the text comes first.

### ProductIndex
Every product as one ruled row: name at `name` size on columns 1-7, one line on 8-12. The whole row is the link. Hover: name turns `primary`. At 390 the line sits under the name.

### ScreenPair
Two product names on columns 1-4, each with its screen cropped to the header and the matching row on 5-12, one above the other on the grey band. The row is marked on both. Use only when the item is identical on both screens. Heading says what happened. At 390 the name sits above its screen, with a tighter crop. Empty: leave the section out.

### PhotoRows
Portrait photograph 4:5 on columns 1-5, heading and four ruled rows on 7-12. Stacks at 960.

### PinnedVisit
Medcare's five steps: Patient portal, Reception and billing, OP consultation, Lab and radiology, Pharmacy. Steps scroll on columns 1-4; the screen stays pinned and centred on 5-12 and changes at the middle of the window. The current step is dark, the rest grey. Below 960 nothing is pinned: each step carries its own screen at 3:2. Without JavaScript the first screen shows.

### FAQ
`details` rows with 1px lines, plus that becomes minus, more than one can be open, first open on load. Heading on 1-4, rows on 5-12.

### Offices
Ruled rows: country, phone (`tel:` in E.164), address. One shared email beside the heading. Missing field: leave it blank. Numbers **TO CONFIRM**.

### Closing
`display` h2, one sentence, both actions, then a full-width photograph whose sky fades into the page. Text sits above the skyline, never over buildings.

### Testimonial
Real quote only, max 45 words, `display-s`, 26ch, name and product under it. No card, photo or stars. Two stats may stand at the far end. Empty: hide the section.

### ArticleRow
Title and date on a ruled row, whole row linked. No covers in lists. Empty: "No articles yet. See our products."

### JobCard
A full-width row, 1px `line` between rows, min height 88px: title, location, type, experience, "View role". Hover underlines the title. Closed job: "Closed" label, still readable, no apply button. Empty: "No open roles right now. Send your CV and we'll keep it on file." (**TO CONFIRM** that HR agrees.) Load error: "Roles didn't load. Refresh the page or email info@innsof.com."

### DemoForm
- Step 1: business type, products of interest, number of branches. Step 2: name, work email, mobile, company, country, message (optional). Progress reads "Step 1 of 2".
- Fields 48px tall, 16px text, visible label above, 6px radius, hint below. Focus: 2px `ring` outline. Error: 1px `destructive` border, icon and message below the field.
- `autocomplete`, `type`, `inputmode` and `name` on every field. Mobile accepts spaces and `+`. Country is a native `<select>` with set text and background colours.
- Submit stays enabled until the request starts. On failure focus the first bad field and keep all input. Server error: "Your request wasn't sent. Try again, or message us on WhatsApp."
- Success replaces the form with an h2, what happens next, and "Talk to sales"; focus moves to that h2. Response time **TO CONFIRM**. Warn before leaving with unsaved input.
- Contact and job application forms use the same parts. CV upload: PDF or DOCX, 5MB max, shows file name, size and "Remove".

## 6. Page recipes

Same order at both sizes. Never two photograph sections in a row.

**Home:** 1 Hero, 2 ProductIndex, 3 ScreenPair on grey, 4 PhotoRows (Pharma), 5 Testimonial (Raf Healthcare) with two stats, 6 Services (2 x 2, no lines, names at `name` size), 7 Articles, 8 Offices, 9 Closing.

**Product** (all 9): 1 Hero with photograph, 2 PinnedVisit (Medcare) or PhotoRows, 3 More modules (2 across, no lines), 4 Testimonial if matched, 5 FAQ, 6 Offices, 7 Closing with brochure link. No photograph yet: use the hero without one.

**Solution:** 1 Hero, 2 features as ruled rows, 3 one screen at container width, 4 products that include it, 5 Closing.

**Service:** 1 Hero, 2 what we do (2 across), 3 related solutions as rows, 4 Testimonial if matched, 5 Closing. Overview page: hero then four rows linking to each service.

**Blog post:** 1 title, date, author, 2 cover 16:9, 3 article 68ch at 18px, 4 "First published on LinkedIn" link where true, 5 two related posts, 6 Closing.

**Careers:** 1 Hero, 2 open roles as JobCards, 3 how we hire (**TO CONFIRM**, omit until supplied), 4 "Send your CV". Role page: title, facts row, description (68ch), application form.

**Contact:** 1 h1 and one line, 2 form (1-7) beside WhatsApp, email and phone (9-12), 3 Offices. 390: WhatsApp and phone come before the form.

**Demo:** 1 h1 and one line, 2 DemoForm (1-7) beside one real screen (8-12). Header shows only logo and language. 390: form first, screen hidden.

**Other page types in plan.md §3**
| Page | Sections |
|---|---|
| About | hero, who we are, vision and mission, five values as rows, leadership, offices, closing call |
| Team | h1, leadership with bios, team grid (4 across, 2 at 390), closing call |
| Products index | h1, the ProductIndex, six ERP benefits as a list, closing call |
| Industries (phase 2) | Product recipe |
| Customers | h1, testimonials as full-width rows, closing call |
| Blog index | h1, articles as rows, 12 per page with numbered links |
| Resources | h1, brochures as rows (name, PDF, size, "Download"), videos with captions and transcript |
| Medcare video | h1, player, transcript, "Request a demo"; must keep the old QR-code URL working |
| Privacy, Terms | h1, updated date, contents list, 68ch text |
| 404 and error | what happened, link to products, "Talk to sales" |
| `/ar/...` | same recipes under §9 rules |

## 7. Imagery

- **Photographs** carry the page. Subjects: hands at work, a counter, a treatment room, the cities we work in. Calm, soft light, few colours, space around the subject. At least 2400px wide, AVIF or WebP through `next/image`.
- **Treatment:** `saturate(0.7) brightness(1.1) sepia(0.08)` on every photograph, so mixed sources look like one set. Never on product screens.
- **Stand-ins:** the preview uses four openly licensed Wikimedia Commons photographs, credited in the footer. Keep the credit while a photo is in use. One is CC BY-SA 4.0 (the pharmacist): check that licence before launch, or replace it.
- **Screens:** real product only, exported at 2400px or wider, demo data. **Crop out** client and branch names, suppliers, cost prices, patient contact details and staff names. Text must render at 11px or larger; use a tighter crop at 390.
- **Frame:** none. No device, browser bar or shadow. The only thing drawn on a screen is the marker.
- **Icons:** Lucide, 1.5px stroke, 20px, only for menu, close, chevron, plus and form messages.
- **Missing image:** a `muted` block at the same ratio. Never a broken image.
- **Alt text:** say what is shown. Decorative images take `alt=""`.

## 8. Motion

Almost none. No scroll reveals, count-ups, parallax or Lenis. The hero is complete in the first paint. Keyboard actions are instant. Only `transform` and `opacity` move, plus colour. Never `ease-in`.

| Element (term) | Trigger | Property and distance | Duration | Easing | Reduced motion |
|---|---|---|---|---|---|
| Pinned screen (crossfade) | step reaches the middle of the window | opacity 0 to 1, no movement | 420ms | `ease-in-out` | instant |
| Step heading (colour change) | same | grey to dark | 420ms | `ease-out` | instant |
| Button (press feedback) | pointer down | translateY 1px | 120ms | `ease-out` | colour only |
| Button, product name (hover) | hover | colour, background | 220ms | `ease-out` | instant |
| Mobile nav open (slide in) | tap | translateX 100% to 0 | 300ms | `ease-drawer` | none |
| Mobile nav close | tap | translateX to 100% | 220ms | `ease-drawer` | none |
| Field error (fade in) | failed submit or blur | opacity 0 to 1, space reserved, no shake | 150ms | `ease-out` | same |
| Form spinner (loop) | after 200ms of waiting | rotate 360deg | 700ms per turn | linear | static icon and "Sending…" |
| Demo step change (direction-aware) | "Next" or "Back" click | opacity, translateX 8px | 200ms | `ease-out` | opacity 120ms |

The mega menu and FAQ open instantly. The preview shows the mobile nav without its slide.

## 9. RTL and Arabic

Set `lang="ar" dir="rtl"` on `<html>`. Build with logical properties so one component serves both.

| Mirrors | Does not mirror |
|---|---|
| Layout, columns, text alignment, header order | Logo, product screenshots, photos, video |
| Arrows, chevrons, "Next" and "Previous" icons | Checks, plus and minus, phone, WhatsApp, play, clocks |
| Breadcrumbs, progress | Charts and numbers inside screens |
| Sheet side, tab order, swipe direction | Media player timeline |
| Pinned visit (text and screen swap sides) | The order of what a screenshot shows |

- **Mixed text:** wrap Latin names, emails and codes in `<bdi>`. Brand names stay Latin with `translate="no"`: "Innsof Pharma", "Medcare".
- **Phone numbers, emails, URLs:** `dir="ltr"` inside `<bdi>`, aligned to the start. Email, phone and URL inputs are `dir="ltr"`; name and message inputs use `dir="auto"`.
- **Numbers:** Western digits (0-9) in both languages, with `Intl.NumberFormat('ar-QA-u-nu-latn')`. "20+" is wrapped in `<bdi dir="ltr">`. Dates: `Intl.DateTimeFormat('ar-QA-u-nu-latn', { timeZone: 'Asia/Qatar' })`, so server and browser agree. Digit style **TO CONFIRM** with Arabic readers.
- **Punctuation:** Arabic comma `،`, semicolon `؛`, question mark `؟`, quotes `«…»`.
- **Untranslated text** (article titles, quotes): wrap in `<bdi lang="en">` so its punctuation stays in place; it still aligns to the page start.
- **Language choice:** from the URL, then `Accept-Language`. Never from IP address. Always show the switch.
- **Length:** allow 30% longer text; no fixed-width buttons.
- **Screenshots:** use Arabic product screens if the product has them (**TO CONFIRM**), else English with an Arabic caption.

**Animations that flip:** mobile nav slide, demo step change. Multiply X by -1 for RTL. **Do not flip:** anything vertical, scale, opacity.

## 10. Accessibility and UX

Target **WCAG 2.2 AA**.

**Structure**
- One h1; heading levels never skip. "Skip to main content" is the first focusable item. Landmarks: header, nav, main, footer.
- Links navigate, buttons act. No click handlers on `div`. Icon-only buttons have `aria-label`; decorative icons have `aria-hidden="true"`.
- Preload the two font files used above the fold. Every image has width, height and alt. Below the first screen: `loading="lazy"`.

**Keyboard and focus**
- Everything works by keyboard. Focus follows visual order. `:focus-visible` ring from §5; never remove an outline without it.
- `scroll-padding-top: 96px`, so the sticky header never hides the focused item.
- Escape closes menus and sheets and returns focus to the trigger. Tabs, where a page has them, use arrow keys, Home and End.

**Touch and phones (390px)**
- Targets 44x44px or more, 8px apart. Text links inside a paragraph are exempt.
- Fields are 16px text, so iOS doesn't zoom. Never `maximum-scale=1` or `user-scalable=no`.
- `viewport-fit=cover`; pad pinned bars with `env(safe-area-inset-*, 0px)`. `100svh` for heroes, `100dvh` for sheets, never `100vh`.
- `touch-action: manipulation` on controls. `-webkit-tap-highlight-color: transparent` with a pressed state on every control.
- `user-select: none` on controls only. Addresses, phones and prices stay selectable.
- `overscroll-behavior: contain` in sheets. On `<html>`, `none` only under `(pointer: fine)`, so phones keep pull-to-refresh.
- Hover never hides content or an action. `theme-color` is `#FBFAF6`; `color-scheme: light`.
- No sideways page scroll at 320px or at 400% zoom.

**Forms**
- Every field has a visible label. Placeholders are examples ending in `…`, never the label.
- Check on blur after the first submit. Errors say the fix: "Enter an email like name@company.com". Link them with `aria-describedby` and `aria-invalid`.
- Status messages use `aria-live="polite"`. Paste always works. `spellcheck="false"` on email. Mark optional fields, not required ones.
- Consent checkbox: label and box are one target, unticked by default.
- Spam check is Turnstile in managed mode; no puzzle as the only route. Always show the WhatsApp alternative.

**Content**
- Filters, form steps and open FAQs are in the URL. Long names wrap (`overflow-wrap: anywhere`), flex children have `min-width: 0`.
- Empty lists show a sentence and one next action. Errors say what happened and what to do.
- Video has captions, a transcript and no autoplay. Nothing flashes.

## 11. Tailwind v4 theme

Font variables come from `next/font` on `<html>`: `--font-instrument`, `--font-figtree`, `--font-plex-arabic`.

```css
@import "tailwindcss";

@theme {
  --color-background: #FBFAF6; --color-foreground: #13110F;
  --color-muted: #E7E4DF; --color-muted-foreground: #5E5A53;
  --color-card: #FBFAF6; --color-card-foreground: #13110F;
  --color-popover: #FBFAF6; --color-popover-foreground: #13110F;
  --color-primary: #035F5C; --color-primary-hover: #002B2B; --color-primary-foreground: #FAF8F4;
  --color-secondary: #FBFAF6; --color-secondary-foreground: #13110F;
  --color-accent: #E7E4DF; --color-accent-foreground: #13110F;
  --color-border: #E0DCD4; --color-input: #5E5A53; --color-ring: #007974;
  --color-destructive: #A32A20; --color-success: #1A6B3C;

  --text-display: clamp(2.75rem, 5vw + 1rem, 5.25rem); --text-display--line-height: 1.05; --text-display--letter-spacing: -0.035em; --text-display--font-weight: 400;
  --text-display-s: clamp(1.75rem, 4vw + 0.5rem, 3.75rem); --text-display-s--line-height: 1.14; --text-display-s--letter-spacing: -0.035em; --text-display-s--font-weight: 400;
  --text-h1: clamp(2.75rem, 5vw, 4.5rem); --text-h1--line-height: 1.05; --text-h1--letter-spacing: -0.035em; --text-h1--font-weight: 400;
  --text-h2: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-h2--line-height: 1.05; --text-h2--letter-spacing: -0.035em; --text-h2--font-weight: 400;
  --text-name: clamp(1.75rem, 3.4vw, 3rem); --text-name--line-height: 1.1; --text-name--letter-spacing: -0.035em;
  --text-h3: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-h3--line-height: 1.2; --text-h3--letter-spacing: -0.035em; --text-h3--font-weight: 400;
  --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem); --text-lead--line-height: 1.45;
  --text-body: 1rem; --text-body--line-height: 1.55;
  --text-article: 1.125rem; --text-article--line-height: 1.7;
  --text-label: 1rem; --text-label--line-height: 1.2; --text-label--font-weight: 500;
  --text-small: 0.875rem; --text-small--line-height: 1.55;

  --spacing: 0.25rem;
  --spacing-section: clamp(4.5rem, 10vw, 9rem);
  --spacing-section-l: clamp(6rem, 12.2vw, 11rem);
  --container-page: 90rem; /* includes 64px gutters: 1312px of content */
  --radius-screen: 6px; --radius-photo: 20px;

  --ease-in: initial; /* removed on purpose, see section 8 */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

@theme inline {
  --font-display: var(--font-instrument), var(--font-plex-arabic), system-ui, sans-serif;
  --font-sans: var(--font-figtree), var(--font-plex-arabic), system-ui, sans-serif;
}

@utility photo { filter: saturate(0.7) brightness(1.1) sepia(0.08); border-radius: var(--radius-photo); }

@layer base {
  html { color-scheme: light; -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; scroll-padding-top: 96px; }
  @media (pointer: fine) { html { overscroll-behavior: none; } }
  html, body { overflow-x: clip; }
  body { background: var(--color-background); color: var(--color-foreground); font-synthesis: none; }
  h1, h2, h3 { font-family: var(--font-display); text-wrap: balance; overflow-wrap: break-word; }
  p { text-wrap: pretty; }
  :focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
  input, select, textarea { font-size: 1rem; }
  button, a, summary { touch-action: manipulation; }
}
/* Unlayered on purpose: must beat the text-* utilities. */
:lang(ar) { letter-spacing: 0 !important; }
:lang(ar) :is(h1, h2) { line-height: 1.35; }
:lang(ar) h3 { line-height: 1.45; }
:lang(ar) :is(p, li) { line-height: 1.75; }
```

## 12. Open decisions

| # | Decision | Until then |
|---|---|---|
| 1 | Innsof's own photographs (staff, client pharmacies and clinics, with permission) | credited stand-ins |
| 2 | New product screens, 2400px wide, clean demo data | safe crops of current screens and video |
| 3 | WhatsApp number: one or per country | button links to `/contact` |
| 4 | Stats: 20+ years, 1000+ users. The site also says 10+ products but lists 9 | hidden in production |
| 5 | Permission for client names and quotes | names only, as on the current site |
| 6 | Office phone numbers and addresses | values in `docs/content/` |
| 7 | Arabic copy and digit style, reviewed by a native speaker | proposals only |
| 8 | Demo response time, CV retention, hiring steps | omitted |
| 9 | Permission to show real medicine names and the photo on the token screen | preview only |
| 10 | Arabic screens in the product | English screens, Arabic captions |
