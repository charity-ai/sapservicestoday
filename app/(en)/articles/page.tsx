import { en } from "@/content/en";
import { articleUi } from "@/content/articles";
import { ArticlesIndex } from "@/components/ArticlePage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(en, { title: articleUi.en.indexTitle, description: articleUi.en.indexDescription, en: "/articles/", es: "/es/articulos/" });
export default function Page() { return <ArticlesIndex t={en} />; }
