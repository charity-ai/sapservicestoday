import { en } from "@/content/en";
import { PrivacyPage } from "@/components/PrivacyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(en, { title: "Privacy Policy | SAP Services Today", description: "How All Minds Clear Family Therapy, Inc. collects, uses and protects the information you share on SAP Services Today.", en: "/privacy/", es: "/es/privacidad/" });
export default function Page() { return <PrivacyPage t={en} />; }
