import { es } from "@/content/es";
import { SapHome } from "@/components/SapHome";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(es, { en: "/", es: "/es/" });
export default function Page() { return <SapHome t={es} />; }
