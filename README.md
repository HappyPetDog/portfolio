# Yuki — Personal Portfolio

A single-page portfolio built with Angular 19, SCSS, and Supabase Storage.
The design direction is a **traditional long-scrolling portfolio** split into
seven full-width sections: alternating pastel sage/periwinkle/lavender washes,
rounded cards, soft illustrations, generous spacing, and purple as the
interactive accent. Cards and grids are used inside sections, but the page
itself stays a continuous vertical scroll rather than a bento or slide deck.

## Stack

- **Angular 19** — standalone components, signals, `afterNextRender`
- **SCSS** — design tokens, shared mixins, component-scoped styles
- **Supabase Storage** — public portfolio images and the resume, via
  `@supabase/supabase-js`
- **Vercel** — static deployment target

## Project structure

```text
src/
├── app/
│   ├── core/
│   │   ├── models/portfolio.models.ts
│   │   └── services/
│   │       ├── asset.service.ts      # Supabase Storage URLs + caching + fallback
│   │       └── theme.service.ts      # light/dark mode
│   ├── shared/
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   ├── section-heading/
│   │   │   ├── icon/
│   │   │   ├── asset-image/
│   │   │   └── social-links/
│   │   └── directives/reveal.directive.ts
│   ├── features/
│   │   ├── home/
│   │   ├── about/
│   │   ├── skills-experience/
│   │   ├── projects/
│   │   ├── purpose-service/
│   │   ├── hobbies/
│   │   └── contact/
│   ├── data/portfolio.data.ts
│   ├── app.component.*
│   └── app.config.ts
├── assets/
│   ├── documents/resume-placeholder.pdf
│   └── images/...
├── environments/
│   ├── environment.ts
│   └── runtime-environment.js
└── styles/
    ├── _tokens.scss
    ├── _mixins.scss
    └── _base.scss

supabase/
└── storage-policies.sql   # public-read-only bucket policies
```

Content is separated from presentation. Update projects, skills, experience,
hobbies, YFC responsibilities, navigation, and links in
`src/app/data/portfolio.data.ts`.

## Run locally

Requirements: Node.js 20.11+ or 22.14+ and npm.

```bash
npm install
cp .env.example .env      # optional until Supabase is configured
npm start                 # runs inject-env, then ng serve
```

Open <http://localhost:4200>. Without Supabase credentials the site renders
with the local fallback images and the resume placeholder.

Other commands:

```bash
npm run build             # writes runtime env, then a production build
npm test                  # Karma/Jasmine unit tests
```
