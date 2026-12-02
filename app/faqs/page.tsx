import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { CtaBand } from "@/app/components/info/parts";
import { multiYearFaqs, singleYearFaqs, type Faq } from "@/lib/faqs";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";

/*
 * The answers come from lib/faqs.ts, the same text as on the calculator pages. The FAQPage structured data
 * stays on those two pages, so the same questions are not marked up twice.
 */

export const metadata: Metadata = pageMetadata("faqs");

const groups: { id: string; title: string; faqs: Faq[] }[] = [
  { id: "salary-tax", title: "Salary tax calculator", faqs: singleYearFaqs },
  { id: "multi-year", title: "Multi-year calculator", faqs: multiYearFaqs },
];

export default function FaqsPage() {
  const page = pages.faqs;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("faqs", "Home")} />
      <PageHero
        eyebrow="Help and answers"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.faqs, label: longDate(pageDates.faqs) }}
      />
      <div className="ft-wrap ft-faq">
        {groups.map((group) => (
          <section className="ft-faq-group" key={group.id} aria-labelledby={group.id}>
            <h2 id={group.id}>{group.title}</h2>
            <div className="ft-faq-list">
              {group.faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CtaBand title="Still have a question?" text="Send us an email and tell us which calculator and fiscal year you are using.">
        <Link className="ft-cta-button" href="/contact">
          Contact Us
        </Link>
      </CtaBand>
    </main>
  );
}
