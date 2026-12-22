import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
	site: 'https://rienbexkens.com',
	// Astro 7 haalt standaard witruimte tussen inline elementen weg ('jsx').
	// true houdt die spaties, onder meer tussen de twee namen in Marquee.astro.
	compressHTML: true
})
