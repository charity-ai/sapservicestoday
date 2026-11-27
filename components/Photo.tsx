import type { Photo as P } from "@/content/types";
import { site } from "@/site.config";

/**
 * Option A photo slot. With a src it shows the real photo; without one it shows the
 * slot and its shot description, exactly as in the sample (review mode), or a plain
 * dark panel once review mode is off.
 */
export function Photo({ p, className = "" }: { p: P; className?: string }) {
  if (p.src) {
    return (
      <figure className={`photo has-img ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.src} alt={p.alt ?? ""} loading="lazy" />
      </figure>
    );
  }
  return (
    <figure className={`photo ${className}`} aria-hidden={site.review ? undefined : true}>
      {site.review && (
        <figcaption>
          <span className="slot">{p.slot}</span>
          <span className="shot">{p.shot}</span>
        </figcaption>
      )}
    </figure>
  );
}
