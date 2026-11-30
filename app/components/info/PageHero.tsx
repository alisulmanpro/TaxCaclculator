import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import "./page-hero.css";

export type Crumb = {
  label: string;
  /** Leave out for the current page (the last crumb). */
  href?: string;
};

export type PageHeroProps = {
  /** Small label above the title (shown in capitals). */
  eyebrow: string;
  /** The page's H1. */
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  /** ISO date (YYYY-MM-DD) and its readable form, shown as "Last Updated: …". */
  updated?: { iso: string; label: string };
  /** Buttons or links under the description. Use the classes "ph-button" and "ph-button ph-button-ghost". */
  actions?: ReactNode;
  /** Short facts listed along the bottom of the text column. */
  features?: { icon: IconName; label: string }[];
  /** Illustration or summary card: beside the text on wide screens, under it on narrow ones. */
  aside?: ReactNode;
  /** Set when the aside is only decoration, so small screens can leave it out. */
  decorativeAside?: boolean;
  /** "grid" draws the squared pattern; "plain" is flat green. */
  background?: "grid" | "plain";
};

/** The green page introduction shared by the information pages. Server-rendered, no JavaScript. */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  updated,
  actions,
  features,
  aside,
  decorativeAside = false,
  background = "grid",
}: PageHeroProps) {
  return (
    <section className="ph" data-background={background} aria-labelledby="page-title">
      <div className="ph-wrap">
        <nav className="ph-crumbs" aria-label="Breadcrumb">
          <ol>
            {breadcrumbs.map((crumb) => (
              <li key={crumb.label}>
                {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="ph-grid" data-aside={aside ? "" : undefined}>
          <div className="ph-text">
            <p className="ph-eyebrow">{eyebrow}</p>
            <h1 id="page-title">{title}</h1>
            <p className="ph-description">{description}</p>
            {updated ? (
              <p className="ph-updated">
                <Icon name="calendar" size={17} />
                <span>
                  Last Updated: <time dateTime={updated.iso}>{updated.label}</time>
                </span>
              </p>
            ) : null}
            {actions ? <div className="ph-actions">{actions}</div> : null}
            {features?.length ? (
              <ul className="ph-features">
                {features.map((feature) => (
                  <li key={feature.label}>
                    <Icon name={feature.icon} size={18} />
                    {feature.label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {aside ? <div className={decorativeAside ? "ph-aside ph-aside-decor" : "ph-aside"}>{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
