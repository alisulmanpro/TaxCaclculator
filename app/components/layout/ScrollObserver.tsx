"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Blocks of the information pages (.ft-page) that rise into place as they are scrolled to. They are tagged here, so
 * the pages stay plain server HTML: without JavaScript, or with reduced motion, nothing is hidden.
 */
const INFO_BLOCKS = [
  ".ft-toc",
  ".ft-section",
  ".ft-band-head",
  ".ft-why",
  ".ft-challenges > li",
  ".ft-cards > li",
  ".ft-principles > li",
  ".ft-tools > li",
  ".ft-steps > li",
  ".ft-sources",
  ".ft-highlights > li",
  ".ft-callout",
  ".ft-contact-card",
  ".ft-linkcards > li",
  ".ft-faq-group",
  ".ft-glance-card",
  ".ft-glance-faq",
  ".ft-source-grid > li",
  ".ft-cta-inner",
].join(",");

/**
 * Lightweight, accessible scroll observer.
 * - Triggers gentle entrance transitions once per section/card.
 * - Disconnects / unobserves elements once revealed (no re-hiding on scroll).
 * - Leaves elements 100% visible if reduced motion is preferred or if JS is disabled.
 * - Completely avoids continuous scroll-linked opacity interpolation (no bottom-of-screen fade).
 */
export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("js-reveal-ready");

    // Information pages: tag their blocks; items of one list follow each other with a short delay.
    document.querySelectorAll<HTMLElement>(`.ft-page :is(${INFO_BLOCKS})`).forEach((el) => {
      if (el.classList.contains("scroll-reveal")) return;
      el.classList.add("scroll-reveal");
      const index = el.parentElement && el.tagName === "LI" ? Array.from(el.parentElement.children).indexOf(el) : 0;
      if (index > 0) el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
    });

    const targets = document.querySelectorAll<HTMLElement>(".scroll-reveal");

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.05,
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // If element is already visible or above the viewport fold on initial load, reveal immediately
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
