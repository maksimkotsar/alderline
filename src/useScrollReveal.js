import { useEffect } from "react";

const revealTargets = [
  ".implant-feature, .hero-benefits",
  ".implant-problems-intro, .implant-problem, .implant-problems-cta",
  ".daily-life-title, .daily-life-story",
  ".treatment-intro, .treatment-benefit, .treatment-process > :is(h2, img, button), .treatment-step",
  ".patient-stories-intro, .patient-case, .patient-stories-footer",
  ".planning-intro, .planning-topic",
  ".pricing-intro, .quote-package, .quote-benchmark, .quote-coverage, .quote-financing",
  ".faq-heading, .faq-visual, .faq-contact, .faq-items > li",
  ".booking-copy, .booking-portrait, .booking-form",
  ".footer-copy, .footer-booking, .footer-contacts, .footer-bottom",
].join(", ");

export function useScrollReveal(pageRef) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const page = pageRef.current;
    const targets = page.querySelectorAll(revealTargets);
    const viewportInset = Math.min(84, Math.round(window.innerHeight * 0.1));
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || target.dataset.reveal !== "pending") continue;

        observer.unobserve(target);
        target.dataset.reveal = "active";
      }
    }, { rootMargin: `-${viewportInset}px 0px` });

    // Keep content already in view at a deep link immediately readable.
    const offscreen = Array.from(targets).filter((target) => {
      const { top, bottom } = target.getBoundingClientRect();
      return top >= window.innerHeight || bottom <= 0;
    });

    for (const target of offscreen) {
      target.dataset.reveal = "pending";
      observer.observe(target);
    }

    function finishRevealOnFocus(event) {
      const target = event.target.closest("[data-reveal]");
      if (!target) return;

      observer.unobserve(target);
      target.removeAttribute("data-reveal");
    }

    function revealAtBottom() {
      const remaining = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      if (remaining > viewportInset) return;

      for (const target of offscreen) {
        if (target.dataset.reveal !== "pending") continue;
        if (target.getBoundingClientRect().top < window.innerHeight) {
          observer.unobserve(target);
          target.dataset.reveal = "active";
        }
      }
    }

    page.addEventListener("focusin", finishRevealOnFocus);
    window.addEventListener("scroll", revealAtBottom, { passive: true });
    revealAtBottom();

    return () => {
      observer.disconnect();
      page.removeEventListener("focusin", finishRevealOnFocus);
      window.removeEventListener("scroll", revealAtBottom);
      offscreen.forEach((target) => target.removeAttribute("data-reveal"));
    };
  }, [pageRef]);
}
