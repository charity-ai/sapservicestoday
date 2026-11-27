"use client";
import { useState, type FormEvent } from "react";
import type { Dict } from "@/content/types";
import { site } from "@/site.config";
import { rich } from "@/lib/rich";

export function CallbackForm({ t }: { t: Dict }) {
  const f = t.pricing.form;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "review">("idle");

  if (!site.review && !site.callbackEndpoint) {
    return (
      <p className="fine" style={{ fontSize: "1rem" }}>
        {f.callInstead} <a className="phone" style={{ fontSize: "1.6rem", display: "block", marginTop: 8 }} href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
      </p>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.namedItem("name") as HTMLInputElement;
    const phone = form.elements.namedItem("phone") as HTMLInputElement;
    if (!name.value.trim()) return name.focus();
    if (!phone.value.trim()) return phone.focus();
    if (!site.callbackEndpoint) return setState("review");
    setState("sending");
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const res = await fetch(site.callbackEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, language: t.lang, tag: "SAP", source: "sapservicestoday.com" }),
      });
      setState(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="row2">
        <label htmlFor={`cb-name-${t.lang}`}>{f.name}<input id={`cb-name-${t.lang}`} name="name" autoComplete="given-name" required /></label>
        <label htmlFor={`cb-phone-${t.lang}`}>{f.phone}<input id={`cb-phone-${t.lang}`} name="phone" type="tel" autoComplete="tel" required /></label>
      </div>
      <div className="row2">
        <label htmlFor={`cb-agency-${t.lang}`}>{f.industry}
          <select id={`cb-agency-${t.lang}`} name="industry">{f.industries.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
        <label htmlFor={`cb-time-${t.lang}`}>{f.time}
          <select id={`cb-time-${t.lang}`} name="time">{f.times.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      </div>
      <button className="btn btn-go" type="submit" disabled={state === "sending"} style={{ justifySelf: "start" }}>{f.submit}</button>
      <p className="fine">{f.privacyNote}</p>
      <div aria-live="polite">
        {state === "review" && <div className="ok">{rich(f.notConnected)}</div>}
        {state === "sent" && <div className="ok">{f.sent}</div>}
        {state === "error" && <div className="ok">{f.error}</div>}
      </div>
    </form>
  );
}

export function CopyBadge({ code, label, note, copied, selected }: { code: string; label: string; note: string; copied: string; selected: string }) {
  const [msg, setMsg] = useState(note);
  function selectCode() {
    const el = document.getElementById("badge-code");
    if (!el) return;
    const r = document.createRange();
    r.selectNodeContents(el);
    const s = window.getSelection();
    s?.removeAllRanges();
    s?.addRange(r);
    setMsg(selected);
  }
  function onCopy() {
    try {
      navigator.clipboard.writeText(code).then(() => setMsg(copied), selectCode);
    } catch {
      selectCode();
    }
  }
  return (
    <>
      <div className="code-box">
        <pre id="badge-code">{code}</pre>
        <button className="btn btn-go btn-sm copy" type="button" onClick={onCopy}>{label}</button>
      </div>
      <p className="fine" aria-live="polite">{msg}</p>
    </>
  );
}
