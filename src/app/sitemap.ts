import type { MetadataRoute } from 'next';
import { mainNavigation } from '@/config/navigation';
import { siteUrl } from '@/config/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNavigation.map((item) => ({
    url: new URL(item.href, siteUrl).toString(),
    // Data da publicação: avisa o Google que as páginas foram atualizadas.
    lastModified: new Date(),
    changeFrequency: item.href === '/horarios' ? 'monthly' : 'yearly',
    priority: item.href === '/' ? 1 : 0.7,
  }));
}
