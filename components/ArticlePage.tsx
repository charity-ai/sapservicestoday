import type { Dict } from "@/content/types";
import { articleHref, articleUi, articlesIndexHref, publishedArticles, type Article } from "@/content/articles";
import { plain, rich } from "@/lib/rich";
import { site } from "@/site.config";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

function ArticleJsonLd({ t, a }: { t: Dict; a: Article }) {
  const c = a[t.lang];
  const ui = articleUi[t.lang];
  const url = `${site.url}${articleHref(t.lang, c.slug)}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: plain(c.title),
        description: c.description,
        inLanguage: t.lang,
        url,
        mainEntityOfPage: url,
        dateModified: a.updated,
        author: { "@type": "Organization", name: site.practice, url: site.practiceUrl },
        publisher: { "@id": `${site.url}/#business` },
        about: ["DOT return-to-duty process", "Substance Abuse Professional (SAP)", "49 CFR Part 40"],
        isPartOf: { "@type": "WebSite", name: site.name, url: `${site.url}/` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: t.lang,
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: `${site.url}${t.path}` },
          { "@type": "ListItem", position: 2, name: ui.articles, item: `${site.url}${articlesIndexHref(t.lang)}` },
          { "@type": "ListItem", position: 3, name: plain(c.title), item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}

function Cta({ t }: { t: Dict }) {
  const ui = articleUi[t.lang];
  return (
    <aside className="art-cta">
      <h2>{ui.ctaTitle}</h2>
      <p>{ui.ctaText}</p>
      <div className="cta">
        <a className="btn btn-go" href={site.bookingUrl}>{ui.cta}</a>
        <span className="fine">{ui.call} <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></span>
      </div>
    </aside>
  );
}

function DraftNote({ t, a }: { t: Dict; a: Article }) {
  if (!site.review || a.approved) return null;
  return <p className="confirm art-draft">{articleUi[t.lang].draft}</p>;
}

export function ArticlePage({ t, a }: { t: Dict; a: Article }) {
  const c = a[t.lang];
  const ui = articleUi[t.lang];
  const other = t.lang === "es" ? "en" : "es";
  const enHref = articleHref("en", a.en.slug);
  const esHref = articleHref("es", a.es.slug);
  const related = publishedArticles(site.review).filter((x) => x.id !== a.id).slice(0, 3);
  const date = new Date(`${a.updated}T12:00:00Z`).toLocaleDateString(t.lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <>
      <ArticleJsonLd t={t} a={a} />
      <a className="skip" href="#main">{t.skip}</a>
      <Nav t={t} base={t.path} enHref={enHref} esHref={esHref} />
      <main id="main">
        <article>
          <section>
            <div className="wrap doc art">
              <nav className="crumbs" aria-label="Breadcrumb">
                <a href={t.path}>{ui.home}</a> <span aria-hidden="true">/</span> <a href={articlesIndexHref(t.lang)}>{ui.articles}</a>
              </nav>
              <DraftNote t={t} a={a} />
              <span className="eyebrow">{c.tag}</span>
              <h1>{c.title}</h1>
              <p className="fine">{ui.updated} <time dateTime={a.updated}>{date}</time> · {site.practice}</p>
              <p className="lede art-intro">{rich(c.intro)}</p>
              {c.sections.map((s) => (
                <section key={s.h}>
                  <h2>{s.h}</h2>
                  {s.body.map((b, i) => Array.isArray(b)
                    ? <ul key={i}>{b.map((li) => <li key={li}>{rich(li)}</li>)}</ul>
                    : <p key={i}>{rich(b)}</p>)}
                </section>
              ))}
              <Cta t={t} />
              <section>
                <h2>{ui.faqTitle}</h2>
                <dl className="art-faq">
                  {c.faq.map((f) => (
                    <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>
                  ))}
                </dl>
              </section>
              <p className="fine">{ui.disclaimer}</p>
              <p className="fine" lang={other}><a href={other === "es" ? esHref : enHref} hrefLang={other}>{other === "es" ? `Leer en español: ${a.es.title}` : `Read in English: ${a.en.title}`}</a></p>
            </div>
          </section>
        </article>
        {related.length > 0 && (
          <section style={{ paddingTop: 0 }}>
            <div className="wrap">
              <div className="head"><h2>{ui.related}</h2></div>
              <div className="articles">
                {related.map((r) => <ArticleCard key={r.id} t={t} a={r} />)}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer t={t} base={t.path} />
    </>
  );
}

export function ArticleCard({ t, a }: { t: Dict; a: Article }) {
  const c = a[t.lang];
  return (
    <article className="post">
      <span className="tag">{c.tag}</span>
      <h3><a className="post-link" href={articleHref(t.lang, c.slug)}>{c.title}</a></h3>
      <p>{c.description}</p>
    </article>
  );
}

export function ArticlesIndex({ t }: { t: Dict }) {
  const ui = articleUi[t.lang];
  const list = publishedArticles(site.review);
  const url = `${site.url}${articlesIndexHref(t.lang)}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url, name: ui.indexTitle, description: ui.indexDescription, inLanguage: t.lang,
    hasPart: list.map((a) => ({ "@type": "Article", headline: a[t.lang].title, url: `${site.url}${articleHref(t.lang, a[t.lang].slug)}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a className="skip" href="#main">{t.skip}</a>
      <Nav t={t} base={t.path} enHref={articlesIndexHref("en")} esHref={articlesIndexHref("es")} />
      <main id="main">
        <section>
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{ui.eyebrow}</span>
              <h1 className="art-index-h1">{ui.h1}</h1>
              <p className="lede">{ui.lede}</p>
            </div>
            <div className="articles">
              {list.map((a) => <ArticleCard key={a.id} t={t} a={a} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer t={t} base={t.path} />
    </>
  );
}
