import type { APIRoute } from 'astro';

/**
 * Large die cut stickers were merged into /product/custom-large-stickers/ on 2026-12-03 (owner approved):
 * the two pages covered the same product and the same queries.
 * A single 301 hop to the kept page, no chains, no loops.
 */
export const prerender = false;

export const GET: APIRoute = () =>
  new Response(null, {
    status: 301,
    headers: { location: 'https://thediecutstickers.com/product/custom-large-stickers/', 'cache-control': 'public, max-age=3600' },
  });
