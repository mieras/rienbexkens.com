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

- Astro 4.0.2 · Node 22 (`.nvmrc`) · statisch
- Styling: CSS met custom properties en SCSS · Fonts: Adobe Fonts (Typekit)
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

- Astro 4.0.2 is verouderd en `npm audit` geeft kritieke en hoge meldingen. Upgrade is een aparte klus.
- `assets/scripts/scripts.js` wordt geladen maar bestaat niet (404).
- `robots.txt` en een sitemap ontbreken (zie `~/Code/_standards/SEO.md`).
- `site` in `astro.config.mjs` is `rienbexkens.com`, terwijl de site op `www.rienbexkens.com` draait.

---

Eigenaar: MIERAS · Wat er gedaan is: zie [`CHANGELOG.md`](CHANGELOG.md) · Werkafspraken voor ontwikkelaars en AI-agents: [`AGENTS.md`](AGENTS.md)
