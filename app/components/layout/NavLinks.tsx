'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { calculatorPaths, mainNav, menuContains, type NavItem } from "@/lib/navigation";
import { pages } from "@/lib/site";

/** Same width as the CSS breakpoint in app/chrome.css where the full menu bar appears. */
const DESKTOP = "(min-width: 920px)";

type Menu = Extract<NavItem, { type: "menu" }>;

function Chevron() {
  return (
    <svg className="nav-chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Main navigation: a menu bar on wide screens, a toggled panel on small ones.
 * Dropdowns are plain disclosures (button + list of links). All links are in the server HTML.
 */
export default function NavLinks({ label }: { label: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const root = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  // Set when a menu is opened with an arrow key, so focus moves into it once it is shown.
  const focusOnOpen = useRef<"first" | "last" | null>(null);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  // Close everything when the page changes (including the browser's back and forward buttons).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    closeAll();
  }

  // A press outside the navigation closes it.
  useEffect(() => {
    if (!mobileOpen && !openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobileOpen, openMenu]);

  // Switching between the small and the wide layout starts from a closed menu.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const onChange = () => {
      setOpenMenu(null);
      setMobileOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const panelLinks = (id: string) =>
    Array.from(root.current?.querySelectorAll<HTMLAnchorElement>(`#nav-menu-${id} a`) ?? []);

  useEffect(() => {
    if (!openMenu || !focusOnOpen.current) return;
    const links = panelLinks(openMenu);
    (focusOnOpen.current === "first" ? links[0] : links[links.length - 1])?.focus();
    focusOnOpen.current = null;
  }, [openMenu]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const item = target.closest<HTMLElement>("[data-menu]");

    if (event.key === "Escape") {
      if (openMenu) {
        event.preventDefault();
        root.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-menu-${openMenu}"]`)?.focus();
        setOpenMenu(null);
      } else if (mobileOpen) {
        event.preventDefault();
        burger.current?.focus();
        setMobileOpen(false);
      }
      return;
    }

    if (!item || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const id = item.dataset.menu as string;
    const links = panelLinks(id);
    const index = links.indexOf(target as HTMLAnchorElement);

    if (index === -1) {
      // On the menu's own link or button: arrows open the menu and step into it.
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const end = event.key === "ArrowDown" ? "first" : "last";
      if (openMenu === id) (end === "first" ? links[0] : links[links.length - 1])?.focus();
      else {
        focusOnOpen.current = end;
        setOpenMenu(id);
      }
      return;
    }

    event.preventDefault();
    const next =
      event.key === "Home" ? 0
      : event.key === "End" ? links.length - 1
      : (index + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    links[next]?.focus();
  };

  const renderMenu = (item: Menu) => {
    const open = openMenu === item.id;
    const current = menuContains(item, pathname);
    const panelId = `nav-menu-${item.id}`;
    const toggle = () => setOpenMenu(open ? null : item.id);

    return (
      <li
        key={item.id}
        className="nav-item nav-has-menu"
        data-menu={item.id}
        data-open={open || undefined}
        data-current={current || undefined}
        onBlur={(event) => {
          // On the menu bar, tabbing on to something else closes the dropdown. Not in the small-screen
          // panel: closing there on focus change would move the item being tapped before the tap lands.
          const next = event.relatedTarget as Node | null;
          if (!open || !next || event.currentTarget.contains(next)) return;
          if (window.matchMedia(DESKTOP).matches) setOpenMenu(null);
        }}
      >
        <div className="nav-row">
          {item.href ? (
            <>
              <Link
                className="nav-link"
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeAll}
              >
                {item.label}
              </Link>
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${item.label} menu`}
                onClick={toggle}
              >
                <Chevron />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="nav-link nav-menu-button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={toggle}
            >
              {item.label}
              <Chevron />
            </button>
          )}
        </div>

        <div className="nav-panel" id={panelId}>
          {item.groups.map((group) => (
            <div className="nav-group" key={group.title ?? group.links[0].href}>
              {group.title && <p className="nav-group-title">{group.title}</p>}
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      onClick={closeAll}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </li>
    );
  };

  return (
    <div className="nav-root" ref={root} onKeyDown={onKeyDown}>
      <button
        ref={burger}
        type="button"
        className="nav-burger"
        aria-expanded={mobileOpen}
        aria-controls="site-nav"
        aria-label="Menu"
        onClick={() => {
          setOpenMenu(null);
          setMobileOpen(!mobileOpen);
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <nav className="site-nav" id="site-nav" aria-label={label} data-open={mobileOpen || undefined}>
        <ul className="nav-list">
          {mainNav.map((item) => {
            if (item.type === "menu") return renderMenu(item);
            // A section link stays on the calculator page you are on; other pages go to the home page.
            const base = calculatorPaths.includes(pathname) ? pathname : pages.home.path;
            const href = item.section ? `${base}#${item.section}` : item.href;
            return (
              <li key={item.label} className="nav-item">
                <Link
                  className="nav-link"
                  href={href}
                  aria-current={!item.section && pathname === item.href ? "page" : undefined}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
