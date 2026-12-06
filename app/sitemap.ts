import type { MetadataRoute } from "next";
import { site } from "@/site.config";
import { articleHref, publishedArticles } from "@/content/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (en: string, es: string, priority: number) => [en, es].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages: { en: `${site.url}${en}`, es: `${site.url}${es}` } },
  }));
  const list = publishedArticles(site.review);
  const arts = list.flatMap((a) => pair(articleHref("en", a.en.slug), articleHref("es", a.es.slug), 0.8));
  const index = list.length ? pair("/articles/", "/es/articulos/", 0.7) : [];
  return [...pair("/", "/es/", 1), ...index, ...arts, ...pair("/privacy/", "/es/privacidad/", 0.3)];
}
