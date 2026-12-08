import { useEffect, useState } from "react";

const minimumHold = 860;
const maximumHold = 1250;
const blankHold = 240;

export function useSiteIntro(pageRef) {
  const [phase, setPhase] = useState(() => {
    const atHome = !window.location.hash || window.location.hash === "#home";
    return atHome && window.matchMedia("(prefers-reduced-motion: no-preference)").matches ? "loading" : null;
  });

  useEffect(() => {
    if (!phase) return;

    if (phase === "blank") {
      const timer = window.setTimeout(() => setPhase(null), blankHold);
      return () => window.clearTimeout(timer);
    }

    if (phase === "leaving") {
      const fallback = window.setTimeout(() => setPhase("blank"), 540);
      return () => window.clearTimeout(fallback);
    }

    const startedAt = performance.now();
    const portrait = pageRef.current.querySelector(".hero-portrait img");
    let cancelled = false;
    let timer = window.setTimeout(() => setPhase("leaving"), maximumHold);

    function finishLoading() {
      if (cancelled) return;

      window.clearTimeout(timer);
      const remaining = Math.max(0, minimumHold - (performance.now() - startedAt));
      timer = window.setTimeout(() => setPhase("leaving"), remaining);
    }

    const portraitReady = portrait?.decode?.() ?? Promise.resolve();
    portraitReady.then(finishLoading, finishLoading);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pageRef, phase]);

  return {
    phase,
    finishLogo: () => setPhase((current) => current === "leaving" ? "blank" : current),
    dismissIntro: () => setPhase(null),
  };
}
