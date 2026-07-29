import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const currentDate = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: siteConfig.url,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${siteConfig.url}/journey`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.8,
        },
    ];

    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
        lastModified: currentDate,
        changeFrequency: "monthly",
        priority: project.featured ? 0.9 : 0.7,
    }));

    return [
        ...staticRoutes,
        ...projectRoutes,
    ];
}