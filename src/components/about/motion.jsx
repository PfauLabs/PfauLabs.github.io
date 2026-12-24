// Scroll-reveal and visibility helpers for the About page. No scroll hijacking: elements only fade in.
import { useEffect, useRef, useState } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

// true while the visitor asks for reduced motion; follows changes made while the page is open
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia?.(REDUCED).matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.(REDUCED);
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

// visible = element is in the viewport right now (for pausing animations); once = it has been seen
export function useInView({ once = false, margin = "0px 0px -10% 0px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setVisible(true);
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (once && e.isIntersecting) io.disconnect();
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, margin]);
  return [ref, visible];
}

// <Reveal> fades its content up the first time it scrolls into view
export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, seen] = useInView({ once: true });
  return (
    <Tag ref={ref} className={`reveal${seen ? " is-in" : ""} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

// Reads a theme colour token; re-read when <html data-bs-theme> flips
export function useThemeColors() {
  const read = () => {
    const s = getComputedStyle(document.documentElement);
    return { fg: s.getPropertyValue("--fg-rgb").trim() || "255 255 255", accent: s.getPropertyValue("--accent-ink").trim() || "#7fe3a8" };
  };
  const [colors, setColors] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setColors(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
    return () => mo.disconnect();
  }, []);
  return colors;
}
