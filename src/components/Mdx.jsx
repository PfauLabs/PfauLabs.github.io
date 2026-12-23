import { useRef, useState } from "react";
import { useT } from "../i18n.jsx";

// Shared components every article gets without importing: <Callout>, plus code blocks with a copy button.
// Article-specific components live next to the article and are imported in its index.mdx.

function Pre(props) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const { t } = useT();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current.textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {} // clipboard blocked (http, permissions): nothing sensible to do
  };
  return (
    <div className="code-block">
      <button type="button" className="code-copy" onClick={copy}>{t(copied ? "Copied" : "Copy")}</button>
      <pre ref={ref} {...props} />
    </div>
  );
}

const ICONS = { note: "ℹ", tip: "✓", warning: "!", danger: "✕" };

export function Callout({ type = "note", title, children }) {
  return (
    <aside className={`callout callout-${type}`}>
      <div className="callout-title">{ICONS[type]} {title ?? type[0].toUpperCase() + type.slice(1)}</div>
      {children}
    </aside>
  );
}

export const mdxComponents = { pre: Pre, Callout };
