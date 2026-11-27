import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (en: string, es: string, priority: number) => [en, es].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages: { en: `${site.url}${en}`, es: `${site.url}${es}` } },
  }));
  return [...pair("/", "/es/", 1), ...pair("/privacy/", "/es/privacidad/", 0.3)];
}
