import type { Dict } from "@/content/types";
import { plain } from "@/lib/rich";
import { site } from "@/site.config";

export function JsonLd({ t }: { t: Dict }) {
  const pageUrl = `${site.url}${t.path}`;
  const a = site.address;
  const business = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": `${site.url}/#business`,
        name: site.name,
        url: `${site.url}/`,
        telephone: "+1-951-763-8688",
        email: site.email,
        description: t.meta.description,
        inLanguage: t.lang,
        availableLanguage: ["English", "Spanish"],
        priceRange: "$550",
        address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.zip, addressCountry: "US" },
        areaServed: ["Riverside", "San Bernardino", "Moreno Valley", "Fontana", "Ontario", "Corona", "Rialto", "Perris", "Temecula", "Riverside County", "San Bernardino County", "Inland Empire", "Southern California", "California"],
        founder: { "@type": "Person", name: "Mabel Seisay", jobTitle: "LMFT, SAP", image: `${site.url}/img/mabel-seisay.jpg` },
        parentOrganization: { "@type": "Organization", name: site.practice, url: site.practiceUrl },
        knowsAbout: ["DOT SAP evaluation", "Return-to-duty process", "FMCSA Drug and Alcohol Clearinghouse", "49 CFR Part 40 Subpart O"],
      },
      {
        "@type": "Service",
        serviceType: "DOT SAP Evaluation",
        name: t.pricing.ticketEyebrow,
        provider: { "@id": `${site.url}/#business` },
        areaServed: "California",
        offers: { "@type": "Offer", price: "550", priceCurrency: "USD" },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.title,
        inLanguage: t.lang,
        about: { "@id": `${site.url}/#business` },
      },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: t.lang,
    mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: plain(i.q), acceptedAnswer: { "@type": "Answer", text: plain(i.a) } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}
