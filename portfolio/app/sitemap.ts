import type { MetadataRoute } from 'next';
import { getAllBlogs } from '@/lib/blogs';
import { PROJECTS } from '@/lib/data';

export const dynamic = 'force-static';

const BASE_URL = 'https://kowshikvalipireddy.site';

export default function sitemap(): MetadataRoute.Sitemap {
    const blogRoutes: MetadataRoute.Sitemap = getAllBlogs().map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
        url: `${BASE_URL}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    const toolRoutes: MetadataRoute.Sitemap = [
        {
            url: `${BASE_URL}/tools`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/tools/svg-to-react-native`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ];

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/resume`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/android-fixes`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/lab`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        ...toolRoutes,
        ...blogRoutes,
        ...projectRoutes,
    ];
}
