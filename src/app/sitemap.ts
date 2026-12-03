import { guestbookEnabled } from "@/lib/guestbook-enabled";
import type { MetadataRoute } from "next";

const SITE = "https://jstnlt.id";

/* The home page reads GitHub hourly. */
export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const pages: MetadataRoute.Sitemap = [
        { url: SITE, lastModified: now, changeFrequency: "daily", priority: 1 },
        { url: `${SITE}/projects`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
        { url: `${SITE}/achievements`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    ];
    if (guestbookEnabled) {
        pages.push({ url: `${SITE}/guestbook`, lastModified: now, changeFrequency: "weekly", priority: 0.4 });
    }
    return pages;
}
