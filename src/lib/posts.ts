import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'> & { slug: string; lang: Lang };

function split(entry: CollectionEntry<'blog'>): Post {
  const [slug, lang] = entry.id.split('/');
  return Object.assign(entry, { slug, lang: lang as Lang });
}

async function all(lang: Lang) {
  const entries = await getCollection('blog', (e) => !e.data.draft);
  return entries.map(split).filter((p) => p.lang === lang);
}

/** Posts whose date has arrived (at build time), newest first. */
export async function published(lang: Lang) {
  const now = Date.now();
  return (await all(lang))
    .filter((p) => p.data.date.getTime() <= now)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Scheduled posts, soonest first (only title/date are shown publicly). */
export async function upcoming(lang: Lang) {
  const now = Date.now();
  return (await all(lang))
    .filter((p) => p.data.date.getTime() > now)
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}
