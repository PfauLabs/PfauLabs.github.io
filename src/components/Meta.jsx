import { useEffect } from "react";

// Keeps <title> and description right during client navigation.
// The crawler-facing tags (Open Graph, canonical) are baked per page by scripts/postbuild.js.
export function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Pfau Labs` : "Pfau Labs — Engineered for imagination";
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
