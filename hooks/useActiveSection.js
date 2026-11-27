import { useEffect, useState } from "react";

/**
 * useActiveSection
 * Lightweight scroll-spy using IntersectionObserver.
 * Returns the currently active section id (without the leading #).
 */
export default function useActiveSection(sectionIds, options = {}) {
  const [active, setActive] = useState(sectionIds?.[0]?.replace(/^#/, "") || "");

  const idsKey = JSON.stringify(sectionIds);
  const rootMargin = options.rootMargin ?? "-45% 0px -50% 0px"; // center-ish
  const threshold = options.threshold ?? 0.01;

  useEffect(() => {
    if (!sectionIds || sectionIds.length === 0 || typeof window === "undefined") return;

    const ids = sectionIds.map((id) => id.replace(/^#/, ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        } else {
          // as a fallback, find the first section above the fold
          const scrollY = window.scrollY;
          const above = elements
            .filter((el) => el.offsetTop <= scrollY + 120)
            .sort((a, b) => b.offsetTop - a.offsetTop);
          if (above[0]) setActive(above[0].id);
        }
      },
      { root: null, rootMargin, threshold }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [idsKey, rootMargin, threshold, sectionIds]);

  return active;
}

