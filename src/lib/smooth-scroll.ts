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
    // Lazy-mounted rows change the document height while scrolling, so the
    // first pass can land off-target; snap to the recomputed position after.
    lenis.scrollTo(el, {
      offset,
      onComplete: () => lenis?.scrollTo(el, { offset, immediate: true }),
    });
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
