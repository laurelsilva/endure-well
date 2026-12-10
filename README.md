# EndureWell

A text-focused migration of [endure-well.com](https://www.endure-well.com), built with Next.js App Router and shadcn/ui. The site preserves the original page content, resource PDFs, contact information, and legacy route redirects.

Repository: [laurelsilva/endure-well](https://github.com/laurelsilva/endure-well).

## Stack

| Package | Version |
| --- | --- |
| Next.js | 16.5.1 |
| React and React DOM | 19.3.1 |
| shadcn/ui CLI | 4.24.1 |
| Base UI | 1.9.0 |
| Tailwind CSS | 4.3.3 |
| pnpm | 12.26.0 |

The UI uses the shadcn/ui Base Nova neutral theme, Lora headings, Geist body text, and Lucide icons. `pnpm-lock.yaml` records the complete dependency versions.

## Run locally

Use Node.js 22 and the pnpm version specified in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are required.

## Validate

```sh
pnpm validate
```

This runs ESLint, TypeScript checking, and a production build.

## Content

Page content lives in `src/app/*/page.tsx`. Shared navigation and footer components live in `src/components`, and the navigation links live in `src/lib/nav.ts`. The original worksheets are in `public/s`.

Every page uses `PageLayout` and `PageHeader` from `src/components/page-layout.tsx`. The header, pages, and footer share a 72rem container with responsive gutters. Width, section spacing, and heading styles are defined in `src/app/globals.css`; use these shared styles when adding pages. Card titles accept `as="h2"` for top-level topics and default to `h3` within a section. FAQ questions use `h2`, or `headingLevel={3}` beneath a section heading.

The site includes the home page, Our Approach, Meet Kelsey, Psychotherapy, Sport Psychology & Mental Performance Coaching, CMPC Mentorship, Consulting, both FAQ pages, Partners, Resources, Contact, Privacy Practices, and No Surprises Act.

`next.config.ts` redirects `/home`, `/about`, `/services-1`, `/faqs`, and `/partners-resources` to their current pages.

## Deploy to Vercel

Import this GitHub repository into Vercel with `main` as the production branch. `vercel.json` selects Next.js and uses Corepack to run the pinned pnpm version for installation and builds. The Node.js version is pinned in `package.json`.

For a linked project, deploy from the repository root:

```sh
vercel --prod
```
