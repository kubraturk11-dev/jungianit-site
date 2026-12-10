import type { APIRoute } from 'astro';
import { langs } from '../i18n/ui';
import { published } from '../lib/posts';
import { abs } from '../lib/url';

const esc = (s: string) => s.replace(/&/g, '&amp;');

// One <url> per page, with hreflang alternates for every language.
export const GET: APIRoute = async () => {
  const pages = ['', 'blog/', 'book/', 'enroll/'];
  const alt = (path: string, avail: string[] = langs) =>
    avail.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(abs(`/${l}/${path}`))}"/>`).join('') +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(`/${avail.includes('en') ? 'en' : avail[0]}/${path}`))}"/>`;
  const urls: string[] = [];
  for (const l of langs) {
    for (const p of pages) urls.push(`<url><loc>${esc(abs(`/${l}/${p}`))}</loc>${alt(p)}<changefreq>${p === 'blog/' || p === '' ? 'daily' : 'monthly'}</changefreq><priority>${p === '' ? '1.0' : '0.7'}</priority></url>`);
  }
  const bySlug = new Map<string, { lang: string; date: Date }[]>();
  for (const l of langs) for (const post of await published(l)) {
    bySlug.set(post.slug, [...(bySlug.get(post.slug) ?? []), { lang: l, date: post.data.date }]);
  }
  for (const [slug, versions] of bySlug) {
    const avail = versions.map((v) => v.lang);
    for (const v of versions) {
      urls.push(`<url><loc>${esc(abs(`/${v.lang}/blog/${slug}/`))}</loc><lastmod>${v.date.toISOString()}</lastmod>${alt(`blog/${slug}/`, avail)}<priority>0.8</priority></url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
