// Runs every day at 06:00 UTC and triggers a fresh deploy.
// Blog posts whose `date` has arrived are included in that build,
// so scheduling a post = giving it a future date.
// Setup: Netlify → Site configuration → Build hooks → create one,
// then add its URL as the environment variable BUILD_HOOK_URL.
export default async () => {
  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) {
    console.error('BUILD_HOOK_URL is not set');
    return new Response('BUILD_HOOK_URL missing', { status: 500 });
  }
  const res = await fetch(hook, { method: 'POST' });
  console.log('Build hook triggered:', res.status);
  return new Response('ok');
};

export const config = { schedule: '0 6 * * *' };
