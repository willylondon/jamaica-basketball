import type { MetadataRoute } from "next";
import { getPublishedPosts, getPostsByCategory, CATEGORIES, TOP_LEVEL_SECTION_SLUGS } from "@/lib/content";
import { LEAGUE_HUBS } from "@/lib/leagues";

import { ENTITIES, getEntityPath } from "@/lib/entities";

const BASE_URL = "https://jamaicabasketball.online";

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getPublishedPosts();

    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${BASE_URL}/posts/${post.slug}`,
        lastModified: new Date(post.updated || post.date),
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    // Exclude top-level sections (/news, /opinion, /features) and empty category stubs
    const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.filter(
        (cat) => !TOP_LEVEL_SECTION_SLUGS.has(cat.slug) && getPostsByCategory(cat.slug).length > 0
    ).map((cat) => ({
        url: `${BASE_URL}/category/${cat.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.7,
    }));

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/news`,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/opinion`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/features`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/archive`,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.5,
        },
        {
            url: `${BASE_URL}/leagues`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.4,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.3,
        },
    ];

    const leagueEntries: MetadataRoute.Sitemap = LEAGUE_HUBS.map((hub) => ({
        url: `${BASE_URL}/leagues/${hub.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.6,
    }));

    const entityEntries: MetadataRoute.Sitemap = ENTITIES.map((entity) => ({
        url: BASE_URL + getEntityPath(entity),
    }));

    return [...staticPages, ...categoryEntries, ...leagueEntries, ...entityEntries, ...postEntries];
}
