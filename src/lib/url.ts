// Prefix internal links with the deploy base path
// ("/jungianit-site" on github.io, "" once jungian.it is connected).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => base + path;
/** Absolute URL (for form redirects, hreflang). */
export const abs = (path: string) => new URL(u(path), import.meta.env.SITE).toString();

// Form submissions are emailed by FormSubmit (formsubmit.co).
export const FORM_EMAIL = 'kubraturk11@gmail.com';
export const FORM_ACTION = `https://formsubmit.co/${FORM_EMAIL}`;

export const INSTAGRAM_HANDLE = 'theradicaloptimism';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
