import matter from 'gray-matter';
import { marked } from 'marked';
import { evidenceById, statusLabels } from '../data/evidence.js';

marked.setOptions({
  gfm: true,
  breaks: false
});

const ghostFiles = import.meta.glob('../content/ghosts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

const itemFiles = import.meta.glob('../content/items/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

const normalize = (filePath, raw) => {
  const { data, content } = matter(raw);
  const fileName = filePath.split('/').pop()?.replace(/\.md$/, '') || '';

  return {
    ...data,
    slug: data.slug || fileName,
    html: marked.parse(content),
    evidenceLabels: (data.evidence || [])
      .map((id) => evidenceById[id])
      .filter(Boolean),
    statusLabel: statusLabels[data.status] || data.status || '资料整理中'
  };
};

const byOrder = (a, b) => (a.order || 999) - (b.order || 999);

export const ghosts = Object.entries(ghostFiles)
  .map(([filePath, raw]) => normalize(filePath, raw))
  .sort(byOrder);

export const items = Object.entries(itemFiles)
  .map(([filePath, raw]) => normalize(filePath, raw))
  .sort(byOrder);

export const ghostsBySlug = Object.fromEntries(ghosts.map((ghost) => [ghost.slug, ghost]));
export const itemsBySlug = Object.fromEntries(items.map((item) => [item.slug, item]));

export const ghostStats = {
  total: ghosts.length,
  complete: ghosts.filter((ghost) => ghost.status === 'complete').length,
  draft: ghosts.filter((ghost) => ghost.status !== 'complete').length
};

export const itemStats = {
  total: items.length
};
