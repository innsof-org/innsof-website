# Innsof v2 design system: One Record

Read this before any UI work. It overrides every design skill. Change it on purpose; do not work around it.
Sources: `plan.md`, `docs/content/`, old `wwwroot` logo and CSS. Copy marked **TO CONFIRM** is not approved.

Reference build: `docs/design-preview/` (home, Medcare). Where a size is unclear, match it.

**Idea:** one system behind the whole business. Prove it: the same medicine, batch or patient on two real screens, joined by a line.
**Fixed:** Innsof logo, Pharma purple, Medcare magenta, orange CTA, real screenshots, light mode only.
**Actions:** primary "Request a demo", secondary "Talk to sales" (WhatsApp). Same words everywhere.

## 1. Principles

1. **Show the product, close up.** Do: crop a real screen until its text can be read. Don't: shrink a full dashboard, or use stock photos of laptops, handshakes or city skylines.
2. **Product colour is a place.** Do: give Pharma or Medcare one solid field with its own screens on it, and use the colour for its icon, row markers and lines. Don't: use it for buttons or messages, put orange on it, or use more than one solid field per product on a page (the home hero is the exception).
3. **Orange means act.** Do: one filled orange button per screen height. Don't: use orange for headings, links, icons or decoration.
4. **State facts.** Do: "Track batches and expiry dates". Don't: "Cutting-edge", "seamless", "revolutionise", or any number, client, quote or price not in `docs/content/`.
5. **Lines before boxes.** Separate with space first, then a 1px line, then a mist band, then a card. Don't: a card inside a card, or a border plus a shadow on one element.
6. **Both directions from day one.** Do: logical properties (`ms-4`, `text-start`). Don't: `ml-4`, `text-left`, `left-0`.
7. **The visitor moves things.** Do: tabs, steps and buttons. Don't: autoplay carousels.

Never: gradient text, eyebrow pills above headings, all-caps labels, emoji icons, the yellow band, star ratings (the old ones were a static image).

## 2. Colour

### Primitives

| Token | Hex | Source or use |
|---|---|---|
| `white` | `#FFFFFF` | page |
| `mist` | `#F4F7FB` | alternate band |
| `line` | `#D9E1EC` | decorative dividers only |
| `slate-200` | `#E6EBF3` | disabled fill, skeleton |
| `slate-300` | `#B9C6DC` | secondary text on navy |
| `slate-500` | `#7485A0` | field borders |
| `slate-600` | `#5F6E88` | placeholder |
| `slate-700` | `#4A5A75` | secondary text |
| `navy-700` | `#1B449C` | logo blue: links, focus |
| `navy-800` | `#1B2F55` | raised surface on navy |
| `navy-950` | `#0F1F3D` | text, dark band, device frame |
| `orange-600` | `#D13800` | CTA fill (accessible shade of `#EF4100`) |
| `orange-700` / `orange-800` | `#B83100` / `#9E2A00` | CTA hover / pressed |
| `brand-orange` | `#EF4100` | large graphics only, never behind or as text |
| `brand-cyan` | `#00AEEF` | logo; graphics on navy only |
| `red-700` / `red-50` | `#B3261E` / `#FDF1F0` | error text / fill |
| `green-700` / `green-50` | `#1A6B3C` / `#EEF8F1` | success text / fill |

### Semantic tokens and contrast (computed; ratios are rounded down)

| Pair | Values | Ratio | Needs |
|---|---|---|---|
| `foreground` on `background` | `#0F1F3D` / `#FFFFFF` | 16.35 | 4.5 |
| `foreground` on `muted` | `#0F1F3D` / `#F4F7FB` | 15.22 | 4.5 |
| `muted-foreground` on `background` | `#4A5A75` / `#FFFFFF` | 6.97 | 4.5 |
| `muted-foreground` on `muted` | `#4A5A75` / `#F4F7FB` | 6.49 | 4.5 |
| `link` on `background` | `#1B449C` / `#FFFFFF` | 8.92 | 4.5 |
| `link` on `muted` | `#1B449C` / `#F4F7FB` | 8.30 | 4.5 |
| `primary-foreground` on `primary` | `#FFFFFF` / `#D13800` | 4.91 | 4.5 |
| `primary-foreground` on `primary-hover` | `#FFFFFF` / `#B83100` | 6.03 | 4.5 |
| `primary-foreground` on `primary-active` | `#FFFFFF` / `#9E2A00` | 7.54 | 4.5 |
| `primary` edge on `inverse` | `#D13800` / `#0F1F3D` | 3.33 | 3 |
| `inverse-foreground` on `inverse` | `#FFFFFF` / `#0F1F3D` | 16.35 | 4.5 |
| `inverse-muted` on `inverse` | `#B9C6DC` / `#0F1F3D` | 9.48 | 4.5 |
| `inverse-muted` on `inverse-raised` | `#B9C6DC` / `#1B2F55` | 7.68 | 4.5 |
| `input` border on `background` | `#7485A0` / `#FFFFFF` | 3.74 | 3 |
| `input` border on `muted` | `#7485A0` / `#F4F7FB` | 3.48 | 3 |
| `placeholder` on `background` | `#5F6E88` / `#FFFFFF` | 5.15 | 4.5 |
| `disabled-foreground` on `disabled` | `#4A5A75` / `#E6EBF3` | 5.82 | 4.5 |
| `destructive` on `background` | `#B3261E` / `#FFFFFF` | 6.53 | 4.5 |
| `destructive` on `destructive-muted` | `#B3261E` / `#FDF1F0` | 5.91 | 4.5 |
| `success` on `success-muted` | `#1A6B3C` / `#EEF8F1` | 6.01 | 4.5 |
| `ring` on `background` | `#1B449C` / `#FFFFFF` | 8.92 | 3 |

### Product accents

`product` is for icons, rules and active-tab underlines (needs 3). `product-text` is for text (needs 4.5). `product-tint` is the icon tile fill. Set them with `data-product="pharma"` on the page root or card. shadcn's own `accent` token stays `mist`, because shadcn uses it for menu hover fills.

| Product | `product` | on white | `product-text` | on white | on tint | `product-tint` |
|---|---|---|---|---|---|---|
| Pharma | `#582ED3` | 7.64 | `#582ED3` | 7.64 | 6.70 | `#F2EEFD` |
| Medcare | `#D000BB` | 4.77 | `#B800A6` | 5.85 | 5.27 | `#FDEFFB` |
| HRMS | `#168D4F` | 4.23 | `#137A44` | 5.39 | 4.92 | `#EDF7F1` |
| E-commerce | `#8A5A00` | 5.92 | `#8A5A00` | 5.92 | 5.41 | `#FBF4E6` |
| Retail POS | `#1672C9` | 4.90 | `#1264B1` | 6.02 | 5.47 | `#EDF5FC` |
| Doctor EMR | `#E33B3B` | 4.23 | `#C22525` | 5.85 | 5.27 | `#FDF0F0` |
| Financials | `#130CB7` | 11.90 | `#130CB7` | 11.90 | 10.44 | `#EFEFFC` |
| RIS | `#0F766E` | 5.47 | `#0F766E` | 5.47 | 4.96 | `#EBF6F5` |
| LIMS | `#9609CC` | 6.54 | `#9609CC` | 6.54 | 5.80 | `#F8EEFC` |

**Solid fields** (`product-field`; only Pharma and Medcare have one)

| Field | Value | White text | Tint text |
|---|---|---|---|
| Pharma | `#582ED3` | 7.64 | 6.70 |
| Medcare | `#8F0082` | 8.42 | 7.59 |

E-commerce and RIS moved off orange so they never read as the CTA. Colour never stands alone: a product always shows its icon and name. EMR red never appears inside a form. Service, solution and company pages use `navy-700` as the accent.

## 3. Typography

One family: **IBM Plex Sans** (Latin) and **IBM Plex Sans Arabic**, self-hosted with `next/font`, `display: swap`, weights 400, 500, 600 only. No italics.

| Role | 390px | 1440px | Weight | Latin line height / tracking | Arabic line height |
|---|---|---|---|---|---|
| `display` (h1) | 40px | 84px | 600 | 1.08 / -0.025em | 1.3 |
| `display-s` (product h1, quotes, stats) | 36px | 60px | 600, quotes 500 | 1.12 / -0.025em | 1.3 |
| `h2` | 32px | 52px | 600 | 1.08 / -0.025em | 1.3 |
| `h3` | 20px | 25px | 600 | 1.25 / -0.01em | 1.45 |
| `lead` | 18px | 21px | 400 | 1.5 / 0 | 1.8 |
| `body` | 16px | 16px | 400 | 1.6 / 0 | 1.8 |
| `article` | 18px | 18px | 400 | 1.7 / 0 | 1.9 |
| `label`, buttons, nav | 16px | 16px | 500 | 1.4 / 0 | 1.6 |
| `small` | 14px | 14px | 400 | 1.5 / 0 | 1.7 |

- **Arabic: `letter-spacing: 0` at every size.** Tracking breaks the joins between letters. No all-caps, no synthetic bold.
- Measures: h1 22ch, h2 26ch, lead 44ch, body 65ch.
- `text-wrap: balance` on headings, `pretty` on paragraphs. Numbers that compare use `tabular-nums`.
- Sentence case everywhere. Curly quotes, `…` for ellipsis, non-breaking space between number and unit.

## 4. Space, grid, shape

- **Base unit 4px.** Use 4, 8, 12, 16, 24, 32, 48, 64, 96, 120.
- **Section padding:** 72px at 390, 130px at 1440 (`--spacing-section`). Heading to content: 40px / 64px.
- **Container:** 1312px content width, centred. Gutters 20px (<768), 32px (768-1279), 64px (1280+).
- **Grid:** 4 columns / 16px gap (<768), 8 / 24px (768-1023), 12 / 32px (1024+). Image tracks use `minmax(0, 1fr)`.
- **Breakpoints:** Tailwind defaults: 640, 768, 1024, 1280, 1536. Desktop nav starts at 1024.
- **Radius:** 4px chips, 8px buttons, fields, cards and screens, 16px floating bar, mega menu, record panel and caption card. Nested radius = outer minus padding.
- **Borders:** 1px `line`. Fields 1px `input`. Active tab 3px. Row markers and joining lines 3px `product`.
- **Shadows (two only):** `menu` `0 8px 24px rgb(15 31 61 / 0.12)`; `frame` `0 24px 48px -16px rgb(15 31 61 / 0.24)`, at 0.6 of `#040A18` on navy and product fields. Cards have none.
- **Layers:** sticky nav 200, header 300, menu 400, sheet 500, toast 600.

## 5. Components

Shared states unless a row says otherwise:
- **Focus:** 2px `ring` outline, 2px offset, appears instantly. White on navy.
- **Disabled:** `disabled` fill, `disabled-foreground` text, no pointer, native `disabled` attribute.
- **Loading:** skeleton blocks in `slate-200` at the final size, no shimmer. Text ends in `…`.
- **Error:** `destructive` text plus a 20px Lucide `circle-alert` icon.
- **Hover:** only inside `@media (hover: hover) and (pointer: fine)`.

### Button
| Variant | Rest | Hover | Pressed |
|---|---|---|---|
| Primary | `primary` fill, white | `primary-hover` | `primary-active`, scale 0.98 |
| Secondary | white fill, 1px `navy-950` border, navy text | `mist` fill | `slate-200` fill, scale 0.98 |
| Text | `link` text, 1px underline, 4px offset | 2px underline | `navy-950` |
| On navy or a field | Primary on navy only; secondary has 1px white border, white text | `mist` fill, navy text | same, scale 0.98 |

- Sizes: 52px tall, 24px side padding (default); 44px tall, 16px padding (header). Full width below 640px in heroes and forms.
- Loading: width locked, 16px spinner before the label, label becomes "Sending…", `aria-busy`. Error returns the button to rest and shows the message beside it. No empty state.
- "Talk to sales" has a Lucide `message-circle` icon, opens `wa.me` in a new tab. Number **TO CONFIRM**.

### Card
White, 1px `line`, 8px radius, 24px padding (20px at 390). Whole card is one link when it navigates; hover turns the border `navy-950` and underlines the title; focus rings the card. Disabled: not used. Loading: skeleton of icon, title and 2 lines. Error or missing image: §7 fallback. Empty: do not render the card.

### Header
- A white bar floating 16px from the top, aligned 24px outside the container, 72px tall at 1024+ and 64px below, 16px radius, `menu` shadow. Fixed; it never hides.
- Order: logo, Products (MegaMenu, which also holds Solutions), Services, Company (menu: About, Team, Customers, Careers, Resources, Contact), Blog, language link, "Request a demo" (44px).
- At 390: logo, "Request a demo" (44px), menu button (44x44, `aria-label="Open menu"`).
- Current page: `navy-950` text with 2px `navy-700` underline, `aria-current="page"`.

### MegaMenu
- Opens on click, Enter or Space; not on hover. Panel is the width of the bar, 8px below it, 40px padding, 16px radius, `menu` shadow, no border.
- Three groups: **Healthcare ERP** (Pharma, Medcare, Doctor EMR, LIMS, RIS), **Business suite** (HRMS, Financials, Retail POS, E-commerce), **Solutions** (Asset, Finance, Inventory, Procurement).
- Item: 40px icon tile, name, one line of text; min height 56px; hover `mist` fill. Footer row: "Compare all products".
- Escape closes and returns focus. Outside click closes. Loading, error and empty: none, links are static.

### MobileNav (under 1024)
- Sheet from the inline end, width `calc(100% - 32px)`, max 400px, `100dvh`, scrim `navy-950` at 48%.
- Rows 52px, 16px text. Products and Solutions are accordions. The language link is the last row. Bottom bar pinned: "Request a demo", "Talk to sales", padded by `env(safe-area-inset-bottom)`.
- Close button 44x44 top inline end. Page behind is `inert`; focus is trapped. `overscroll-behavior: contain`.

### Footer
White. The colour logo, 387px wide (200px at 390), over one row per group: Healthcare ERP, Business suite, Solutions, Company with social links. Group name on columns 1-3, links on 4-12, 1px `line` between rows, 44px link height. Last row: © year Innsof Pvt Ltd, Privacy, Terms, language. At 390 the group name sits above its links.


### Hero
- One h1 (max 8 words), one sentence (max 20 words), two actions. All visible at 1280x800. Text left; actions at the inline end of the sentence row.
- **Home:** navy top, then two product fields side by side, edge to edge: Medcare left, Pharma right. Each holds icon, name, one line and one screen, and links to its product page. The same medicine is marked in both; two lines drop to a white caption card on the seam. Crop to the matched row at 2.6:1 so it reads at about 10px or more. The caption card is fully visible at 1280x800. Both screens must show the same item, from demo data. At 390: Medcare, caption band, Pharma, with tighter crops.
- **Product:** `product-tint` ground, `display-s` h1, one screen across all 12 columns, cut by the bottom of the first screen. Pick a filled-in screen that proves the headline (Medcare: the consultation, with every department in its tabs), with sensible clinical values. Product icon 64px beside the h1 (48px above it at 390).
- Height at 1024+: home fits its content (under 900px at 1440); product `clamp(680px, 100svh, 1000px)`.
- Image is the LCP: `priority`, width and height set. Loading: `slate-200` block at the same ratio. Error: §7 fallback.


### ProductShowcase
- On the product's solid field. Tabs across the top in 4 columns (name and one line, 3px rule above, white when active), one screen below across all 12 columns at 2.1:1.
- `role="tablist"`; arrow keys move; the active tab is in the URL (`?screen=inventory`). At 390 tabs stack as names, only the active one shows its line, so tab and screen fit one view; the screen follows at 4:3.
- Hover: name underlined. Disabled tab: not used, remove it. Loading: keep the old screen until the new one decodes. Error: §7 fallback, tabs keep working. Empty: hide tabs when there is only one screen.
- **Medcare journey variant:** an ordered list of five numbered stops on one line: Patient portal, Reception and billing, OP consultation, Lab and radiology, Pharmacy. Passed stops are filled, the current one is white and bold. Its sentence, "Previous step" and "Next step" on columns 1-3, screen on 4-12. Line and screen fit one view at 1440x900. At 390 the stops scroll sideways. Never autoplays.

### RecordMap
All nine products, five and four, either side of a navy "One record" panel listing Sales, Stock, Purchasing, HR, Finance. A 2px line in each product's colour joins its icon to the panel. At 390 the panel comes first and one vertical line runs down the list.

### MatchedPair
Two screens side by side with the same row marked (3px, 8px radius) and one horizontal line joining the markers; caption below says where and when. Use only when the item and its number are identical on both screens. At 390 they stack without the line. Empty: leave the section out.


### BentoGrid
- 12 columns, 32px gap: 7+5, then 5+7, or 8+4 over 4+4+4. Lead tile has a screenshot, at least two tiles have visuals.
- Tile: `mist` fill, no border, 8px radius, 32px padding (24px at 390), h3, max 2 lines of text. Linked tiles use Card hover and focus. At 390 one column, lead first.
- Loading: tile-sized skeleton. Error: text stays, image falls back. Empty: under 3 items, use a two-column list instead.

### StickyNav (product pages)
Sticks below the floating bar, 64px, white to the top of the window, 1px bottom `line`. Links: Overview, Modules, Questions, Clients. Active link: `product-text` with 2px underline, set by scroll position, `aria-current="true"`. At 390 it scrolls sideways. Anchors clear both sticky bars through `scroll-padding-top` (§10); don't add `scroll-margin-top` as well, the two add up. Hide links whose section is empty. Hover underlines; no disabled, loading or error state.

### FAQ
Question is a `<button>` in an h3, min height 56px, 1px `line` between rows, Lucide `plus` that becomes `minus`. More than one can be open. First is open on load. Each has an anchor. Answer 68ch max. Empty: hide the section and its nav link. "Ask a question" links to `/contact`. Hover: `navy-700` text.

### Offices
In the closing navy band, under the call to action: five columns (two at 768, one at 390) with 1px `slate-700` rule, country, phone (`tel:` in E.164), address. One shared email in the heading row. No tabs, no map. The Contact page adds "Open in Maps". Missing field: omit the row. Numbers **TO CONFIRM**.


### Testimonial
Real quote only, max 45 words, cut at sentence ends. `display-s` size at weight 500, max 30ch, curly quotes, then client name and product used. Logo 40px tall once permission exists (**TO CONFIRM**). Sits directly on its band: no card, no avatar, no stars. One on product pages, matched to that product. At 390, two or more become a swipe row with "Previous" and "Next" buttons. Empty: hide the section.

### BlogCard
16:9 cover, category, h3 title (max 3 lines), date via `Intl.DateTimeFormat`. No border; the image has the 8px radius. Hover underlines the title. Missing cover: §7 fallback. Empty list: "No articles yet. See our products."

### JobCard
A full-width row, 1px `line` between rows, min height 88px: title, location, type, experience, "View role". Hover `mist` fill. Closed job: "Closed" label, still readable, no apply button. Empty: "No open roles right now. Send your CV and we'll keep it on file." (**TO CONFIRM** that HR agrees.) Load error: "Roles didn't load. Refresh the page or email info@innsof.com."

### DemoForm
- Step 1: business type, products of interest, number of branches. Step 2: name, work email, mobile, company, country, message (optional). Progress reads "Step 1 of 2".
- Fields 48px tall, 16px text, visible label above, 8px radius, hint below. Focus: 2px `ring` outline. Error: 1px `destructive` border, icon and message below the field.
- `autocomplete`, `type`, `inputmode` and `name` on every field. Mobile accepts spaces and `+`. Country is a native `<select>` with set text and background colours.
- Submit stays enabled until the request starts. On failure focus the first bad field and keep all input. Server error: "Your request wasn't sent. Try again, or message us on WhatsApp."
- Success replaces the form with an h2, what happens next, and "Talk to sales"; focus moves to that h2. Response time **TO CONFIRM**. Warn before leaving with unsaved input.
- Contact and job application forms use the same parts. CV upload: PDF or DOCX, 5MB max, shows file name, size and "Remove".

## 6. Page recipes

Order is the same at both sizes. "1440" gives the layout, "390" the difference. Bands alternate white and mist; one navy band at the top (home) and one at the close. No two solid fields touch, except in the home hero.

**Home**
| # | Section | 1440 | 390 |
|---|---|---|---|
| 1 | Hero: Medcare and Pharma, one medicine | 6 + 6 fields | stacked, caption between |
| 2 | RecordMap, white | 5 products, panel, 4 products | panel, then one list |
| 3 | ProductShowcase, Pharma field | 4 tabs over a full-width screen | tabs stack, screen 4:3 |
| 4 | MatchedPair, mist: one batch in two places | 6 + 6 | stacked |
| 5 | Testimonial (Raf Healthcare) and stats, white | quote, then 4 across with 1px dividers | quote, then 2 x 2 |
| 6 | Services, 4 rows, mist | title 1-5, text 6-12 | stacked |
| 7 | Latest articles, white | one lead, two smaller | one column |
| 8 | Closing call with Offices, navy | heading, actions, 5 columns | buttons full width, one column |

**Product** (all 9): 1 Hero with single screen, 2 StickyNav, 3 ProductShowcase on the product's field (**Medcare:** the journey; products without a field use `mist`), 4 More modules as 7+5 when large real screens exist, otherwise ruled rows (title 1-5, text 6-12), 5 Testimonial on `product-tint` if matched, 6 FAQ (heading 1-4, list 5-12), 7 two related products, 8 Closing call with Offices and brochure link. 390: splits stack text first; StickyNav scrolls.

**Solution:** 1 Hero with illustration or screen, 2 Icon feature grid (3 across; 1 at 390), 3 Module diagram (§8; vertical at 390), 4 Screens as ProductShowcase tabs, 5 Products that include it, 6 Closing call.

**Service:** 1 Hero, no image, h1 on columns 1-8, 2 What we do (2 columns), 3 Related solutions as rows, 4 Testimonial if matched, 5 Closing call. Overview page: hero then 4 rows linking to each service.

**Blog post:** 1 Title, date, author, 2 Cover 16:9 columns 2-11, 3 Article 68ch centred, with a contents list on columns 1-3 at 1280+, 4 "First published on LinkedIn" link where true, 5 Two related posts, 6 Closing call. 390: contents list is a closed disclosure above the article.

**Careers:** 1 Hero, no image, 2 Open roles as JobCards, 3 How we hire (**TO CONFIRM**, omit until supplied), 4 "Send your CV". Role page: title, facts row, description (68ch), application form.

**Contact:** 1 h1 and one line, 2 Form (columns 1-7) beside WhatsApp, email and phone (9-12), 3 Offices. 390: WhatsApp and phone buttons come before the form.

**Demo:** 1 h1 and one line, 2 DemoForm (1-7) beside a real screen and "What you'll see" list (8-12). Header shows only logo and language. 390: form first, screen hidden.

**Other page types in plan.md §3**
| Page | Sections |
|---|---|
| About | hero, who we are, vision and mission, five values as rows, stats, leadership, offices, closing call |
| Team | h1, leadership with bios (5+7 splits), team grid (4 across, 2 at 390), closing call |
| Products index | h1, filter by group (in URL), nine cards, six ERP benefits as a list, closing call |
| Industries (phase 2) | Product recipe without StickyNav; accent `navy-700` |
| Customers | h1, testimonials as full-width rows, closing call |
| Blog index | h1, lead post 8+4, then 3 across, 12 per page with numbered links |
| Resources | h1, brochures as rows (name, PDF, size, "Download"), videos with captions and transcript |
| Medcare video | h1, player, transcript, "Request a demo"; must keep the old QR-code URL working |
| Privacy, Terms | h1, updated date, contents list, 68ch text |
| 404 and error | what happened, link to products, "Talk to sales" |
| `/ar/...` | same recipes under §9 rules |

## 7. Imagery

- **Screens:** real product only, exported at 2400px wide or more, served as AVIF or WebP through `next/image`. At launch show at most 0.5x the pixel width. Demo data only. **Crop out** client and branch names, supplier names, cost prices, patient contact details, staff names. The preview uses crops of the current module screens (2,400px) and walkthrough video (1,680px): replace the video ones before launch.
- **Frame:** none. 8px radius and `frame` shadow. No bezel, browser dots, address bar or device. Markers and lines sit over a screen; the screen itself is never edited.
- **Ratios:** screens 2.1:1, 4:3 at 390; blog covers 16:9; team 4:5.
- **Crops:** show one task. Text inside must render at 11px or larger; at 390 use a dedicated tighter crop, not a shrunken full screen.
- **Icons:** Lucide, 1.75px stroke, 20px in text, 24px in tiles. Product letter icons stay; recolour E-commerce and RIS to their new accents.
- **People:** real Innsof staff only, plain background, 4:5. No photo: initials on `mist`.
- **Missing image:** `mist` block at the same ratio with the product icon at 40px and the name in `small`. Never a broken image or a grey box alone.
- **Alt text:** say what the screen shows ("Pharma dashboard showing sales by hour"). Decorative images take `alt=""`.

## 8. Motion

**What moves and why**
1. Motion must do one job: feedback, show where something came from, show a state, or explain the product. Otherwise it doesn't ship.
2. The more often it is seen, the less it moves. Scrolling, typing, link hovers and page changes do not animate. No Lenis.
3. **Keyboard actions are instant.** A menu, tab or accordion used by keyboard changes in 0ms.
4. Enter with `--ease-out`, move on screen with `--ease-in-out`. Never `ease-in`, never bounce, except after a flick.
5. Only `transform` and `opacity`. One exception: accordion height.
6. Everything can be interrupted. Use CSS transitions; use springs only for things dragged by finger.
7. The h1, hero text and hero image are visible in the first paint. They never fade in.
8. Content is visible without JavaScript. Reveals run once and never on elements already in view at load.

**Every animation on the site.** Reduced motion applies under `prefers-reduced-motion: reduce`.

| Element (term) | Trigger | Property and distance | Duration | Easing | Reduced motion |
|---|---|---|---|---|---|
| Section (scroll reveal) | 15% in view, once | opacity 0 to 1, translateY 8px to 0 | 240ms | `ease-out` | none, shown at once |
| Group of items (stagger) | with its section | same; 40ms apart, first 5 items only | 240ms each, 400ms total | `ease-out` | none |
| Stats (number ticker) | 50% in view, once | text counts from 0 to value; tabular; real value is in the HTML and read by screen readers | 800ms | `ease-out` | final value |
| Mega menu open (origin-aware) | click | opacity 0 to 1, translateY -8px to 0, origin at trigger | 200ms | `ease-out` | opacity 120ms |
| Mega menu close | click, outside click | opacity to 0, translateY to -4px | 150ms | `ease-out` | opacity 100ms |
| Mega menu switch (crossfade) | click another trigger | opacity of contents, panel stays still | 150ms | `ease-out` | same |
| Mobile nav open (slide in) | tap | translateX 100% to 0; scrim opacity 0 to 1 | 300ms | `ease-drawer` | opacity 150ms, no slide |
| Mobile nav close | tap, Escape* | translateX to 100% | 220ms | `ease-drawer` | opacity 120ms |
| Mobile nav drag (swipe to dismiss) | finger | follows 1:1 after 10px; closes past 40% or at 500px/s | spring 0.3s, bounce 0 | spring | drag works, then fades 120ms |
| FAQ (accordion) | click | height 0 to auto, answer opacity 0 to 1 | 200ms | `ease-out` | height instant, opacity 120ms |
| FAQ icon | click | vertical bar scaleY 1 to 0 | 200ms | `ease-out` | instant |
| Tab underline (continuity) | click | translateX and scaleX to new tab | 200ms | `ease-in-out` | instant |
| Tab panel (crossfade) | click | opacity 0 to 1, no movement | 150ms | `ease-out` | same |
| Home hero lines (line drawing) | page load, once | scaleY 0 to 1 from the marked row; row and card are already visible | 500ms | `ease-in-out` | complete at once |
| Medcare journey (direction-aware) | step click | screen opacity 0 to 1, translateX 8px from the direction of travel | 250ms | `ease-out` | opacity 150ms |
| Module diagram lines | 40% in view, once | scaleX or scaleY 0 to 1 from the source node | 400ms each, 80ms apart, 1200ms total | `ease-in-out` | complete at once |
| Module diagram nodes (scale in) | when its line lands | opacity 0 to 1, scale 0.95 to 1 | 200ms | `ease-out` | complete at once |
| Button (press feedback) | pointer down | scale 1 to 0.98 | 120ms | `ease-out` | colour only |
| Button, link, card (hover) | hover | colour, border, background | 120ms | `ease-hover` | same |
| Field error (fade in) | failed submit or blur | message opacity 0 to 1; space already reserved; no shake | 150ms | `ease-out` | same |
| Form spinner (loop) | after 200ms of waiting | rotate 360deg | 700ms per turn | linear | static icon and "Sending…" |
| Form success (crossfade) | response | form out 100ms, message in 200ms | 300ms | `ease-out` | same |
| Demo step change (direction-aware) | "Next" or "Back" click | opacity, translateX 8px | 200ms | `ease-out` | opacity 120ms |
| Swipe rows (momentum) | finger or buttons | Embla drag 1:1, snaps to the projected slide, resists at the ends | spring 0.4s, bounce 0 | spring | buttons jump instantly |

\* Escape is a keyboard action, so it closes in 0ms.

**Gestures:** track from the grab point with pointer capture; ignore a second finger; turn off text selection while dragging; hand release speed to the spring; a moving sheet can be caught and reversed. Every gesture has a button that does the same thing.
**Performance:** use Motion 14.2 or later, or full `transform` strings. No `will-change` unless a dropped frame is measured. Loops stop off screen.
**Check on a real phone:** sheet drag, swipe rows, journey stops. Browser emulation can't show these faults.

## 9. RTL and Arabic

Set `lang="ar" dir="rtl"` on `<html>`. Build with logical properties so one component serves both.

| Mirrors | Does not mirror |
|---|---|
| Layout, columns, text alignment, header order | Logo, product screenshots, photos, video |
| Arrows, chevrons, "Next" and "Previous" icons | Checks, plus and minus, phone, WhatsApp, play, clocks |
| Active step rule, breadcrumbs, progress | Charts and numbers inside screens |
| Sheet side, tab order, swipe direction | Media player timeline |
| Record map, matched pair, journey line | Home hero: Medcare stays left of Pharma |

- **Mixed text:** wrap Latin names, emails and codes in `<bdi>`. Brand names stay Latin with `translate="no"`: "Innsof Pharma", "Medcare".
- **Phone numbers, emails, URLs:** `dir="ltr"` inside `<bdi>`, aligned to the start. Email, phone and URL inputs are `dir="ltr"`; name and message inputs use `dir="auto"`.
- **Numbers:** Western digits (0-9) in both languages, with `Intl.NumberFormat('ar-QA-u-nu-latn')`. "20+" is wrapped in `<bdi dir="ltr">`. Dates: `Intl.DateTimeFormat('ar-QA-u-nu-latn', { timeZone: 'Asia/Qatar' })`, so server and browser agree. Digit style **TO CONFIRM** with Arabic readers.
- **Punctuation:** Arabic comma `،`, semicolon `؛`, question mark `؟`, quotes `«…»`.
- **Untranslated text** (article titles, quotes): wrap in `<bdi lang="en">` so its punctuation stays in place; it still aligns to the page start.
- **Language choice:** from the URL, then `Accept-Language`. Never from IP address. Always show the switch.
- **Length:** allow 30% longer text; no fixed-width buttons.
- **Screenshots:** use Arabic product screens if the product has them (**TO CONFIRM**), else English with an Arabic caption.

**Animations that flip:** mobile nav slide and drag, tab underline, Medcare journey, demo step change, diagram horizontal lines (origin), swipe rows. Multiply X by -1 for RTL. **Do not flip:** anything vertical, scale, opacity, count-up.

## 10. Accessibility and UX

Target **WCAG 2.2 AA**.

**Structure**
- One h1; heading levels never skip. "Skip to main content" is the first focusable item. Landmarks: header, nav, main, footer.
- Links navigate, buttons act. No click handlers on `div`. Icon-only buttons have `aria-label`; decorative icons have `aria-hidden="true"`.
- Preload the two Plex files used above the fold. Every image has width, height and alt. Below the first screen: `loading="lazy"`.

**Keyboard and focus**
- Everything works by keyboard. Focus follows visual order. `:focus-visible` ring from §5; never remove an outline without it.
- `scroll-padding-top: 140px` at 1024+ and 128px below, so sticky bars never hide the focused item.
- Escape closes menus and sheets and returns focus to the trigger. Tabs and steps use arrow keys, Home and End.

**Touch and phones (390px)**
- Targets 44x44px or more, 8px apart. Text links inside a paragraph are exempt.
- Fields are 16px text, so iOS doesn't zoom. Never `maximum-scale=1` or `user-scalable=no`.
- `viewport-fit=cover`; pad pinned bars with `env(safe-area-inset-*, 0px)`. `100svh` for heroes, `100dvh` for sheets, never `100vh`.
- `touch-action: manipulation` on controls, `pan-y` on swipe rows. `-webkit-tap-highlight-color: transparent` with a pressed state on every control.
- `user-select: none` on controls only. Addresses, phones and prices stay selectable.
- `overscroll-behavior: contain` in sheets. On `<html>`, `none` only under `(pointer: fine)`, so phones keep pull-to-refresh.
- Hover never hides content or an action. `theme-color` is `#0F1F3D` on home, the hero ground elsewhere; `color-scheme: light`.
- No sideways page scroll at 320px or at 400% zoom.

**Forms**
- Every field has a visible label. Placeholders are examples ending in `…`, never the label.
- Check on blur after the first submit. Errors say the fix: "Enter an email like name@company.com". Link them with `aria-describedby` and `aria-invalid`.
- Status messages use `aria-live="polite"`. Paste always works. `spellcheck="false"` on email. Mark optional fields, not required ones.
- Consent checkbox: label and box are one target, unticked by default.
- Spam check is Turnstile in managed mode; no puzzle as the only route. Always show the WhatsApp alternative.

**Content**
- Tabs, filters, steps and open FAQs are in the URL. Long names wrap (`overflow-wrap: anywhere`), flex children have `min-width: 0`.
- Empty lists show a sentence and one next action. Errors say what happened and what to do.
- Video has captions, a transcript and no autoplay. Nothing flashes.

## 11. Tailwind v4 theme

Font variables come from `next/font` on `<html>`: `--font-plex` and `--font-plex-arabic`.

```css
@import "tailwindcss";

@theme {
  --color-background: #FFFFFF;
  --color-foreground: #0F1F3D;
  --color-muted: #F4F7FB; --color-muted-foreground: #4A5A75;
  --color-card: #FFFFFF; --color-card-foreground: #0F1F3D;
  --color-popover: #FFFFFF; --color-popover-foreground: #0F1F3D;
  --color-primary: #D13800; --color-primary-hover: #B83100; --color-primary-active: #9E2A00; --color-primary-foreground: #FFFFFF;
  --color-secondary: #FFFFFF; --color-secondary-foreground: #0F1F3D;
  --color-accent: #F4F7FB; --color-accent-foreground: #0F1F3D;
  --color-link: #1B449C;
  --color-inverse: #0F1F3D; --color-inverse-raised: #1B2F55; --color-inverse-foreground: #FFFFFF; --color-inverse-muted: #B9C6DC;
  --color-border: #D9E1EC;
  --color-input: #7485A0;
  --color-placeholder: #5F6E88;
  --color-ring: #1B449C;
  --color-disabled: #E6EBF3; --color-disabled-foreground: #4A5A75;
  --color-destructive: #B3261E; --color-destructive-muted: #FDF1F0;
  --color-success: #1A6B3C; --color-success-muted: #EEF8F1;
  --color-brand-orange: #EF4100;
  --color-brand-cyan: #00AEEF;

  --text-display: clamp(2.5rem, 1.35rem + 4.6vw, 5.25rem); --text-display--line-height: 1.08; --text-display--letter-spacing: -0.025em; --text-display--font-weight: 600;
  --text-display-s: clamp(2.25rem, 1.6rem + 2.7vw, 4rem); --text-display-s--line-height: 1.12; --text-display-s--letter-spacing: -0.025em; --text-display-s--font-weight: 600;
  --text-h2: clamp(2rem, 1.5rem + 2vw, 3.25rem); --text-h2--line-height: 1.08; --text-h2--letter-spacing: -0.025em; --text-h2--font-weight: 600;
  --text-h3: clamp(1.25rem, 1.15rem + 0.45vw, 1.5625rem); --text-h3--line-height: 1.25; --text-h3--letter-spacing: -0.01em; --text-h3--font-weight: 600;
  --text-lead: clamp(1.125rem, 1.07rem + 0.25vw, 1.3125rem); --text-lead--line-height: 1.5;
  --text-body: 1rem; --text-body--line-height: 1.6;
  --text-article: 1.125rem; --text-article--line-height: 1.7;
  --text-label: 1rem; --text-label--line-height: 1.4; --text-label--font-weight: 500;
  --text-small: 0.875rem; --text-small--line-height: 1.5;

  --spacing: 0.25rem;
  --spacing-section: clamp(4.5rem, 9vw, 8.5rem);
  --container-page: 90rem; /* includes 64px gutters: 1312px of content */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --shadow-menu: 0 8px 24px rgb(15 31 61 / 0.12);
  --shadow-frame: 0 24px 48px -16px rgb(15 31 61 / 0.24); --shadow-frame-dark: 0 24px 48px -16px rgb(4 10 24 / 0.6);

  --ease-in: initial; /* removed on purpose, see section 8 */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-hover: ease;
}

@theme inline {
  --font-sans: var(--font-plex), var(--font-plex-arabic), system-ui, sans-serif;
  --color-product: var(--product); --color-product-text: var(--product-text); --color-product-tint: var(--product-tint); --color-product-field: var(--product-field);
}

:root {
  color-scheme: light;
  --dur-press: 120ms; --dur-fade: 150ms; --dur-ui: 200ms; --dur-reveal: 240ms; --dur-sheet: 300ms; --dur-count: 800ms;
  --stagger: 40ms;
  --travel: 8px;
  --dir: 1;
  --product: #1B449C; --product-text: #1B449C; --product-tint: #F4F7FB;
}
[dir="rtl"] { --dir: -1; }
[data-product="pharma"]     { --product: #582ED3; --product-text: #582ED3; --product-tint: #F2EEFD; --product-field: #582ED3; }
[data-product="medcare"]    { --product: #D000BB; --product-text: #B800A6; --product-tint: #FDEFFB; --product-field: #8F0082; }
[data-product="hrms"]       { --product: #168D4F; --product-text: #137A44; --product-tint: #EDF7F1; }
[data-product="ecommerce"]  { --product: #8A5A00; --product-text: #8A5A00; --product-tint: #FBF4E6; }
[data-product="pos"]        { --product: #1672C9; --product-text: #1264B1; --product-tint: #EDF5FC; }
[data-product="emr"]        { --product: #E33B3B; --product-text: #C22525; --product-tint: #FDF0F0; }
[data-product="financials"] { --product: #130CB7; --product-text: #130CB7; --product-tint: #EFEFFC; }
[data-product="ris"]        { --product: #0F766E; --product-text: #0F766E; --product-tint: #EBF6F5; }
[data-product="lims"]       { --product: #9609CC; --product-text: #9609CC; --product-tint: #F8EEFC; }

@layer base {
  html { -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; scroll-padding-top: 128px; }
  @media (width >= 64rem) { html { scroll-padding-top: 140px; } }
  @media (pointer: fine) { html { overscroll-behavior: none; } }
  html, body { overflow-x: clip; }
  body { background: var(--color-background); color: var(--color-foreground); font-synthesis: none; }
  h1, h2, h3 { text-wrap: balance; overflow-wrap: break-word; }
  p { text-wrap: pretty; }
  :focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
  .bg-inverse :focus-visible, .bg-product-field :focus-visible { outline-color: #FFFFFF; }
  input, select, textarea { font-size: 1rem; }
  button, a, summary { touch-action: manipulation; }
}
/* Unlayered on purpose: must beat the text-* utilities. */
:lang(ar) { letter-spacing: 0 !important; }
:lang(ar) :is(h1, .text-display) { line-height: 1.3; }
:lang(ar) :is(h2, .text-h2) { line-height: 1.35; }
:lang(ar) :is(h3, .text-h3) { line-height: 1.5; }
:lang(ar) :is(p, li, .text-lead, .text-body) { line-height: 1.8; }
:lang(ar) .text-article { line-height: 1.9; }
```

## 12. Open decisions

| # | Decision | Until then |
|---|---|---|
| 1 | New product screens, 2400px wide, clean demo data, no client details | safe crops of current screens and video |
| 2 | Reversed logo for navy | logo only on white (bar, footer) |
| 3 | WhatsApp number: one or per country | button links to `/contact` |
| 4 | Stats: 20+ years, 1000+ users, 10+ products, 5+ countries (the site lists 9 products and 5 countries) | hidden in production |
| 5 | Permission for client names and logos | names only, as on the current site |
| 6 | Office phone numbers and addresses | values in `docs/content/` |
| 7 | Hero copy, Arabic translation and digit style, reviewed by a native speaker | proposals only |
| 8 | Demo response time, CV retention, hiring steps | omitted |
| 9 | Recoloured E-commerce and RIS icons used outside the website | website only |
| 11 | Permission to show real medicine names (Panadol, Dermatix) and the photo on the token screen | preview only |
| 10 | Arabic screens in the product | English screens, Arabic captions |
