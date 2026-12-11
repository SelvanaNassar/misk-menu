import { useLayoutEffect, useRef } from "react";

const REVEAL_SELECTOR = "[data-scroll-reveal][data-scroll-reveal-id]";

const clearPendingStyles = (element) => {
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
};

const observeTargets = (root, observer, revealedIds, observedTargets) => {
  for (const target of observedTargets) {
    if (!root.contains(target)) {
      observer.unobserve(target);
      observedTargets.delete(target);
    }
  }

  root.querySelectorAll(REVEAL_SELECTOR).forEach((target) => {
    const revealId = target.dataset.scrollRevealId;

    if (revealedIds.has(revealId)) {
      target.dataset.scrollRevealed = "true";
      clearPendingStyles(target);
      return;
    }

    if (observedTargets.has(target)) return;

    const bounds = target.getBoundingClientRect();

    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      revealedIds.add(revealId);
      target.dataset.scrollRevealed = "true";
      return;
    }

    target.style.opacity = "0";
    target.style.transform = "translateY(12px)";
    observer.observe(target);
    observedTargets.add(target);
  });
};

export default function useScrollReveal(refreshKey) {
  const rootRef = useRef(null);
  const observerRef = useRef(null);
  const revealedIdsRef = useRef(new Set());
  const observedTargetsRef = useRef(new Set());

  useLayoutEffect(() => {
    const root = rootRef.current;
    const revealedIds = revealedIdsRef.current;
    const observedTargets = observedTargetsRef.current;

    if (!root || typeof IntersectionObserver === "undefined") return;

    let observer;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const target = entry.target;
            const revealId = target.dataset.scrollRevealId;

            observer.unobserve(target);
            observedTargets.delete(target);

            if (!root.contains(target)) return;

            if (revealedIds.has(revealId)) {
              target.dataset.scrollRevealed = "true";
              clearPendingStyles(target);
              return;
            }

            revealedIds.add(revealId);
            target.dataset.scrollRevealed = "true";

            if (
              typeof target.animate !== "function" ||
              window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
              clearPendingStyles(target);
              return;
            }

            try {
              const animation = target.animate(
                [
                  { opacity: 0, transform: "translateY(12px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 400,
                  easing: "ease-out",
                  fill: "both",
                },
              );

              animation.onfinish = () => {
                clearPendingStyles(target);
                animation.cancel();
              };
            } catch (error) {
              clearPendingStyles(target);
              console.error("Scroll reveal animation failed; showing content immediately.", error);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px 80px 0px",
        },
      );

      observerRef.current = observer;
      observeTargets(
        root,
        observer,
        revealedIds,
        observedTargets,
      );
    } catch (error) {
      observer?.disconnect();
      observerRef.current = null;
      observedTargets.clear();
      root.querySelectorAll(REVEAL_SELECTOR).forEach(clearPendingStyles);
      console.error("Scroll reveal initialization failed; content remains visible.", error);
      return;
    }

    return () => {
      observer.disconnect();
      observerRef.current = null;
      observedTargets.clear();
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const observer = observerRef.current;
    const revealedIds = revealedIdsRef.current;
    const observedTargets = observedTargetsRef.current;

    if (!root || !observer) return;

    try {
      observeTargets(
        root,
        observer,
        revealedIds,
        observedTargets,
      );
    } catch (error) {
      observer.disconnect();
      observerRef.current = null;
      observedTargets.clear();
      root.querySelectorAll(REVEAL_SELECTOR).forEach(clearPendingStyles);
      console.error("Scroll reveal update failed; content remains visible.", error);
    }
  }, [refreshKey]);

  return rootRef;
}
