"use client";

import { useEffect } from "react";

/**
 * Optional extras for the tables of contents: marks the section being read (aria-current) and closes
 * the small-screen list after a choice. The links work without it.
 */
export default function TocSpy() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-toc]"));
    const targets = [...new Set(links.map((link) => link.hash.slice(1)))]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = targets[0];
      for (const target of targets) {
        if (target.getBoundingClientRect().top > 140) break;
        current = target;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = targets[targets.length - 1];
      }
      for (const link of links) {
        if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    // Closing before the browser follows the link keeps the scroll position right.
    const close = (event: Event) => {
      (event.currentTarget as HTMLElement).closest("details")?.removeAttribute("open");
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    for (const link of links) link.addEventListener("click", close);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      for (const link of links) link.removeEventListener("click", close);
    };
  }, []);

  return null;
}
