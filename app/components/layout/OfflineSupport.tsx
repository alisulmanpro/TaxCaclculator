"use client";

import { useEffect, useSyncExternalStore } from "react";

// Online/offline status from the browser. Server render and first paint assume "online" so nothing flashes.
function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}
const useIsOnline = () =>
  useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );

/**
 * Makes the site work without internet.
 * 1. Registers /sw.js (production only) which saves the pages, scripts, styles and fonts on the device.
 * 2. Loads the PDF code once while online, so "Download PDF" also works offline later.
 * 3. Shows a small notice while the device is offline.
 */
export default function OfflineSupport() {
  const online = useIsOnline();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    // Saving the pages for offline use downloads about 1 MB in the background. Do it only after the page has
    // finished loading and the browser is idle, and not for visitors who asked to save data or are on a slow network.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;

    let cancelled = false;
    let removeWarmListeners = () => {};
    const start = () => {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then(() => navigator.serviceWorker.ready)
        .then(() => {
          if (cancelled || !navigator.onLine) return;
          // The PDF code is about 1.2 MB of JavaScript. Running it on every page load slows the first visit, so it is
          // fetched once the person starts using the page (touch, click or key). The service worker saves it then, and
          // "Download PDF" works offline later.
          const warm = () => {
            const run = () => void import("pdf-reports").catch(() => undefined);
            if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 8000 });
            else setTimeout(run, 3000);
          };
          const events = ["pointerdown", "keydown", "touchstart"] as const;
          const onFirstUse = () => {
            events.forEach((name) => window.removeEventListener(name, onFirstUse));
            warm();
          };
          events.forEach((name) => window.addEventListener(name, onFirstUse, { passive: true }));
          removeWarmListeners = () => events.forEach((name) => window.removeEventListener(name, onFirstUse));
        })
        .catch(() => undefined);
    };
    const whenIdle = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 10000 });
      else setTimeout(start, 4000);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      cancelled = true;
      removeWarmListeners();
      window.removeEventListener("load", whenIdle);
    };
  }, []);

  if (online) return null;
  return (
    <div className="offline-notice" role="status" aria-live="polite">
      <span className="offline-dot" aria-hidden="true" />
      You are offline. The calculator still works and your data stays on this device.
    </div>
  );
}
