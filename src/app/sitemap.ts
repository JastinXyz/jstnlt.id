import { guestbookEnabled } from "@/lib/guestbook-enabled";
import type { MetadataRoute } from "next";

const SITE = "https://jstnlt.id";

/* The home page reads GitHub hourly. */
export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const pages: MetadataRoute.Sitemap = [
        { url: SITE, lastModified: now, changeFrequency: "daily", priority: 1 },
    ];
    if (guestbookEnabled) {
        pages.push({ url: `${SITE}/guestbook`, lastModified: now, changeFrequency: "weekly", priority: 0.4 });
    }
    return pages;
}
