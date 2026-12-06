import type { Dict } from "@/content/types";
import { rich, Confirm } from "@/lib/rich";
import { site } from "@/site.config";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Photo } from "./Photo";
import { CallbackForm, CopyBadge } from "./ClientBits";
import { JsonLd } from "./JsonLd";
import { articlesIndexHref, publishedArticles } from "@/content/articles";

export function SapHome({ t }: { t: Dict }) {
  const badgeCode = `<a href="${site.url}${t.path}">\n  ${t.partners.badgeAnchor}\n  · ${site.name}\n</a>`;
  return (
    <>
      <JsonLd t={t} />
      <a className="skip" href="#main">{t.skip}</a>
      {site.review && site.reviewRibbon && <div className="demo"><p>{t.review.ribbon}</p></div>}
      <Nav t={t} enHref="/" esHref="/es/" />

      <main id="main">
        <header className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="sign">
              <svg className="arrow" viewBox="0 0 54 54" aria-hidden="true"><path d="M14 40 L40 14 M20 14 H40 V34" fill="none" stroke="#f3f1ea" strokeWidth="6" strokeLinecap="square" /></svg>
              <div className="sign-top"><span className="exit-tab">{t.hero.exitTab}</span><span className="eyebrow" style={{ color: "var(--chalk)" }}>{t.hero.region}</span></div>
              <h1>{t.hero.h1} <em>{t.hero.h1em}</em></h1>
              <p className="sub">{t.hero.sub}</p>
              <div className="cta">
                <a className="btn btn-go" href={site.bookingUrl}>{t.hero.cta}</a>
                <a className="btn btn-ghost" href="#process">{t.hero.how}</a>
              </div>
            </div>
            <div className="hero-side">
              <Photo p={t.hero.photo} className="wide" />
              <div className="facts">
                {t.hero.facts.map((f) => <div className="fact" key={f.title}><strong>{f.title}</strong><span>{rich(f.text)}</span></div>)}
              </div>
            </div>
          </div>
        </header>

        <div className="strip">
          <div className="wrap">{t.strip.map((s) => <div key={s}><i />{rich(s)}</div>)}</div>
        </div>

        <section id="process">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.process.eyebrow}</span>
              <h2>{t.process.h2}</h2>
              <p className="lede">{t.process.lede}</p>
            </div>
            <ol className="road" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {t.process.steps.map((s, i) => (
                <li className="mile" key={s.title}>
                  <div className="marker"><div><small>{t.process.mile}</small><b>{i + 1}</b></div></div>
                  <div className="mile-body"><span className="who">{s.who}</span><h3>{s.title}</h3><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} aria-labelledby="serve-h">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.serve.eyebrow}</span>
              <h2 id="serve-h">{t.serve.h2}</h2>
            </div>
            <div className="agencies">
              {t.serve.agencies.map((a) => <div className="agency" key={a.code}><span className="code">{a.code}</span><h3>{a.title}</h3><p>{a.text}</p></div>)}
            </div>
            {site.review && <p className="fine" style={{ marginTop: 14 }}>{rich(t.serve.reviewNote)}</p>}
          </div>
        </section>

        <section className="why" aria-labelledby="why-h">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.why.eyebrow}</span>
              <h2 id="why-h">{t.why.h2}</h2>
              <p className="lede">{t.why.lede}</p>
            </div>
            <div className="why-grid">
              {t.why.items.map((w, i) => <div className="why-item" key={w.title}><span className="icon">{String(i + 1).padStart(2, "0")}</span><h3>{w.title}</h3><p>{w.text}</p></div>)}
            </div>
            <div className="photo-row">
              <Photo p={t.why.photos[0]} className="wide" />
              <Photo p={t.why.photos[1]} className="sq" />
              <Photo p={t.why.photos[2]} className="sq" />
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap about-grid">
            <Photo p={t.about.photo} />
            <div className="about-copy">
              <span className="eyebrow">{t.about.eyebrow}</span>
              <h2>{t.about.h2}</h2>
              <p className="lede">{t.about.lede}</p>
              <blockquote>{t.about.quote}{site.review && <><br /><Confirm>{t.about.quoteNote}</Confirm></>}</blockquote>
              <div className="creds">{t.about.creds.map((c) => <span className="cred" key={c}>{rich(c)}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="pricing" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head" id="book">
              <span className="eyebrow">{t.pricing.eyebrow}</span>
              <h2>{t.pricing.h2}</h2>
            </div>
            <div className="book-grid">
              <div className="ticket">
                <span className="eyebrow" style={{ color: "var(--chalk)" }}>{t.pricing.ticketEyebrow}</span>
                <div className="price">{t.pricing.price}<small>{t.pricing.priceNote}</small></div>
                <ul>{t.pricing.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="fine" style={{ color: "var(--chalk)" }}>{t.pricing.extraCosts}</p>
              </div>
              <div className="panel">
                <h3>{t.pricing.bookTitle}</h3>
                <ol className="steps">{t.pricing.bookSteps.map((s) => <li key={s}>{s}</li>)}</ol>
                <a className="btn btn-go" href={site.bookingUrl}>{t.pricing.bookCta}</a>
                {site.review && <p className="handoff">{rich(t.pricing.handoff)}</p>}
                <hr style={{ border: 0, borderTop: "1px solid var(--line)", width: "100%", margin: "6px 0" }} />
                <h3 style={{ fontSize: "1.3rem" }}>{t.pricing.callTitle}</h3>
                <CallbackForm t={t} />
              </div>
            </div>
          </div>
        </section>

        <section id="clearinghouse" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.clearinghouse.eyebrow}</span>
              <h2>{t.clearinghouse.h2}</h2>
              <p className="lede">{t.clearinghouse.lede}</p>
            </div>
            <ol className="ch">
              {t.clearinghouse.steps.map((s, i) => <li key={s.title}><span className="step">{t.clearinghouse.stepLabel} {i + 1}</span><h3>{s.title}</h3><p>{rich(s.text)}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="articles" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.articles.eyebrow}</span>
              <h2>{t.articles.h2}</h2>
              <p className="lede">{site.review ? t.articles.ledeReview : t.articles.ledePublic}</p>
            </div>
            <div className="articles">
              {t.articles.posts.map((p) => {
                const live = publishedArticles(site.review).some((a) => `${t.lang === "es" ? "/es/articulos/" : "/articles/"}${a[t.lang].slug}` === p.slug);
                const href = `${p.slug}/`;
                return (
                  <article className="post" key={p.slug}>
                    <Photo p={p.photo} />
                    <span className="tag">{p.tag}</span>
                    <h3>{live ? <a className="post-link" href={href}>{p.title}</a> : p.title}</h3>
                    <p>{p.text}</p>
                  </article>
                );
              })}
            </div>
            {publishedArticles(site.review).length > 0 && <p style={{ marginTop: 24 }}><a className="btn btn-ghost" href={articlesIndexHref(t.lang)}>{t.footer.links.articles} →</a></p>}
          </div>
        </section>

        <section id="faq" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.faq.eyebrow}</span>
              <h2>{t.faq.h2}</h2>
            </div>
            <div className="faq">
              {t.faq.items.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><div>{rich(f.a)}</div></details>)}
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} aria-labelledby="areas-h">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.areas.eyebrow}</span>
              <h2 id="areas-h">{t.areas.h2}</h2>
              <p className="lede">{site.review ? t.areas.ledeReview : t.areas.ledePublic}</p>
            </div>
            <div className="areas">
              {t.areas.list.map((a) => <a className="area" href="#book" key={a}>{a}</a>)}
              <a className="area" href="#book">{t.areas.statewide} <Confirm style={{ color: "var(--chalk)", borderColor: "var(--chalk)" }}>{t.lang === "es" ? "confirmar" : "confirm"}</Confirm></a>
            </div>
          </div>
        </section>

        <section id="partners" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.partners.eyebrow}</span>
              <h2>{t.partners.h2}</h2>
              <p className="lede">{t.partners.lede}</p>
            </div>
            <div className="partner-grid">
              <div className="panel">
                <h3>{t.partners.getTitle}</h3>
                <ul className="steps" style={{ listStyle: "disc" }}>{t.partners.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                <a className="btn btn-ghost" href="#book">{t.partners.cta}</a>
              </div>
              <div className="panel">
                <h3>{t.partners.badgeTitle}</h3>
                <a className="badge-preview" href="#top"><span className="brand-mark">SAP</span>{t.partners.badgeText}</a>
                <CopyBadge code={badgeCode} label={t.partners.copy} note={site.review ? t.partners.noteReview : t.partners.notePublic} copied={t.partners.copied} selected={t.partners.selected} />
              </div>
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <span className="eyebrow" style={{ color: "var(--caution-ink)" }}>{t.final.eyebrow}</span>
              <h2>{t.final.h2}</h2>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <a className="phone" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              <a className="btn btn-go" href={site.bookingUrl}>{t.final.cta}</a>
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} />
    </>
  );
}
