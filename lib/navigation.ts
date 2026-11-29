// ─────────────────────────────────────────────────────────────────────────────
//  MAIN NAVIGATION — the items of the header menu, in order.
//  Link only pages and sections that exist. Calculators come from lib/tools-directory.ts,
//  so a calculator added there appears in the menu too.
// ─────────────────────────────────────────────────────────────────────────────
import { pages } from "./site.ts";
import { toolCategories, type ToolCategory } from "./tools-directory.ts";

export type NavLink = { label: string; href: string };
/** A titled set of links inside a dropdown. */
export type NavGroup = { title?: string; links: NavLink[] };

export type NavItem =
  /** Plain link. `section` = id of a section that both calculator pages have. */
  | { type: "link"; label: string; href: string; section?: string }
  /** Dropdown. With `href`, the label is a link and a separate button opens the menu. */
  | { type: "menu"; id: string; label: string; href?: string; groups: NavGroup[] };

export const calculatorPaths: string[] = [pages.home.path, pages.multiYear.path];

const categoryTitle = (name: ToolCategory["name"]) =>
  name.charAt(0) + name.slice(1).toLowerCase();

/** There is no separate tax guides index page, so "Tax Guides" opens the income tax guide. */
const taxGuidesPath = "/tax-guides/income-tax-slabs";

export const mainNav: NavItem[] = [
  { type: "link", label: "Home", href: pages.home.path },
  {
    type: "menu",
    id: "calculators",
    label: "Calculators",
    groups: [
      // The calculator directory is a section of the home page.
      { links: [{ label: "All Tax Calculators", href: "/#explore-calculators" }] },
      ...toolCategories.map((category) => ({
        title: categoryTitle(category.name),
        links: category.tools.map((tool) => ({ label: tool.name, href: tool.href })),
      })),
    ],
  },
  {
    type: "menu",
    id: "tax-guides",
    label: "Tax Guides",
    href: taxGuidesPath,
    groups: [
      {
        links: [
          { label: "Tax Guides", href: taxGuidesPath },
          { label: "Tax Slabs", href: "/#tax-slabs" },
          { label: "Terms and Conditions", href: "/terms-of-use" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
      },
    ],
  },
  { type: "link", label: "FAQ", href: "/#faqs", section: "faqs" },
  { type: "link", label: "About Us", href: "/about" },
  { type: "link", label: "Contact Us", href: "/contact" },
];

/**
 * Whether a menu should be marked as the current part of the site. The home page has its own item,
 * and links to a section ("/#tax-slabs") never count.
 */
export function menuContains(item: Extract<NavItem, { type: "menu" }>, pathname: string): boolean {
  if (pathname === pages.home.path) return false;
  const hrefs = item.groups.flatMap((group) => group.links.map((link) => link.href));
  // Every tax guide belongs to the Tax Guides menu, listed in it or not.
  return hrefs.includes(pathname) || (item.id === "tax-guides" && pathname.startsWith("/tax-guides/"));
}
