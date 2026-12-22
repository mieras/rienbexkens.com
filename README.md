# rienbexkens.com

> Website voor Rien Bexkens, a.k.a. Rini Tortellini: visitekaartje van één pagina voor een regisseur, schrijver en producent uit Rotterdam.

| | |
|---|---|
| **Klant** | Rien Bexkens |
| **Bedrijf** | MIERAS |
| **Status** | Live |
| **Live** | https://www.rienbexkens.com |
| **Netlify** | team All This, site [`rienbexkens`](https://app.netlify.com/projects/rienbexkens) |
| **CMS** | geen, content staat in de code |
| **Repo** | [github.com/mieras/rienbexkens.com](https://github.com/mieras/rienbexkens.com) |
| **Notion** | TODO |

## Stack

- Astro 7.5.3 · Node 22.23.4 of hoger (`.nvmrc`) · statisch
- Styling: CSS met custom properties · Fonts: Adobe Fonts (Typekit)
- Hosting: Netlify

## Lokaal starten

```bash
nvm use
npm ci
npm run dev            # http://localhost:4321
```

Overige scripts: `npm run build` (incl. `astro check`), `npm run preview`. Er zijn geen environment-variabelen.

## Structuur

```
consts.ts       Titel, omschrijving en namen
src/
  components/   Hero, Marquee, About, Nav, Footer, ThemeToggle
  layouts/      BaseLayout
  pages/        index (de enige pagina)
  styles/       reset en globale stijlen
public/         Favicons, OG-image en foto's
```

## Deploy

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://www.rienbexkens.com |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--rienbexkens.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md`, `.github/`) starten geen build. Zie `~/Code/_standards/DEPLOY.md`.

## Bekende issues en afspraken

- `npm audit` geeft 4 middelzware meldingen via `astro` → `svgo` → `css-select` → `css-what`. Er is nog geen oplossing binnen Astro 7 en `svgo` draait alleen tijdens de build, dus bezoekers lopen geen risico.
- TypeScript staat op 6: `@astrojs/check` ondersteunt 7 nog niet.
- Het grain-effect staat uit: `Grain.astro` wordt geïmporteerd in `BaseLayout.astro` maar niet geplaatst. Dat was op de live site al zo.
- `robots.txt` en een sitemap ontbreken (zie `~/Code/_standards/SEO.md`).
- `site` in `astro.config.mjs` is `rienbexkens.com`, terwijl de site op `www.rienbexkens.com` draait.

---

Eigenaar: MIERAS · Wat er gedaan is: zie [`CHANGELOG.md`](CHANGELOG.md) · Werkafspraken voor ontwikkelaars en AI-agents: [`AGENTS.md`](AGENTS.md)
