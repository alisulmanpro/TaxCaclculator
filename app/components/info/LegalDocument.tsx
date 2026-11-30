import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import TocSpy from "./TocSpy";
import "./info.css";

export type DocSection = {
  /** Anchor of the heading (unique on the page). Keep it stable: people link to it. */
  id: string;
  title: string;
  icon: IconName;
  body: ReactNode;
};

function TocList({ sections }: { sections: DocSection[] }) {
  return (
    <ol>
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={`#${section.id}`} data-toc="">
            <span className="ft-toc-num">{index + 1}.</span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * A numbered document with its table of contents: a sticky side list on wide screens and a closed
 * disclosure above the text on narrow ones. Numbers follow the order of `sections`.
 */
export default function LegalDocument({ sections, label }: { sections: DocSection[]; label: string }) {
  return (
    <div className="ft-wrap ft-doc">
      <details className="ft-toc-mobile">
        <summary>
          On this page
          <span className="ft-toc-count">{sections.length} sections</span>
        </summary>
        <nav aria-label={`${label} contents`}>
          <TocList sections={sections} />
        </nav>
      </details>

      <nav className="ft-toc-side" aria-label={`${label} contents`}>
        <p>On this page</p>
        <TocList sections={sections} />
      </nav>

      <article className="ft-doc-body" aria-label={label}>
        {sections.map((section, index) => (
          <section className="ft-section" key={section.id}>
            <span className="ft-section-icon">
              <Icon name={section.icon} size={21} />
            </span>
            <h2 id={section.id}>
              <span className="ft-num">{index + 1}.</span> {section.title}
            </h2>
            <div className="ft-prose">{section.body}</div>
          </section>
        ))}
      </article>
      <TocSpy />
    </div>
  );
}
