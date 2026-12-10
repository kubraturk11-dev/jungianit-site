import type { APIRoute } from 'astro';
import { langs, ui, type Lang } from '../../i18n/ui';
import { published } from '../../lib/posts';
import { abs } from '../../lib/url';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const posts = (await published(lang)).slice(0, 50);
  const items = posts.map((p) => {
    const url = abs(`/${lang}/blog/${p.slug}/`);
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description)}</description>${p.data.tags.map((t) => `<category>${esc(t)}</category>`).join('')}</item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Jungian.it — ${esc(ui[lang].blog.title)}</title><link>${abs(`/${lang}/blog/`)}</link><description>${esc(ui[lang].tagline)}</description><language>${lang}</language><atom:link href="${abs(`/${lang}/rss.xml`)}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml' } });
};
