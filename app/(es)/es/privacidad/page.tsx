import { es } from "@/content/es";
import { PrivacyPage } from "@/components/PrivacyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(es, { title: "Política de Privacidad | SAP Services Today", description: "Cómo All Minds Clear Family Therapy, Inc. recoge, usa y protege la información que usted comparte en SAP Services Today.", en: "/privacy/", es: "/es/privacidad/" });
export default function Page() { return <PrivacyPage t={es} />; }
