import { es } from "@/content/es";
import { articleUi } from "@/content/articles";
import { ArticlesIndex } from "@/components/ArticlePage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(es, { title: articleUi.es.indexTitle, description: articleUi.es.indexDescription, en: "/articles/", es: "/es/articulos/" });
export default function Page() { return <ArticlesIndex t={es} />; }
