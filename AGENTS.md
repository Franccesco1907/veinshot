<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Veinshot — agency site

Landing page of Veinshot, a software consultancy. Brand promise: "Directo a la vena" in Spanish, "Straight to the point" in English, where "to the vein" sounds like injecting drugs. English at `/`, Spanish at `/es`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Vitest.
- npm. Fonts through `next/font`: Sofia Sans (text) and Sofia Sans Extra Condensed 900 (headlines).
- No animation library: CSS animations, plus one small client hook that draws the vein.

## Commands

- `npm run dev`: local server.
- `npm run verify`: typecheck (generates the route types first), lint, tests and build.
- `npx vitest run src/features/vein`: one folder of tests.

## Architecture

- Feature-based: `src/features/<feature>/`. Routes in `src/app/` only compose components.
- `features/landing`: sections, illustrations and copy. `content/es.ts` and `content/en.ts` implement `LandingContent` in `types.ts`; texts that change with the language never live in a component.
- `features/vein`: the vein that crosses the page (below).
- `features/locale-routing`: `/`, `/en` and `/es` with the language cookie. Used by `src/proxy.ts`.
- Server Components by default. `"use client"` only for what measures, observes or plays.
- Each section has a CSS Module next to it with its own layout. Tailwind holds the tokens and the `display` and `gutters` utilities. Styles shared by several sections (`Capsule`, `ButtonLink`) sit in `@layer components`, so a section can override them.

## The vein

Sections do not draw the vein: they say where it goes. A `TrunkAnchor` or a `BranchAnchor` is an empty element that carries a position for wide screens and another for compact ones. `VeinCanvas` reads them, and the drawing follows any change of layout.

- `geometry.ts` (curves, widths), `network.ts` (anchors to vessels), `intro.ts` (load sequence) and `gauge.ts` are pure and tested. Change them test first. `measure.ts` reads the anchors from the DOM and `useVeinNetwork.ts` decides when.
- Trunk anchors join in document order. A branch names its trunk point with `from` (it leaves the trunk) or `to` (it flows into it).
- `gauge` marks the trunk points of the process, where the vein fills with the scroll.
- Load sequence: the trunk grows to the anchor with `introEnd`, each branch follows, and an element with `data-vein-capsule="<anchor id>"` opens after its `--open-delay`. `data-vein-phase` on the root says `pending`, `intro` or `ready`.
- `data-vein-front` marks the project stack: the vein passes over the bands until `data-vein-front-end`. The bands stick, so the branch that feeds each window is CSS (`.band::after`).
- To move the vein, move an anchor. Never position an SVG path by hand.

## Design system

Tokens live in `src/app/globals.css`. No hex or `var()` inside `className`.

| Token | Role |
| --- | --- |
| `arterial` | The vein, the main action and the dose. `arterial-deep` is its pressed state |
| `wine` | Main surface |
| `ink` | Dark surface and text on light |
| `petal`, `bone` | Light surfaces; `bone` is also the text on dark |

The page looks the same in light and dark mode. The compact layout starts at 900px.

### Art direction

1. One vein runs from the logo to the contact button and joins everything. It never crosses text.
2. Flat shapes. No gradients, shadows, gloss, needles, skin or anatomy.
3. Solutions and products are shown inside capsules.
4. Each project has a full-screen band with its own colour (`Work.module.css`; its drawing in `illustrations/projects.tsx` repeats it). All of them get the same space, and none is presented as the centre of the company.
5. Order of the projects: the order in which they will be finished.
6. Motion has a reason: the vein opens on load, a drawing plays when it is reached, the process fills with the scroll. `prefers-reduced-motion` shows everything still and complete.
7. The logo is Veta: a block of ground, the vein of ore that crosses it, and a straight shaft that lands where the vein bends into a V. It is drawn in `Logo.tsx` and, simplified for 16 px, in `src/app/icon.svg`. No syringes: it is a vein of ore, not a blood vessel. `public/og-*.png` (1200x630) shows the hero and has to be captured again when the hero or the logo changes.

### Copy

- Only facts that can be checked. No invented clients, figures or testimonials.
- Sentence case in the content files; the capitals of the headlines are CSS. Spanish is neutral, with "tú".
- The visa service always carries its note: it is independent and not affiliated with the U.S. government.
- The chatbot is credited to the AnyoneAI team.

## Code conventions

- Named imports only, no `import React`. React Compiler is off: use `useMemo` or `useCallback` only where a stable reference or an expensive computation needs it.
- Comments, identifiers and docs in English.
- Conventional commits. No AI attribution in commits.
