import type { APIRoute } from 'astro';
import { getWork, getSortedBlogPosts } from '../utils/content-utils';

export const GET: APIRoute = async ({ site }) => {
  const { projects } = await getWork();
  const posts = await getSortedBlogPosts();
  const routes = [
    '/', '/projects/', '/experience/', '/about/', '/contact/', '/research/', '/blog/', '/publications/', '/activity/',
    ...projects.map(p => '/projects/' + p.slug + '/'),
    ...posts.map(p => '/blog/' + p.slug + '/'),
  ];
  const urls = routes.sort().map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join('\n') + '\n</urlset>\n',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
