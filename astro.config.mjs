import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
	site: 'https://www.rienbexkens.com',
	integrations: [sitemap()],
	// Astro 7 haalt standaard witruimte tussen inline elementen weg ('jsx').
	// true houdt die spaties, onder meer tussen de twee namen in Marquee.astro.
	compressHTML: true
})
