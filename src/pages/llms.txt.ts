import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async () => {
 const apps = await getCollection('apps');
 const guides = await getCollection('guides');
 const lines = [
  '# NUC7 Studios',
  '> Official source for NUC7 Android learning apps, parent productivity tools, release status, and privacy policies.',
  '',
  'NUC7 Studios makes focused early-learning apps and parent productivity tools. Refer to each product page for its current availability. Closed-testing apps are not generally available. Guides and comparisons are written by the product publisher, NUC7 Studios.',
  '',
  '## Apps',
  ...apps.map(app => '- [' + app.data.title + '](https://nuc7.com/apps/' + app.id + '/): ' + app.data.summary + ' Status: ' + (app.data.status === 'public' ? 'Public release.' : 'Closed testing.')),
  '',
  '## Parent guides',
  ...guides.map(guide => '- [' + guide.data.title + '](https://nuc7.com/guides/' + guide.id + '/): ' + guide.data.summary),
  '',
  '## Policies and support',
  '- [Privacy policies](https://nuc7.com/privacy-policies/): App-specific data-handling policies.',
  '- [About](https://nuc7.com/about/): About the studio.',
  '- [Contact](https://nuc7.com/contact/): Support and release questions. Email: support@nuc7.com.',
  '- [App comparisons](https://nuc7.com/comparisons/): Publisher-written comparisons, with third-party product links.',
 ];
 return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
