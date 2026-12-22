# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

Eerdere wijzigingen (vóór oktober 2026) staan alleen in de git-geschiedenis.

## [Unreleased]

## [2026-12-22]

### Toegevoegd
- `robots.txt` (alles open, verwijst naar de sitemap) en een sitemap via `@astrojs/sitemap`.

### Gewijzigd
- `site` is nu `https://www.rienbexkens.com`: canonical, Open Graph en JSON-LD verwijzen naar het adres waar de site echt draait.
- Footer en HTML-comment: "website by mieras.xyz" met link naar https://mieras.xyz/, in plaats van allthis.digital.
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--rienbexkens.netlify.app`), gebundelde releases naar `main`. Branch protection op `staging`.
- `netlify.toml`: geen build bij commits met alleen documentatie.
- `netlify.toml`: buildcommando `npm ci && npm run build`, zodat Netlify precies de versies uit de lockfile gebruikt.

### Beveiliging
- Astro 4.0.2 → 7.5.3: `npm audit` gaat van 33 meldingen (3 kritiek, 20 hoog) naar 4 middelzware, alleen in build-tooling (`svgo`).

### Opgelost
- `prefers-reduced-motion` schakelt vloeiend scrollen nu echt uit: de regel in `global.css` gebruikte `:global()`, wat in gewone CSS niet werkt.
- `SectionAbout.astro`: ongeldige regel `color: var(--clr-white;);` weggehaald. Door die regel liet Astro 7 de hele stijl van het fotobijschrift vallen.

### Verwijderd
- Ongebruikte pakketten: `gsap`, `mouse-follower`, `p5.grain`, `sass`, `postcss`, `postcss-sorting`, `prettier-plugin-svelte` en `prettier-plugin-tailwindcss`.
- Ongebruikte componenten: `Cursor.astro`, `cursor.scss` en het lege `Carousel.astro`.

### Onderhoud
- Dependabot slaat TypeScript 7 over, omdat `@astrojs/check` die versie nog niet ondersteunt.
- `@astrojs/check` 0.9, TypeScript 6, `prettier-plugin-astro` 1.1 en `prettier-plugin-css-order` 2.2.
- `astro.config.mjs`: `compressHTML: true`, zodat de spaties tussen inline elementen blijven zoals ze waren.
- Repo verhuisd van `astrobuildclub` naar `mieras`: links en bedrijf bijgewerkt, naam in `package.json` gelijk aan het domein.
- `README.md`: Astro-startertekst vervangen door projectdocumentatie.
- Dependabot: `github-actions` weggehaald, de repo heeft geen workflows.
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, minor/patch).
- `AGENTS.md`, `CLAUDE.md` en `CHANGELOG.md` toegevoegd; deploy-sectie in `README.md`.
