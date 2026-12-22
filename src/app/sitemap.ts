import { MetadataRoute } from 'next';
import news from '@/data/news';
import insights from '@/data/insights';

const BASE = 'https://www.cofreth.com.my';

// Only articles carry a last-modified date: a build timestamp on every page would be misleading.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    /* ── Core ── */
    { url: BASE,                 changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/contact`,    changeFrequency: 'monthly', priority: 0.85 },

    /* ── Services (pillar + detail) ── */
    { url: `${BASE}/services`,                           changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/services/facilities-management`,     changeFrequency: 'monthly', priority: 0.90 },
    { url: `${BASE}/services/energy-services`,           changeFrequency: 'monthly', priority: 0.90 },
    { url: `${BASE}/services/green-expertise`,           changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/services/smart-technology`,          changeFrequency: 'monthly', priority: 0.85 },

    /* ── Why Cofreth (AEO landing page) ── */
    { url: `${BASE}/why-cofreth`, changeFrequency: 'monthly' as const, priority: 0.90 },

    /* ── About (pillar + supporting) ── */
    { url: `${BASE}/about`,                changeFrequency: 'monthly', priority: 0.90 },
    { url: `${BASE}/about/firsts`,         changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/about/philosophy`,     changeFrequency: 'monthly', priority: 0.70 },
    { url: `${BASE}/about/ims-policy`,     changeFrequency: 'monthly', priority: 0.70 },
    { url: `${BASE}/about/processes`,      changeFrequency: 'monthly', priority: 0.70 },
    { url: `${BASE}/about/values`,         changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about/governance`,     changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about/csr`,            changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about/sustainability`, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about/themes`,         changeFrequency: 'yearly',  priority: 0.55 },

    /* ── Content ── */
    { url: `${BASE}/projects`,   changeFrequency: 'monthly', priority: 0.80 },
    { url: `${BASE}/news`,       changeFrequency: 'weekly',  priority: 0.80 },
    { url: `${BASE}/awards`,     changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/clientele`,  changeFrequency: 'monthly', priority: 0.75 },

    /* ── News articles ── */
    ...news.map(a => ({
      url:             `${BASE}/news/${a.slug}`,
      lastModified:    new Date(a.isoDate),
      changeFrequency: 'yearly' as const,
      priority:        0.65,
    })),

    /* ── Insights ── */
    { url: `${BASE}/insights`, changeFrequency: 'weekly' as const, priority: 0.80 },
    ...insights.map(a => ({
      url:             `${BASE}/insights/${a.slug}`,
      lastModified:    new Date(a.isoDate),
      changeFrequency: 'monthly' as const,
      priority:        0.75,
    })),

    /* ── Company ── */
    { url: `${BASE}/group`,      changeFrequency: 'monthly', priority: 0.70 },
    { url: `${BASE}/careers`,    changeFrequency: 'weekly',  priority: 0.70 },
  ];
}
