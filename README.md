# Veinshot

Site of Veinshot, a software consultancy: [veinshot.com](https://veinshot.com). English at `/`, Spanish at `/es`.

## Run it

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Check it

```bash
npx next typegen   # only on a clean clone
npm run verify     # typecheck, lint, tests and build
```

## Change it

| To change | Edit |
| --- | --- |
| Copy, projects and their order | `src/features/landing/content/es.ts` and `en.ts` |
| A section | `src/features/landing/components/<Section>.tsx` and its `.module.css` |
| The path of the vein | the anchors of each section |
| Colours and gutters | `src/app/globals.css` |
| Fonts | `src/app/[lang]/layout.tsx` |
| The logo | `src/features/landing/components/Logo.tsx` and `src/app/icon.svg` |

[AGENTS.md](AGENTS.md) explains the architecture, the vein and the art direction.
