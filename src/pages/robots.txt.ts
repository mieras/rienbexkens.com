import type { APIRoute } from 'astro'

// Alles staat open, ook voor AI-crawlers. Zie ~/Code/_standards/SEO.md.
export const GET: APIRoute = ({ site }) =>
	new Response(
		[
			'User-agent: *',
			'Allow: /',
			'',
			`Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
			''
		].join('\n'),
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
	)
