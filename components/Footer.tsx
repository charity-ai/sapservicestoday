import type { Dict } from "@/content/types";
import { rich, Confirm } from "@/lib/rich";
import { site } from "@/site.config";
import { Brand } from "./Nav";
import { articlesIndexHref, publishedArticles } from "@/content/articles";

export function Footer({ t, base = "" }: { t: Dict; base?: string }) {
  const privacyHref = t.lang === "es" ? "/es/privacidad/" : "/privacy/";
  const a = site.address;
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand href={base || "#top"} label={t.nav.home} />
            <p className="fine" style={{ marginTop: 12 }}>{t.footer.about}</p>
          </div>
          <div>
            <h4>{t.footer.visit}</h4>
            <ul>
              <li>{a.street}<br />{a.city}, {a.region} {a.zip}</li>
              <li><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></li>
              <li>{rich(t.footer.hours)}</li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.pages}</h4>
            <ul>
              <li><a href={`${base}#process`}>{t.footer.links.process}</a></li>
              <li><a href={`${base}#pricing`}>{t.footer.links.pricing}</a></li>
              <li><a href={`${base}#clearinghouse`}>{t.footer.links.clearinghouse}</a></li>
              <li><a href={publishedArticles(site.review).length ? articlesIndexHref(t.lang) : `${base}#articles`}>{t.footer.links.articles}</a></li>
              <li><a href={`${base}#faq`}>{t.footer.links.faq}</a></li>
              <li><a href={`${base}#partners`}>{t.footer.links.partners}</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p>{t.footer.disclaimer}</p>
          <p>
            © {new Date().getFullYear()} {site.name} · {site.practice} · <a href={privacyHref}>{t.footer.privacy}</a> · {t.footer.npp} <Confirm>link</Confirm>
          </p>
        </div>
      </div>
    </footer>
  );
}
