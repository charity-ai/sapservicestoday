import { notFound } from "next/navigation";
import { es } from "@/content/es";
import { articles, publishedArticles, articleHref } from "@/content/articles";
import { ArticlePage } from "@/components/ArticlePage";
import { pageMeta } from "@/lib/meta";
import { site } from "@/site.config";

export const dynamicParams = false;
const find = (slug: string) => publishedArticles(site.review).find((a) => a.es.slug === slug);

export function generateStaticParams() {
  // Every slug gets a route so the build never has an empty list; unapproved ones render "not found" once live.
  return articles.map((a) => ({ slug: a.es.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = find((await params).slug);
  if (!a) return {};
  return pageMeta(es, { title: `${a.es.title} | ${site.name}`, description: a.es.description, en: articleHref("en", a.en.slug), es: articleHref("es", a.es.slug) });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = find((await params).slug);
  if (!a) notFound();
  return <ArticlePage t={es} a={a} />;
}
