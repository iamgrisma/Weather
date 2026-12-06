import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const host = url.hostname;
  const isProduction = host === 'weather.topnepali.com';

  const body = isProduction
    ? `# Standard Search Engines
User-agent: Googlebot
User-agent: Googlebot-Image
User-agent: Bingbot
User-agent: DuckDuckBot
Allow: /
Disallow: /api/refresh

# AI Search & Citability Crawlers (GEO)
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /
Disallow: /api/refresh

# Social Link Previewers
User-agent: Twitterbot
User-agent: facebookexternalhit
User-agent: WhatsApp
User-agent: TelegramBot
User-agent: LinkedInBot
Allow: /

# Block Aggressive Model Training Scrapers & SEO Harvesters
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Bytespider
User-agent: DataForSeoBot
User-agent: Scrapy
User-agent: Amazonbot
User-agent: Applebot-Extended
User-agent: Google-Extended
User-agent: meta-externalagent
User-agent: AI2Bot
User-agent: PetalBot
User-agent: MJ12bot
Disallow: /

# General Crawlers Fallback
User-agent: *
Allow: /
Disallow: /api/refresh

Sitemap: https://weather.topnepali.com/sitemap.xml
`
    : `User-agent: *
Disallow: /
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': isProduction ? 'public, max-age=3600, s-maxage=86400' : 'public, max-age=3600',
    },
  });
};
