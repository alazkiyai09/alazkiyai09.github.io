import { getCollection, type CollectionEntry } from 'astro:content';
import quotes from '../data/checks/procureflow-retest.json';
import dates from '../data/checks/releaseguard-retest.json';

export function applicationChecks(slug: string) {
  if (slug === 'procureflow') return { kind: 'quote' as const, ...quotes };
  if (slug === 'releaseguard') return { kind: 'date' as const, ...dates };
}

export type Project = CollectionEntry<'projects'>;

export async function getWork() {
  const projects = await getCollection('projects', ({ data, slug }) =>
    data.status !== 'draft' && !slug.includes('/') && !slug.startsWith('.'));
  const featured = projects.filter(p => p.data.homeOrder !== undefined)
    .sort((a, b) => (a.data.homeOrder ?? 0) - (b.data.homeOrder ?? 0));
  if (featured.map(p => p.data.homeOrder).join() !== '1,2,3,4') {
    throw new Error('Assign each homepage position from 1 to 4 exactly once.');
  }
  const supporting: Project[] = [];
  const archive: Project[] = [];
  for (const entry of projects) {
    const { slug, data } = entry;
    if (!data.kind || data.kind === 'archive') {
      if (data.homeOrder) throw new Error(`Archive entry on homepage: ${slug}`);
      archive.push(entry);
      continue;
    }
    if (!data.projectName || !data.evidenceBasis || !data.decisionOwner ||
        !data.figures?.length || !data.linkLabel ||
        (data.homeOrder && (!data.homeTeaser || !data.shortLabel || !data.question ||
          !data.proposalLabel || !data.technologies.length)) ||
        (data.accent && !data.title.endsWith(data.accent))) {
      throw new Error(`Incomplete case brief: ${slug}`);
    }
    if (!data.homeOrder) supporting.push(entry);
  }
  supporting.sort((a, b) => a.data.category.localeCompare(b.data.category));
  archive.sort((a, b) => a.data.title.localeCompare(b.data.title));
  return { projects, featured, supporting, archive };
}

export async function getSortedBlogPosts() {
  const posts = await getCollection('blog', p => p.data.published !== false);
  return posts.sort((a, b) => Date.parse(b.data.date) - Date.parse(a.data.date));
}
