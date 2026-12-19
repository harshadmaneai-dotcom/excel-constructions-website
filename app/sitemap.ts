import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://excelconstruction.in';
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/about-us`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/services`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/portfolio`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact-us`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
  ];
}
