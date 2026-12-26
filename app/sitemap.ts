import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { watches } from '@/data/watches';
import { listPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://dubaiwatchstore.ae';
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${base}/${locale}`,
      changeFrequency: 'monthly',
      priority: 1,
    });
    entries.push({
      url: `${base}/${locale}/blog`,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
    for (const watch of watches) {
      const path = `/watches/${watch.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        images: [base + watch.image],
        alternates: { languages: { en: base + '/en' + path, ar: base + '/ar' + path, 'x-default': base + '/en' + path } },
      });
    }
    for (const post of listPosts(locale)) {
      entries.push({
        url: `${base}/${locale}/blog/${post.frontmatter.slug}`,
        lastModified: new Date(post.frontmatter.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return entries;
}
