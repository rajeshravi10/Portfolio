# Rajeshkumar R portfolio

One-page portfolio built with React, TypeScript and Vite.

    npm install
    npm run dev       # local development
    npm run lint
    npm run build     # type check and production build into dist/
    npm run preview   # serve the production build

All text lives in `src/data/`. The resume is `public/Rajeshkumar R Resume Frontend.pdf`; keep the file name when you replace it.

## Structure

    src/
      components/
        common/       shared building blocks: Avatar, Button, Card, Section, Reveal, Tabs, GradientText, Orb, BackToTop
        Header/       one folder per page section, holding the section,
        Hero/         its own sub-components, their styles and an index.ts
        ...
      assets/         images used by components
      data/           all page text, typed
      hooks/          useTheme, useScrolled, useStreamDemo
      styles/         theme variables and global styles
      utils/          small helpers

- Import with the `@/` alias, for example `import { Card } from '@/components/common'`.
- A component used by one section stays in that section's folder. Once a second section needs it, move it to `common/`.
