# Innsof website v2

The new innsof.com, in English and Arabic. Built with Next.js 16, React 19, Tailwind CSS 4 and next-intl.

## Start

Needs Node 24 and pnpm 12.

    pnpm install
    pnpm dev          # http://localhost:3000, Arabic at /ar

## Check

    pnpm lint
    pnpm typecheck
    pnpm test
    pnpm build
    pnpm test:e2e     # uses the build above and Google Chrome

## Where things are

| Folder | Contents |
|---|---|
| `src/app/[locale]` | Pages |
| `src/components` | Layout, page sections and the live product screens |
| `src/content` | Page content in both languages |
| `src/messages` | Interface text in both languages |
| `src/config` | Site settings and redirects from the old site |
| `src/styles` | Design tokens and styles |
| `docs/design-preview` | The approved design |

Read `DESIGN.md` before changing the interface. `plan.md` has the site map, phases and open decisions.

## Forms

The demo, contact and application forms need the three email settings in `.env.example`. Without them, visitors are told
that their message wasn't sent, and the server log says which settings are missing. Tests use a fake email service.

## Launch

Copy the names in `.env.example` to the host. `SITE_LIVE=true` lets search engines in and hides unconfirmed content.
Set it before building.
