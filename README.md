# Notarybd.com: homepage

TanStack Start, React 19, Tailwind CSS 4, Nitro and [Liquid Glass UI](https://liquidglass.onemorethink.dev). Needs Node 22+ and pnpm. Same dark glass style as the mrichowdhury.com homepage, in the navy and sky blue of the Notarybd logo.

    pnpm install
    pnpm dev        # http://localhost:3000
    pnpm build
    pnpm typecheck

## Editing
- Fees, document lists, steps, questions, offices and links are in `src/content.ts`. Change a fee there and the calculator and table both follow. The "from" prices are also written in `Hero.tsx` and in the page description in `src/routes/index.tsx`.
- Headings and short texts are in the matching file in `src/components`.
- Theme colours are at the top of `src/styles/app.css`. The line patterns are SVG files in `public/images` with their own colour.
- `also` in the document lists holds other words people may type for the same document.
- `src/components/liquid-glass` is the kit's own code (MIT), copied unmodified. Do not edit it; use props and classes.
- Page buttons that can scroll under the header carry `data-glass-skip`, so they do not show through its glass. Give new ones the same.
- `@ui-sdk/core` and `@ui-sdk/react` are pinned beta versions required by the kit. Do not bump them separately.

## Deploying to Vercel
Run `npx vercel` in this folder, or push to GitHub and import the repo (framework preset: TanStack Start). No environment variables or vercel.json needed.

## Notes
- Registration, login, document checking and inner pages still open on the current notarybd.com.
- The logo's black lettering is recoloured white for the dark background.
- The seal is a sample drawn for this site, not a notary public's official seal. The QR code opens the live document checker.
