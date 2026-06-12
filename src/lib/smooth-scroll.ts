// Lenis singleton + scroll helpers. Programmatic scrolls must go through
// Lenis when it's active (native smooth scrollIntoView fights its scroll
// interception); these helpers fall back to native behavior when Lenis is
// off (reduced motion, or before hydration).
import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function scrollToElement(el: HTMLElement, offset = 0) {
  if (lenis) {
    lenis.scrollTo(el, { offset });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
