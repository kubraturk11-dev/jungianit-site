// Usage: npm run new-post -- my-post-slug 2027-01-15 [am|pm]
// am = 09:00 Türkiye (06:00 UTC), pm = 21:00 Türkiye (18:00 UTC)
// Creates src/content/blog/<slug>/<lang>.md for all 6 languages.
// The date is when the post goes live (rebuilds run 06:00 and 18:00 UTC).
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const [slug, date = new Date().toISOString().slice(0, 10), slot = 'am'] = process.argv.slice(2);
const time = slot === 'pm' ? '18:00:00Z' : '06:00:00Z';
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run new-post -- my-post-slug [YYYY-MM-DD]  (slug: lowercase, digits, dashes)');
  process.exit(1);
}
const dir = `src/content/blog/${slug}`;
mkdirSync(dir, { recursive: true });
for (const lang of ['tr', 'en', 'de', 'fr', 'pt', 'es']) {
  const file = `${dir}/${lang}.md`;
  if (existsSync(file)) { console.log('skip (exists)', file); continue; }
  writeFileSync(file, `---\ntitle: "TODO (${lang})"\ndescription: "TODO"\ndate: ${date}T${time}\ntags: []\ndraft: true\n---\n\nWrite here.\n`);
  console.log('created', file);
}
console.log('\nSet draft: false when ready. A future date = scheduled.');
