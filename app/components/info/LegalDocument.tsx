import type { ReactNode } from "react";
import type { IconName } from "./icons";
import "./info.css";

export type DocSection = {
  /** Anchor of the heading (unique on the page). Keep it stable: people link to it. */
  id: string;
  title: string;
  /** Not shown any more; kept so older section lists still compile. */
  icon?: IconName;
  body: ReactNode;
};

/**
 * A numbered document: a contents list, then the sections. No script is needed, because the list is
 * plain links. Numbers follow the order of `sections`.
 */
export default function LegalDocument({
  sections,
  label,
  numbered = true,
}: {
  sections: DocSection[];
  label: string;
  /** Set to false for sections that are not a sequence (for example one table per year). */
  numbered?: boolean;
}) {
  return (
    <div className="ft-wrap ft-doc">
      <nav className="ft-toc" aria-label={`${label} contents`}>
        <p className="ft-toc-title">On this page</p>
        <ol>
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                {numbered ? <span className="ft-toc-num">{index + 1}</span> : null}
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="ft-sheet" aria-label={label}>
        {sections.map((section, index) => (
          <section className="ft-section" data-plain={numbered ? undefined : ""} key={section.id}>
            {numbered ? (
              <span className="ft-badge" aria-hidden="true">
                {index + 1}
              </span>
            ) : null}
            <div>
              <h2 id={section.id}>{section.title}</h2>
              <div className="ft-prose">{section.body}</div>
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
