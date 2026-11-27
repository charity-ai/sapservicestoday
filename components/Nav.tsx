import type { Dict } from "@/content/types";
import { site } from "@/site.config";
import { FlagMexico, FlagSpain, FlagUS } from "./Flags";

type Props = { t: Dict; base?: string; enHref: string; esHref: string };

export function LangToggle({ t, enHref, esHref }: { t: Dict; enHref: string; esHref: string }) {
  return (
    <div className="lang" role="group" aria-label={t.nav.langLabel}>
      <a className={t.lang === "en" ? "on" : ""} href={enHref} hrefLang="en" lang="en" aria-current={t.lang === "en" ? "true" : undefined}>
        <FlagUS />EN
      </a>
      <a className={t.lang === "es" ? "on" : ""} href={esHref} hrefLang="es" lang="es" aria-current={t.lang === "es" ? "true" : undefined}>
        {site.spanishFlag === "mx" ? <FlagMexico /> : <FlagSpain />}ES
      </a>
    </div>
  );
}

export function Brand({ href, label }: { href: string; label: string }) {
  return (
    <a className="brand" href={href} aria-label={label}>
      <span className="brand-mark" aria-hidden="true">SAP</span>
      <span>SAP Services <b>Today</b></span>
    </a>
  );
}

/** base = "" on the homepage (in-page anchors), or the homepage path on other pages. */
export function Nav({ t, base = "", enHref, esHref }: Props) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <Brand href={base ? base : "#top"} label={t.nav.home} />
        <ul>
          <li><a href={`${base}#process`}>{t.nav.process}</a></li>
          <li><a href={`${base}#pricing`}>{t.nav.pricing}</a></li>
          <li><a href={`${base}#clearinghouse`}>{t.nav.clearinghouse}</a></li>
          <li><a href={`${base}#articles`}>{t.nav.articles}</a></li>
          <li><a href={`${base}#faq`}>{t.nav.faq}</a></li>
        </ul>
        <div className="nav-end">
          <LangToggle t={t} enHref={enHref} esHref={esHref} />
          <a className="btn btn-go btn-sm" href={site.bookingUrl}>{t.nav.cta}</a>
        </div>
      </div>
    </nav>
  );
}
