# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

Eerdere wijzigingen (vóór oktober 2026) staan alleen in de git-geschiedenis.

## [Unreleased]

### Gewijzigd
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--rienbexkens.netlify.app`), gebundelde releases naar `main`. Branch protection op `staging`.
- `netlify.toml`: geen build bij commits met alleen documentatie.
- `netlify.toml`: buildcommando `npm ci && npm run build`, zodat Netlify precies de versies uit de lockfile gebruikt.

### Onderhoud
- Repo verhuisd van `astrobuildclub` naar `mieras`: links en bedrijf bijgewerkt, naam in `package.json` gelijk aan het domein.
- `README.md`: Astro-startertekst vervangen door projectdocumentatie.
- Dependabot: `github-actions` weggehaald, de repo heeft geen workflows.
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, minor/patch).
- `AGENTS.md`, `CLAUDE.md` en `CHANGELOG.md` toegevoegd; deploy-sectie in `README.md`.
