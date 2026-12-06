import type { Dict } from "@/content/types";
import privacy from "@/content/privacy.json";
import { site } from "@/site.config";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function PrivacyPage({ t }: { t: Dict }) {
  const p = privacy[t.lang];
  const home = t.path;
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      {site.review && site.reviewRibbon && <div className="demo"><p>{t.review.ribbon}</p></div>}
      <Nav t={t} base={home} enHref="/privacy/" esHref="/es/privacidad/" />
      <main id="main">
        <section>
          <div className="wrap doc">
            <span className="eyebrow">{site.practice}</span>
            <h1>{p.heading}</h1>
            {p.intro.map((x) => <p key={x}>{x}</p>)}
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((x) => <p key={x}>{x}</p>)}
                {s.list.length > 0 && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer t={t} base={home} />
    </>
  );
}
