import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { roles } from "@/data/roles";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const projectPages = projects.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
        lastModified: now
    }));

    const rolePages = roles.map((role) => ({
        url: `${siteConfig.url}/roles/${role.slug}`,
        lastModified: now
    }));

    return [
        {
            url: siteConfig.url,
            lastModified: now,
            priority: 1
        },
        ...rolePages,
        ...projectPages
    ]
}