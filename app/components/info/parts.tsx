// Building blocks of the information pages (styles: info.css). All server components.
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Icon, type IconName } from "./icons";
import "./info.css";

/** A link to another website, opened in a new tab. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** A highlighted note inside a document. "warm" is for things the reader must not miss. */
export function Callout({
  title,
  tone = "green",
  icon = tone === "warm" ? "alert" : "info",
  children,
}: {
  title: string;
  tone?: "green" | "warm";
  icon?: IconName;
  children: ReactNode;
}) {
  return (
    <div className="ft-callout" data-tone={tone} role="note">
      <Icon name={icon} size={20} />
      <div>
        <p className="ft-callout-title">{title}</p>
        {children}
      </div>
    </div>
  );
}

/** The closing band with one or two actions. */
export function CtaBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="ft-cta" aria-labelledby="cta-title">
      <div className="ft-wrap ft-cta-inner">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="ft-cta-actions">{children}</div>
      </div>
    </section>
  );
}

/** "Contact Us" opens the visitor's own email app. There is deliberately no form. */
export function ContactCta({ title, text }: { title: string; text: string }) {
  return (
    <CtaBand title={title} text={text}>
      <a className="ft-cta-button" href={`mailto:${site.contactEmail}`}>
        <Icon name="mail" size={19} />
        Contact Us
      </a>
      <p className="ft-cta-email">{site.contactEmail}</p>
    </CtaBand>
  );
}

/** A grid of links to other pages of the site, each with a short description. */
export function LinkCards({ items }: { items: { href: string; title: string; text: string; icon: IconName }[] }) {
  return (
    <ul className="ft-linkcards">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href}>
            <span className="ft-icon">
              <Icon name={item.icon} size={22} />
            </span>
            <span className="ft-linkcard-text">
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
