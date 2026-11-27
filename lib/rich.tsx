import { Fragment, type ReactNode } from "react";
import { site } from "@/site.config";

/** Orange dashed "confirm" tag from Option A. Only shown in review mode. */
export function Confirm({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  if (!site.review) return null;
  return <span className="confirm" style={style}>{children}</span>;
}

/**
 * Renders content strings with two small markers:
 *   [[text]]  -> an orange "confirm" tag (review mode only)
 *   **text**  -> bold
 */
export function rich(text: string): ReactNode {
  const parts = text.split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("[[")) return <Fragment key={i}>{" "}<Confirm>{p.slice(2, -2)}</Confirm></Fragment>;
    if (p.startsWith("**")) return <b key={i}>{p.slice(2, -2)}</b>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

/** Same string with markers removed, for meta tags and JSON-LD. */
export function plain(text: string): string {
  return text.replace(/\s*\[\[[^\]]+\]\]/g, "").replace(/\*\*([^*]+)\*\*/g, "$1").trim();
}
