# Innsof v2 design system: Showcase

Read this before any UI work. It overrides every design skill. Change it on purpose; do not work around it.
Sources: `plan.md`, `docs/content/`, old `wwwroot` logo. Copy marked **TO CONFIRM** is not approved.

Reference build: `docs/design-preview/` (home, Medcare). Where a size is unclear, match it. Earlier systems are in `docs/design-preview-v3/DESIGN.v3.md`, `docs/design-preview-v4/DESIGN.v4.md` and `docs/design-preview-v5/DESIGN.v5.md`.

**Idea:** Innsof is a healthcare software company with offices in five countries. Home presents the company first: who it is, then what it makes and does, then its clients and people. The product pages present the software.
**Look:** white pages, navy ink, large sharp product screens. The logo's blue and orange run as fine threads behind the screens at the top of a page, and light blue threads on dark blue close it.
**Actions:** primary "Request a demo", secondary "Talk to sales" (WhatsApp). Same words everywhere the software is the subject. Pages about the company close with "Contact us" and "Request a demo", and the service pages open with one secondary button, "Start a project", which leads to Contact.

## 1. Principles

1. **Company on Home, software on product pages.** Do: open Home with who Innsof is and its figures, and keep product screens to the one products section there. On product, solution and service pages, put a product screen in every section that describes a product. Don't: use stock photos, handshakes or drawn people, or show a company claim with a product screen.
2. **Gather the colour.** Do: use the brand colours once at the top (threads behind every hero that has product screens) and light blue threads on dark blue at the close. Don't: tint headings, icons or sections with it.
3. **One orange.** Orange fill means "Request a demo". Don't: use it on any other control, including inside screens. The business product icons use the logo's lighter orange; they are not buttons.
4. **Sharp, not decorated.** Do: 1px lines, real labels, readable text at 13px or larger. Light belongs to the mouse: cards light up around it (MagicBento). Don't: use glass (only the page header, its product menu and the section links have it), glows that stay on, device frames or browser bars.
5. **Let people try it.** Do: make a screen respond when that explains the product. Content may move as the visitor scrolls to it. Don't: loop anything that nobody asked for. The one loop is the turning line of Home's headline.
6. **State facts.** Do: "Track batches and expiry dates". Don't: "seamless", "cutting-edge", or any number, client, quote or price not in `docs/content/`.
7. **Both directions from day one.** Do: logical properties (`ms-4`, `text-start`). Don't: `ml-4`, `text-left`.
8. **Size carries the page.** Do: one heading and one sentence, then the screen. Don't: add labels above headings, tracked capitals or a second paragraph.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `background` | `#FFFFFF` | page, header, footer, screens |
| `muted` | `#F2F7FC` | product tiles, services band, table heads |
| `foreground` | `#081733` | headings and text |
| `muted-foreground` | `#4A596F` | second lines, captions, field and secondary button borders |
| `border` | `#D8E1EA` | 1px dividers |
| `primary` | `#D32F00` | the filled button |
| `primary-hover` | `#AF2300` | filled button hover and pressed |
| `blue` / `blue-soft` | `#1B449C` / `#E3EDFF` | Pharma, active items in screens, focus ring / marked row |
| `azure` | `#0180C5` | Medcare token numbers, large only |
| `azure-deep` / `azure-soft` | `#006BA6` / `#DBF3FF` | Medcare tile, chips and text / their tint |
| `cyan` | `#00AEEF` | the logo's lettering, and the threads of the closing section at 42% strength |
| `night` / `night-2` | `#06122C` / `#0E2043` | the dark section, offices / its panels |
| `night-foreground` / `night-muted` | `#F1F6FA` / `#A5BAD1` | text on dark |
| `night-border` | `#283C62` | lines on dark |
| `field-orange` / `field-amber` | `#F15A26` / `#FAA21C` | `field-orange`: threads and Business suite icons. `field-amber`: not used now |
| `destructive` / `success` | `#A32A20` / `#106C3E` | form messages; status in screens |

**Threads:** `azure` with a `field-orange` accent on white at the top, kept apart because blending blue and orange turns grey; `cyan` at 42% on `blue` at the close, the strongest that keeps white text above 4.5:1. Nowhere else. No purple or magenta anywhere.
Only Pharma and Medcare have a colour of their own. The other seven are told apart by name and picture; icon colour shows only the group.

### Contrast (computed; ratios are rounded down)

| Pair | Values | Ratio | Needs |
|---|---|---|---|
| `foreground` on `background` | `#081733` / `#FFFFFF` | 17.78 | 4.5 |
| `foreground` on `muted` | `#081733` / `#F2F7FC` | 16.50 | 4.5 |
| `muted-foreground` on `background` | `#4A596F` / `#FFFFFF` | 7.11 | 4.5 |
| `muted-foreground` on `muted` | `#4A596F` / `#F2F7FC` | 6.60 | 4.5 |
| `primary-foreground` on `primary` | `#FFFFFF` / `#D32F00` | 5.02 | 4.5 |
| `primary-foreground` on `primary-hover` | `#FFFFFF` / `#AF2300` | 6.85 | 4.5 |
| `white` on `blue` | `#FFFFFF` / `#1B449C` | 8.92 | 4.5 |
| `white` on `azure-deep` | `#FFFFFF` / `#006BA6` | 5.74 | 4.5 |
| `blue` on `blue-soft` | `#1B449C` / `#E3EDFF` | 7.57 | 4.5 |
| `azure-deep` on `azure-soft` | `#006BA6` / `#DBF3FF` | 5.00 | 4.5 |
| `azure` on `background` | `#0180C5` / `#FFFFFF` | 4.28 | 3 |
| `success` on `background` | `#106C3E` / `#FFFFFF` | 6.48 | 4.5 |
| `success` on `success tint` | `#106C3E` / `#DDF6E4` | 5.67 | 4.5 |
| `destructive` on `background` | `#A32A20` / `#FFFFFF` | 7.21 | 4.5 |
| `night-foreground` on `night` | `#F1F6FA` / `#06122C` | 17.07 | 4.5 |
| `night-muted` on `night-2` | `#A5BAD1` / `#0E2043` | 8.07 | 4.5 |
| `input` on `background` | `#4A596F` / `#FFFFFF` | 7.11 | 3 |
| `ring` on `background` | `#1B449C` / `#FFFFFF` | 8.92 | 3 |

## 3. Typography

**Onest** for headings and text (400, 500, 600), **IBM Plex Sans Arabic** in Arabic (400, 500, 600). Self-hosted with `next/font`, `display: swap`.
**Newsreader** 500 italic for the key words of a main page's h1, one phrase of one to four words, in English only: Arabic has no italics. It is 1.06em, so its small letters match Onest's. The phrases are in `src/content/headline-accents.ts`. No other heading, text or button uses it, and there are no other italics. The font file sits in `src/fonts/` at its display size, to stay small.

| Role | 390px | 1440px | Weight | Latin line height / tracking | Arabic line height |
|---|---|---|---|---|---|
| `h1` | 42px | 71px | 600 | 1.1 / -0.035em | 1.25 |
| `giant` (Home h1 only) | 44px | 150px | 600 | 0.98 / -0.045em | 1.2, at 40px to 116px |
| `display` (closing h2) | 44px | 84px | 600 | 1.08 / -0.035em | 1.35 |
| `h2` | 32px | 52px | 600 | 1.08 / -0.035em | 1.35 |
| `quote` | 32px | 52px | 500 | 1.18 / -0.03em | 1.35 |
| `h3-l` (panels, steps, services) | 26px | 36px | 600 | 1.25 / -0.03em | 1.45 |
| `h3` | 20px | 25px | 600 | 1.25 / -0.02em | 1.45 |
| `lead` | 18px | 21px | 400 | 1.5 / 0 | 1.75 |
| `body`, nav | 16px | 16px | 400, nav 500 | 1.55 / 0 | 1.75 |
| `label`, buttons | 16px | 16px | 600 | 1.2 / 0 | 1.6 |
| `screen` (inside product screens) | 14px, 13px for tags | 14px, 13px for tags | 400, 600 | 1.4 / 0 | English only |

- **Arabic: `letter-spacing: 0` at every size.** Tracking breaks the joins between letters.
- Measures: h1 16ch (the Home h1 has none), h2 22ch, quotes 30ch, lead 46ch, body 62ch. `balance` on headings, `pretty` on paragraphs.
- Sentence case everywhere. Curly quotes, `…` for ellipsis. Phone numbers, prices and quantities use `tabular-nums`.

## 4. Space, grid, shape

- **Base unit 4px.** Use 4, 8, 12, 16, 24, 40, 64, 96.
- **Section padding:** 120px top and bottom at 1440, 72px at 390. Heading to content 64px.
- **Container:** 1312px content width, centred. Gutters 64px (960+), 24px (640 to 959), 16px below.
- **Grid:** 12 columns, 32px gap (24px between product tiles, 16px below 640). Tracks use `minmax(0, 1fr)`.
- **Breakpoints:** 1024 desktop nav and stacking panels, 960 two columns, 768 tiles side by side.
- **Radius:** tiles and panels 16px, screens 12px, buttons 10px, parts inside screens 6px.
- **Shadow:** one, `shadow-window`, only on a screen that sits on the threads. Elsewhere a screen gets a 1px line or bleeds off its tile.

## 5. Components

Shared states unless a row says otherwise:
- **Focus:** 2px `blue` outline, 2px offset, appears instantly; `night-foreground` on dark.
- **Disabled:** 50% opacity, native `disabled` attribute.
- **Loading:** a `muted` block at the final size, no shimmer. Text ends in `…`.
- **Error:** `destructive` text plus a 20px Lucide `circle-alert` icon.
- **Hover:** only inside `@media (hover: hover) and (pointer: fine)`. Header, section and menu-strip links draw a 2px `blue` line and keep their text colour, so only the current link is blue. Article titles, row titles, questions and footer links turn `blue`, and office phone numbers `cyan`, with no underline. Only links inside or beside running text are underlined, always, so they can be told from it. Tiles on a page light up, and those in the menu darken. Cards light up and lean (MagicBento), and article covers zoom inside their frame.

### Button
| Variant | Rest | Hover | Pressed |
|---|---|---|---|
| Primary | `primary` fill, white text | `primary-hover` | scale 0.98 |
| Secondary | white, 1px `muted-foreground` border | `muted` fill | scale 0.98 |
| On the closing field | primary white with dark text, secondary outline | light blue fill | scale 0.98 |

52px tall, 24px side padding; 44px and 16px in the header. Loading: width locked, 16px spinner, "Sending…", `aria-busy`. "Talk to sales" opens `wa.me` in a new tab. Number **TO CONFIRM**.

### Header
Sticky, 72px. Clear at the top of the page, with no line, and the hero threads run behind it under their white veil. Over the first 72px of scrolling, or when the Products menu opens, it turns to 85% white over a 16px blur, with a 1px line below. Solid white instead when the visitor asks for less transparency. Logo (118px, 104px on phones), then About, Products, Services, Careers, Blog, Contact; LanguageSwitch and "Request a demo" at the end. Under 1024: logo, "Request a demo", menu button (44x44). Under 360 the header button is hidden; the hero has it. The section you are in is `blue` with a 2px line on the header's lower edge (`aria-current`), as in SectionLinks.

### LanguageSwitch
EN and ع side by side on a faint navy track, 38px high, 10px corners. The current language is `blue` on a white 1px-bordered mark (`aria-current`). English is always left and Arabic right, in both directions. Pressing anywhere on it, 44px high, changes to the other language on the same page. The track darkens on hover. Screen readers hear the full names. The ain is a drawn shape, so it sits in the exact middle on every device. No flags: a language is not a country.

### MegaMenu
Unfolds from the header on click; opens at once on Enter or Space. Full width, 85% white over a 32px blur like the header, `shadow-window`. Pharma and Medcare lead as `blue` and `azure-deep` tiles with a screen running off the bottom, like on Home. Beside them, the other three **Healthcare ERP** products and the four of the **Business suite** as rows: 36px icon, name, one grey line, min height 64px, `muted` on hover. Below, a `muted` strip with the four **Solutions** and "All nine products". The tile of the page you are on has a dot after its name. Under 1200px: no screens or grey lines. The chevron points up while it is open. Escape closes and returns focus; outside click closes.

### MobileNav (under 1024)
Full-screen white sheet. Its bar copies the header: logo, LanguageSwitch, then close where the menu button was. Rows 52px. Products and Solutions fold; Products starts open, with Pharma and Medcare as two tiles, the rest as two columns of icon and name; then About, Services, Careers, Blog, Contact in two columns. Both actions stay pinned at the bottom, padded by `env(safe-area-inset-bottom)`. Focus is trapped, the page behind is `inert`.

### Footer
White, because the logo's tagline is dark. At the start: the logo, one sentence saying what Innsof is and where its offices are, and the four social links in a row. Then five groups of links, 44px high: Healthcare ERP, Business suite, Solutions, Services, Company (About, Customers, Careers, Blog, Resources, Contact). Under 1280 the logo block takes its own row above the groups; under 960 the groups go two across. © line below.

### ProductScreen
The main building block: a live HTML version of a real Innsof screen.
- Top bar 48px: orb from the logo, product name, the product's own menu with the open item in `blue`. No window buttons, address bar or device.
- **Use only labels, fields and columns that exist in the product.** Sample data only: generic medicine names, no client, supplier, patient or staff names. Dates in the future.
- Always `lang="en" dir="ltr"`. A screen that is only a picture is `inert`, with an `aria-label` on its group.
- It responds to its own width (container queries): side panels go under 832px, extra menu items under 640px, then the least useful columns. Text never shrinks.
- Never let a column be cut in half. Rows may run off the bottom of a tile.

### BackgroundThreads
**Hero**, on Home and wherever there are product screens: Fine threads on the white page behind the whole hero and the header above it on Home, product, solution and service pages, under an 80% white veil where the words are, in `azure` with `field-orange` as the accent. The two colours never blend. Decoration only: `aria-hidden`, loaded after the page, mirrored in Arabic. The screens get a 1px `line` as well as their shadow. Without WebGL the background is plain white.
**Closing:** the same threads in `cyan` on `blue`. They load when the visitor is 600px away and stay still unless a mouse moves over them. Without WebGL the background is plain `blue`.

### SectionLinks (product pages)
Overview, Modules, Clients, Questions, in a 56px bar, blurred like the header, that stays under it, so "Request a demo" is always just above it: no second button here. The section being read is `blue` with a 2px line (`aria-current="location"`); none is marked in the hero or the close. On windows under 480px high the bar scrolls away. Content below stops at `--sticky-top`.

### Hero
- 96px above the h1 and 64px below it (40px and 24px under 960). On windows under 860px high, 64px and 40px, so the screens still show.
- Except on Home: h1 on columns 1-7, one sentence and both actions on 8-12, then the product screens on the threads, cut by the fold. All text and actions visible at 1280x800.
- **Home:** the headline is the picture. The h1 is set at `giant` size across all 12 columns, in three lines at 1440; the sentence and the actions share one row under it, sentence at the start and actions at the end. The actions are two secondary buttons, "About Innsof" and "Talk to sales": the header already has "Request a demo", so the hero shows it only under 360px, where the header hides it. On windows under 1000px high (from 960 wide) the headline and that row fill the first screen, the row at its foot, so the figures start the next screen instead of being cut by the fold. Then the company's figures (Stats) in one white panel with a 1px line on the threads, four across, two across under 960. No product screen and no photographs of the team. The h1 says what Innsof does in "we" form, and the sentence is at most 12 words. The line that holds the key words names who Innsof works for, one after another (pharmacies, clinics, laboratories, radiology centres), each reading "We keep … running", and starts again (`TurningHeadline`). Each part of the h1 has a line of its own, so nothing else moves. The full headline, "We keep pharmacies and clinics running", is in the HTML: screen readers and search engines get it, and it is what shows without motion. **Open:** a loop longer than five seconds needs a way to pause it (WCAG 2.2.2).
- **PlayableRecord** (Home, in the products section, with a 1px line and no shadow): Medcare's treatment tab on columns 1-7 and the Pharma bill on 7-12, overlapping by one column. Each favourite medicine is a `button` with `aria-pressed`. Pressing it adds a row to both screens (first in Medcare, last on the bill) and updates the total (`aria-live="polite"`); pressing again removes it. Both screens already hold one row, so it makes sense untouched and without JavaScript. Stacked under 768.
- **Product:** one screen, 1120px wide, centred. SectionLinks follow it.
- **Other pages:** h1 and one sentence, no threads.
- The h1 has at most 7 words.

### React Bits
Adapted copies live in `src/components/react-bits/`, their CSS in `src/styles/motion.css`. The licence file stays with them. Add another the same way: no animation library, our colours, our tokens, still with reduced motion, and complete without JavaScript.
- **AnimatedContent:** content below the window fades up as it is reached. Use `as` to keep the right tag and `stagger` for a row or list. Not on forms, sticky panels, article text or legal pages.
- **MagicBento:** the surface and edge of cards light up around the mouse: white on blue tiles, `azure` on `muted`, `cyan` on `night`. The light sits under the words, at 10% (14% on `night`), so text stays above 4.5:1. Product tiles lean 1.5 degrees, small tiles 3, dark panels not at all.
- **SplitText:** (through `Headline`) the h1 of marketing pages rises word by word. Never by letter: Arabic letters join.
- **CountUp:** Stats only, and only for a real figure.
- **Threads:** see BackgroundThreads.

### ProductTile
Whole tile is one link. Icon 40px, name, one line, then a screen running off the end and bottom edges, 360px of it on Pharma and Medcare and 280px on the next three, so both rows nearly fit one window. Pharma is `blue` (7 columns), Medcare `azure-deep` (5); EMR, LIMS and Financials are `muted` (4 each) with a screen; RIS, HRMS, Retail POS and E-commerce are `muted` (3 each) without one. Their screens are on their own pages. On phones only Pharma and Medcare keep their screen. This is the Products page. Home has three tiles without screens under the demo: Pharma, Medcare, and "More products", which names the other seven and leads to Products.

### StackedModules
On `night`. Each panel: name and one sentence on 4 columns, screen on 8. Panels stick at 96px (128px under SectionLinks), each 14px lower than the last, so the next one slides over. Only from 1024 wide and 704 tall; otherwise a plain list. CSS only.

### PinnedVisit
Medcare's five steps: Patient portal, Reception and billing, OP consultation, Lab and radiology, Pharmacy. Steps scroll on columns 1-4; the screen stays centred on 5-12 and changes at the middle of the window. The current step is dark, the rest grey. Below 960 each step carries its own screen. Without JavaScript the first screen shows.

### FAQ
`details` rows with 1px lines, plus that becomes minus, more than one can be open, first open on load. Heading on 1-4, rows on 5-12.

### Testimonial
Real quote only, max 45 words, `quote` size, name and product under it. Where the client said how long it has used the product, the line reads "Has used Innsof Pharma for over 10 years" (`years` in `src/content/clients.ts`). No card, photo or stars. A client who has not agreed to be quoted (`approved` in `src/content/clients.ts`) never shows on the live site. Two stats may stand at the far end in `blue`. Empty: hide the section.

### ClientQuotes (Home)
A carousel that only the visitor moves: arrows, swipe, or a small client logo (96px wide, 1px line; the chosen one has a `blue` ring). The quote leads at `h3-l` size, with the controls under it. No autoplay, and the height stays the same. Same `approved` rule as Testimonial.

### Specialties (Home)
The four claims in words, two across with a 1px line above each, like the features of a solution. No product screens and no icons: they are about the company. Under them, the five values in one row of five (two across under 960, one under 640). Not links. The wording is **TO CONFIRM**.

### ArticleCard
Cover 16:9 with 16px radius, title, date. On Home the newest takes 6 columns, the next two 3 each; elsewhere 3 across. An article without its own page here leads to LinkedIn and says "On LinkedIn". No cover: a `muted` block. Empty: "No articles yet. See our products."

### Closing
`cyan` threads on `blue`, `display` h2, one sentence, two actions. The threads end with this block. Offices follow below it on plain `night`. Two wordings: on Home and on product, solution and resource pages, "See it with your own workflow" with both usual actions; on About, Services, Customers and the Blog (`kind="company"`), "Let’s work together" with "Contact us" and "Request a demo".

### Offices
Five columns with a line above each: country, phone (`tel:` in E.164), address. One shared email beside the heading. Missing field: leave it blank. Numbers **TO CONFIRM**.

### JobCard
A full-width row, 1px `line` between rows, min height 88px: title, location, type, experience, "View role". Hover turns the title `blue`. Closed job: "Closed" label, still readable, no apply button. Empty: "No open roles right now. Send your CV and we'll keep it on file." (**TO CONFIRM** that HR agrees.) Load error: "Roles didn't load. Refresh the page or email info@innsof.com."

### DemoForm
- Step 1: business type, products of interest, number of branches. Step 2: name, work email, mobile, company, country, message (optional). Progress reads "Step 1 of 2".
- Fields 48px tall, 16px text, visible label above, 10px radius, hint below. Focus: 2px `ring` outline. Error: 1px `destructive` border, icon and message below the field.
- `autocomplete`, `type`, `inputmode` and `name` on every field. Mobile accepts spaces and `+`. Country is a native `<select>` with set text and background colours.
- Submit stays enabled until the request starts. On failure focus the first bad field and keep all input. Server error: "Your message wasn't sent. Try again, or email info@innsof.com." (WhatsApp once there is a number.)
- Success replaces the form with an h2, what happens next, and "Talk to sales"; focus moves to that h2. Response time **TO CONFIRM**. Warn before closing or reloading the tab with unsaved input.
- Contact and job application forms use the same parts, with a secondary button to send, because orange means "Request a demo". CV upload: a 48px dashed box, PDF or DOCX, 5MB max, shows file name, size and "Remove".

## 6. Page recipes

Same order at both sizes. One `night` section per page, plus the offices.

**Home:** 1 Hero with the company's figures, 2 Who we are with a link to About, 3 vision and mission on `night`, 4 Products: PlayableRecord, then three tiles, 5 Services (heading on 1-4, four ruled rows on 5-12, on `muted`), 6 Specialties and values, 7 ClientQuotes with a link to Customers, 8 the two leaders with a link to the team on About, 9 Articles, 10 Closing with Offices. Only section 4 shows product screens.

**Product** (all 9): 1 Hero with one screen, 2 PinnedVisit (Medcare) or three to four StackedModules on `night`, 3 more modules (Medcare: on `night`; others: ruled rows on `muted`, like Services on Home), 4 Testimonial if it is about this product, 5 FAQ, 6 Closing with Offices. Titles, screens and questions live in `src/content/product-pages.ts`.

**Solution:** 1 Hero with one screen, 2 three StackedModules on `night`, 3 features (2 across, a 1px line above each), 4 products that include it as small tiles, 5 Closing.

**Service:** 1 Hero with one screen of an Innsof product as an example (Mobile apps: three at phone size, two on tablets, one on phones), 2 what we do (2 across), 3 related solutions as small tiles, 4 Testimonial if matched, 5 Closing. The hero's only action is "Start a project", and the Closing is the company one. Overview page: text-only hero, four rows linking to each service, "How we work" as four facts two across (**TO CONFIRM**), the Wellcare quote, the four solutions as tiles, Closing.

**Blog post:** 1 title, date, author, 2 cover 16:9, 3 article 68ch at 18px, 4 "First published on LinkedIn" link where true, 5 three more articles, 6 Closing. No date or author where unknown. The article stays in English, left to right, on Arabic pages.

**Careers:** 1 text-only hero with one secondary button to the CV form, 2 open roles as JobCards, 3 how we hire (**TO CONFIRM**, omit until supplied), 4 "Send your CV" form on `muted`, 5 Offices. Role page: title, facts row, description (68ch, **TO CONFIRM**, omit until supplied), application form (1-7) beside the other open roles (9-12).

**Contact:** 1 h1 and one line, 2 form (1-7) beside WhatsApp, email and phone (9-12), 3 Offices. 390: WhatsApp and phone come before the form.

**Demo:** 1 h1 and one line, 2 DemoForm (1-7) beside one ProductScreen (8-12). Header shows only logo and language. 390: form first, screen hidden.

**Other page types in plan.md §3**
| Page | Sections |
|---|---|
| About | text-only hero, who we are with links to the company video and profile and then Stats, vision and mission on `night`, five values as rows, "Meet the team", the company Closing with offices. Here the leaders' cards carry a fuller bio (`bio`), and under 640 their photo sits above it. The team is one wall of `muted` cards, 6 across, 3 under 960, 2 under 640. The two leaders come first at half width, photo beside name, role and bio. Everyone else has name and role at the top and a cut-out photo standing on the bottom edge; without a photo, the initials. Small faces are enlarged (`zoom` in `src/content/about.ts`) so all match. The last card is `blue`, lists up to four open roles and leads to Careers; with none open it says "Send your CV". There is no separate Team page. The list is **TO CONFIRM** |
| Products index | h1, the nine ProductTiles, six ERP benefits as a list, closing call |
| Industries (phase 2) | Product recipe |
| Customers | text-only hero, one ruled row per client (name and product link on 1-4, quote at `h3-l` size on 5-12), closing call |
| Blog index | h1, ArticleCards 3 across, 12 per page with numbered links |
| Resources | text-only hero, brochures as ruled rows (name, PDF, size, language, "Download"), the visit and the YouTube video as the same rows on `muted`, closing call. Videos open on YouTube; nothing is embedded |
| Medcare video | text-only hero with both actions, the visit as five steps with screens, closing call. The old recording is not shown (plan.md section 8). A new one goes above the steps, which become its transcript. Printed QR codes lead here: keep the address |
| Privacy, Terms | h1, lead, updated date, contents list on 1-4, 68ch text on 5-12. A draft says so in `destructive`, marks each gap on `blue-soft`, and never shows on the live site |
| 404 and error | what happened, link to products, "Talk to sales" |
| `/ar/...` | same recipes under §9 rules |

## 7. Imagery

- **Product screens** are the pictures. The preview redraws them from the live site's captures and video, with simplified colours. **Before launch, check each one against the current product**, or replace it with a real capture 2400px wide with clean demo data.
- **Never publish** client or branch names, suppliers, cost prices, patient details or staff names. Screens on the current site show some of these.
- **Product icons:** one Lucide picture each, 2px stroke, always drawn at 24px so the lines stay sharp: pill (Pharma), stethoscope (Medcare), clipboard (EMR), flask (LIMS), bone (RIS), people (HRMS), chart (Financials), barcode (Retail POS), cart (E-commerce). They replaced the old striped letters, which blurred when small. `blue` for Healthcare ERP (`azure-deep` for Medcare), `field-orange` for Business suite, no shadow. In menus they sit on a 36px `muted` square, on tiles on a 40px white one, both with 10px radius.
- **Icons:** Lucide, 1.75px stroke, 20px, for menu, close, chevron, plus and form messages.
- **Photographs:** only article covers and Innsof's own people on About. No stock.
- **Missing image:** a `muted` block at the same ratio. Never a broken image.
- **Alt text:** say what is shown. Decorative images take `alt=""`.

## 8. Motion

Motion answers the page opening, scrolling, the mouse or a press, and is over in about a second; the hero threads stop within 5, and Home's headline keeps turning. Nothing else loops by itself. No scroll hijacking (Lenis). Text is in the HTML from the start, and only what is below the window is ever hidden before it animates. Keyboard actions are instant: `isPointer` in `src/lib/pointer.ts` tells them from a mouse or finger. Only `transform`, `translate`, `opacity` and colour move (and the blur of Home's turning line), plus the height of a FAQ answer or a phone menu group and the clip of the mega menu. Never `ease-in`.

| Element (term) | Trigger | Property and distance | Duration | Easing | Reduced motion |
|---|---|---|---|---|---|
| Screens in tiles and product hero (scroll-driven rise) | entering the window | translateY 32px to 0, no fade | tied to scroll | linear | none |
| h1 of marketing pages (SplitText, masked rise) | page opens | each word translateY 130% to 0 inside its own line, 60ms apart | 900ms | `ease-out` | none |
| Home h1, the turning line (blur crossfade, looping) | page opens, then by itself | four words in turn come into focus (blur 0.1em to 0, opacity 0 to 1, translateY 0.14em to 0) in 720ms, hold, and go out of it the same way upwards in 560ms as the next arrives | 2s a word, 8s a round, without end | `ease-out` in, `ease-in-out` out | none: the headline alone |
| Headings, rows, cards, quote, offices (AnimatedContent, staggered fade up) | entering the window, once | opacity 0 to 1, translateY 40px to 0, 80ms apart | 800ms | `ease-out` | none |
| Product tiles, small tiles, dark panels (MagicBento, spotlight and tilt) | mouse near or over | light follows the mouse, up to 3 degrees of lean | follows the mouse | eased | light only, no lean |
| Stats (CountUp) | entering the window, once | 0 to the figure, width kept | 1200ms | eased out | figure shown at once |
| Article cover (zoom in its frame) | hover | scale 1 to 1.04 | 700ms | `ease-out` | none |
| FAQ answer (expand) | press | height 0 to its own | 300ms | `ease-out` | instant |
| Hero threads (drift) | page opens, then a mouse over the hero | threads wave, eased in and out; the first frame fades in, opacity 0 to 1 over 420ms `ease-out` | about 5s, then only while the mouse is there | eased | still, shown at once |
| Closing threads (drift) | a mouse over the section | threads wave, eased in and out; the first frame fades in over 420ms `ease-out` | only while the mouse is there | eased | still, shown at once |
| Section line (slide) | another section is being read | translateX and scaleX to the new link; fades in and out at the ends | 220ms | `ease-out` | instant |
| Added medicine row (enter) | press | opacity 0 to 1, translateY -8px to 0, tint clears | 420ms | `ease-out` | instant |
| Rows below an added or removed medicine (layout animation) | press | translateY from the old place to the new, one row | 220ms | `ease-out` | instant |
| StackedModules (sticky stack) | scroll | native scroll, 14px steps | tied to scroll | none | same |
| Pinned screen (crossfade) | step reaches the middle of the window | opacity 0 to 1 as the old one goes 1 to 0, added together (`plus-lighter`) so the stage never shows through | 420ms | `ease-in-out` | instant |
| Button, medicine chip, carousel arrow and logo (press feedback) | pointer down | scale 0.98 | 120ms | `ease-out` | colour only |
| Button, carousel arrow and logo (border), step heading (colour change) | hover or active step | colour, background | 220ms | `ease-out` | instant |
| Line under a header, section or menu-strip link (line drawing) | hover | scaleX 0 to 1 from the start side; leaves by the end side | 300ms in, 220ms out | `ease-drawer` | instant |
| Other link, menu row (colour change) | hover | text colour, background | 150ms | `ease-out` | instant |
| Header (clear to frosted) | scrolling, or the Products menu opening | opacity of its glass layer 0 to 1 | tied to scroll over 72px; `dur-short` for the menu, instant from the keyboard | linear; `ease-out` | same for scrolling; instant for the menu |
| Language mark (slide) | press, not the keyboard | translateX to the other language while its page loads | `dur-short` | `ease-drawer` | instant |
| Mega menu open (wipe down, staggered contents) | click | clip-path from the header down; tiles, rows and links opacity 0 to 1, translateY -12px to 0, 35ms apart; chevron turns 180deg | 420ms | `ease-drawer`, contents `ease-out` | instant |
| Mega menu close (wipe up) | click, click outside or a link | the same way back, contents fade in 150ms | 300ms | `ease-drawer` | instant |
| Mobile nav open (slide in, staggered contents) | tap | translateX 100% to 0; rows, tiles and actions opacity 0 to 1, translateX 32px to 0, 35ms apart; the close icon turns in from -90deg | 420ms | `ease-drawer`, contents `ease-out` | none |
| Mobile nav group (unfold) | tap | height 0 to its own and back, links fade, the plus becomes a minus | 300ms | `ease-drawer` | instant |
| Mobile nav close | tap | translateX to 100% | 220ms | `ease-drawer` | none |
| Field error (fade in) | failed submit or blur | opacity 0 to 1, space reserved, no shake | 150ms | `ease-out` | instant |
| Thank-you message (fade in) | form sent | opacity 0 to 1; focus moves at once | 220ms | `ease-out` | instant |
| Client carousel (slide) | arrow, logo or swipe | the browser's own smooth scroll | set by the browser, about 0.5s a slide | set by the browser | instant |
| Form spinner (loop) | after 200ms of waiting | rotate 360deg | 700ms per turn | linear | static icon and "Sending…" |
| Demo step change (direction-aware) | "Continue" or "Back" click; the browser's own Back is instant | opacity, translateX 8px, from the end side going on and the start side going back | 200ms | `ease-out` | opacity 120ms |

Durations are tokens: `--dur-micro` 120ms, `--dur-quick` 150ms, `--dur-brief` 200ms, `--dur-short` 220ms, `--dur-sheet` 300ms, `--dur-long` 420ms, `--dur-turn` 700ms. The preview shows the mobile nav without its slide.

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
- Hover never hides content or an action. `theme-color` is `#FFFFFF`; `color-scheme: light`.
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

Font variables come from `next/font` on `<html>`: `--font-onest`, `--font-plex-arabic`. `--font-onest` ends in an Arial fallback that has Arabic letters, so `:lang(ar)` sets `--font-sans` again with the Arabic font before it, then "Arabic Stand-in" (Arial sized to match), so the page does not shift when the font arrives.

```css
@import "tailwindcss";

@theme {
  --color-background: #FFFFFF; --color-foreground: #081733;
  --color-muted: #F2F7FC; --color-muted-foreground: #4A596F;
  --color-card: #FFFFFF; --color-card-foreground: #081733;
  --color-popover: #FFFFFF; --color-popover-foreground: #081733;
  --color-primary: #D32F00; --color-primary-hover: #AF2300; --color-primary-foreground: #FFFFFF;
  --color-secondary: #FFFFFF; --color-secondary-foreground: #081733;
  --color-accent: #F2F7FC; --color-accent-foreground: #081733;
  --color-border: #D8E1EA; --color-input: #4A596F; --color-ring: #1B449C;
  --color-destructive: #A32A20; --color-success: #106C3E;
  --color-blue: #1B449C; --color-blue-soft: #E3EDFF;
  --color-azure: #0180C5; --color-azure-deep: #006BA6; --color-azure-soft: #DBF3FF; --color-cyan: #00AEEF;
  --color-night: #06122C; --color-night-2: #0E2043; --color-night-border: #283C62;
  --color-night-foreground: #F1F6FA; --color-night-muted: #A5BAD1;
  --color-field-orange: #F15A26; --color-field-amber: #FAA21C;

  --text-h1: clamp(2.625rem, 4.9vw, 4.5rem); --text-h1--line-height: 1.1; --text-h1--letter-spacing: -0.035em; --text-h1--font-weight: 600;
  --text-display: clamp(2.75rem, 5vw + 1rem, 5.25rem); --text-display--line-height: 1.08; --text-display--letter-spacing: -0.035em; --text-display--font-weight: 600;
  --text-h2: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-h2--line-height: 1.08; --text-h2--letter-spacing: -0.035em; --text-h2--font-weight: 600;
  --text-quote: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-quote--line-height: 1.18; --text-quote--letter-spacing: -0.03em; --text-quote--font-weight: 500;
  --text-h3-l: clamp(1.625rem, 2.6vw, 2.25rem); --text-h3-l--line-height: 1.25; --text-h3-l--letter-spacing: -0.03em; --text-h3-l--font-weight: 600;
  --text-h3: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-h3--line-height: 1.25; --text-h3--letter-spacing: -0.02em; --text-h3--font-weight: 600;
  --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem); --text-lead--line-height: 1.5;
  --text-body: 1rem; --text-body--line-height: 1.55;
  --text-article: 1.125rem; --text-article--line-height: 1.7;
  --text-label: 1rem; --text-label--line-height: 1.2; --text-label--font-weight: 600;
  --text-screen: 0.875rem; --text-screen--line-height: 1.4;
  --text-tag: 0.8125rem; --text-tag--line-height: 1.4;

  --spacing: 0.25rem;
  --spacing-section: clamp(4.5rem, 8.4vw, 7.5rem);
  --container-page: 90rem; /* includes 64px gutters: 1312px of content */
  --radius-tile: 16px; --radius-window: 12px; --radius-button: 10px; --radius-part: 6px;
  --shadow-window: 0 2px 4px rgb(5 20 47 / 0.08), 0 32px 64px -16px rgb(5 20 47 / 0.38);

  --ease-in: initial; /* removed on purpose, see section 8 */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

@theme inline {
  --font-sans: var(--font-onest), var(--font-plex-arabic), system-ui, sans-serif;
}

@layer base {
  html { color-scheme: light; -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; scroll-padding-top: 96px; }
  @media (pointer: fine) { html { overscroll-behavior: none; } }
  html, body { overflow-x: clip; }
  body { background: var(--color-background); color: var(--color-foreground); font-synthesis: none; }
  h1, h2, h3 { text-wrap: balance; overflow-wrap: break-word; }
  p { text-wrap: pretty; }
  :focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
  .bg-night :focus-visible { outline-color: var(--color-night-foreground); }
  input, select, textarea { font-size: 1rem; }
  button, a, summary { touch-action: manipulation; }
}
/* Unlayered on purpose: must beat the text-* utilities. */
:lang(ar) { letter-spacing: 0 !important; }
:lang(ar) h1 { line-height: 1.25; }
:lang(ar) h2 { line-height: 1.35; }
:lang(ar) h3 { line-height: 1.45; }
:lang(ar) :is(p, li) { line-height: 1.75; }
```

## 12. Open decisions

| # | Decision | Until then |
|---|---|---|
| 1 | Product team checks the redrawn screens, or supplies real 2400px captures | redrawn screens in the preview only |
| 2 | A screen for low-stock alerts. RIS, HRMS, LIMS, Retail POS and E-commerce screens are redrawn from the old site's images and need the same check as row 1 | Inventory shows expiry dates |
| 3 | WhatsApp number: one or per country | button links to `/contact` |
| 4 | Stats: 20+ years, 1000+ users | hidden in production. The nine products and five countries are counted from the content, so they always show |
| 5 | Permission for client names and quotes | names only, as on the current site |
| 6 | Office phone numbers and addresses | values in `docs/content/` |
| 7 | Arabic copy and digit style, reviewed by a native speaker | proposals only |
| 8 | Demo response time, CV retention, hiring steps | omitted |
| 9 | Arabic screens in the product | English screens, Arabic page copy |
