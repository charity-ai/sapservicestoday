import { en } from "@/content/en";
import { SapHome } from "@/components/SapHome";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(en, { en: "/", es: "/es/" });
export default function Page() { return <SapHome t={en} />; }
