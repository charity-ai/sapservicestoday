import type { Metadata } from "next";
import type { Dict } from "@/content/types";
import { site } from "@/site.config";

export function pageMeta(t: Dict, opts: { title?: string; description?: string; en: string; es: string }): Metadata {
  const self = t.lang === "es" ? opts.es : opts.en;
  return {
    metadataBase: new URL(site.url),
    title: opts.title ?? t.meta.title,
    description: opts.description ?? t.meta.description,
    alternates: { canonical: self, languages: { en: opts.en, es: opts.es, "x-default": opts.en } },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: t.meta.ogLocale,
      alternateLocale: t.lang === "es" ? ["en_US"] : ["es_US"],
      url: self,
      title: opts.title ?? t.meta.title,
      description: opts.description ?? t.meta.description,
    },
    // Review copy: keep it out of search until launch.
    robots: site.review ? { index: false, follow: false } : { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}
