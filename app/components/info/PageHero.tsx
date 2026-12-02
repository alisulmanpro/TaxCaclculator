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
  /** Short label in the pill above the title. */
  eyebrow: string;
  /** The page's H1. */
  title: string;
  description: string;
  /** Left out on the 404 page. */
  breadcrumbs?: Crumb[];
  /** ISO date (YYYY-MM-DD) and its readable form, shown as "Last Updated: …". */
  updated?: { iso: string; label: string };
  /** Buttons or links under the description. Use the classes "ph-button" and "ph-button ph-button-ghost". */
  actions?: ReactNode;
  /** Short facts listed under the description. */
  features?: { icon: IconName; label: string }[];
};

/**
 * The introduction shared by the information pages: a plain green band with white text. It has no background
 * image, pattern or script. Server-rendered.
 */
export default function PageHero({ eyebrow, title, description, breadcrumbs, updated, actions, features }: PageHeroProps) {
  return (
    <section className="ph" aria-labelledby="page-title">
      <div className="ph-wrap">
        {breadcrumbs?.length ? (
          <nav className="ph-crumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label}>
                  {crumb.href ? (
                    <Link href={crumb.href}>
                      {index === 0 ? <Icon name="home" size={15} /> : null}
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <p className="ph-eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p className="ph-description">{description}</p>

        {actions ? <div className="ph-actions">{actions}</div> : null}

        {updated || features?.length ? (
          <ul className="ph-facts">
            {updated ? (
              <li className="ph-updated">
                <Icon name="calendar" size={17} />
                <span>
                  Last Updated: <time dateTime={updated.iso}>{updated.label}</time>
                </span>
              </li>
            ) : null}
            {features?.map((feature) => (
              <li key={feature.label}>
                <Icon name={feature.icon} size={17} />
                {feature.label}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
