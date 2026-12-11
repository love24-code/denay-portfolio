import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// ======================================================
// APPLICATION SCROLL MANAGEMENT
// ======================================================

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Handle navigation to a specific page section.
    if (hash) {
      const frameId = window.requestAnimationFrame(() => {
        let elementId = hash.slice(1);

        try {
          elementId = decodeURIComponent(elementId);
        } catch {
          // Preserve the original ID if decoding fails.
        }

        const targetElement =
          document.getElementById(elementId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: prefersReducedMotion
              ? "instant"
              : "smooth",
            block: "start",
          });
        } else {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
          });
        }
      });

      return () => {
        window.cancelAnimationFrame(frameId);
      };
    }

    // Reset scroll position when navigating between pages.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

  }, [pathname, hash]);

  return null;
}